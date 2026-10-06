import { logger } from "./logger";

// Exactly the five fields the CRM accepts — values are forwarded as received.
export type CrmLead = {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
};

const CRM_TIMEOUT_MS = 5000;
const MAX_RETRY_AFTER_SECONDS = 5;
const RETRY_DELAY_MS = 1000;

type AttemptResult =
  | { done: true }
  | { done: false; reason: string; retryDelayMs: number | null };

function isCrmEnabled(): boolean {
  return (process.env["CRM_ENABLED"] ?? "").trim().toLowerCase() === "true";
}

/** Parses Retry-After (delta-seconds or HTTP-date) into seconds, or null. */
function parseRetryAfterSeconds(header: string | null): number | null {
  if (!header) return null;
  const value = header.trim();
  if (/^\d+$/.test(value)) return Number(value);
  const date = Date.parse(value);
  if (Number.isNaN(date)) return null;
  return Math.max(0, Math.ceil((date - Date.now()) / 1000));
}

async function readBodySnippet(res: Response): Promise<string | undefined> {
  try {
    const text = await res.text();
    return text ? text.slice(0, 300) : undefined;
  } catch {
    return undefined;
  }
}

async function attempt(
  endpoint: string,
  ingestKey: string,
  lead: CrmLead,
  attemptNo: number,
): Promise<AttemptResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CRM_TIMEOUT_MS);
  const log = logger.child({ crm: true, attempt: attemptNo });

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Ingest-Key": ingestKey,
      },
      body: JSON.stringify(lead),
      signal: controller.signal,
    });
    const status = res.status;

    if (status === 201) {
      log.info({ status }, "CRM lead created");
      return { done: true };
    }
    if (status === 200) {
      log.info({ status }, "CRM lead accepted (duplicate)");
      return { done: true };
    }
    if (status === 401) {
      log.error({ status }, "CRM authentication failed (check CRM_INGEST_KEY); not retrying");
      return { done: true };
    }
    if (status === 413) {
      log.error({ status }, "CRM rejected payload as too large; not retrying");
      return { done: true };
    }
    if (status === 422) {
      log.error(
        { status, body: await readBodySnippet(res) },
        "CRM rejected submission as unusable; not retrying",
      );
      return { done: true };
    }
    if (status === 429) {
      const retryAfter = parseRetryAfterSeconds(res.headers.get("retry-after"));
      if (retryAfter !== null && retryAfter <= MAX_RETRY_AFTER_SECONDS) {
        return {
          done: false,
          reason: `rate limited (429, Retry-After ${retryAfter}s)`,
          retryDelayMs: retryAfter * 1000,
        };
      }
      log.error(
        { status, retryAfter: res.headers.get("retry-after") },
        "CRM rate limited with Retry-After missing or above 5s; not retrying",
      );
      return { done: true };
    }
    if (status >= 500) {
      return { done: false, reason: `server error (${status})`, retryDelayMs: RETRY_DELAY_MS };
    }

    // Any other status (e.g. other 2xx, 3xx, 400, 403, 404) is outside the
    // CRM contract — log it and do not retry.
    log.error(
      { status, body: await readBodySnippet(res) },
      "CRM returned an unexpected status; not retrying",
    );
    return { done: true };
  } catch (err) {
    const timedOut = controller.signal.aborted;
    return {
      done: false,
      reason: timedOut
        ? `timed out after ${CRM_TIMEOUT_MS}ms`
        : `network error: ${err instanceof Error ? err.message : "unknown"}`,
      retryDelayMs: RETRY_DELAY_MS,
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Forwards a contact-form lead to the CRM. Never throws and never affects the
 * contact form's response — every failure is logged server-side only.
 * Retries at most once, per the CRM's documented retry rules.
 */
export async function forwardLeadToCrm(lead: CrmLead): Promise<void> {
  try {
    if (!isCrmEnabled()) return;

    const endpoint = process.env["CRM_ENDPOINT"];
    const ingestKey = process.env["CRM_INGEST_KEY"];
    if (!endpoint || !ingestKey) {
      logger.error(
        { crm: true },
        "CRM_ENABLED is true but CRM_ENDPOINT or CRM_INGEST_KEY is missing; skipping CRM",
      );
      return;
    }

    const first = await attempt(endpoint, ingestKey, lead, 1);
    if (first.done) return;

    logger.warn({ crm: true, reason: first.reason }, "CRM request failed; retrying once");
    if (first.retryDelayMs) {
      await new Promise((resolve) => setTimeout(resolve, first.retryDelayMs!));
    }

    const second = await attempt(endpoint, ingestKey, lead, 2);
    if (!second.done) {
      logger.error(
        { crm: true, reason: second.reason },
        "CRM request failed after retry; lead not delivered to CRM",
      );
    }
  } catch (err) {
    logger.error(
      { crm: true, err: err instanceof Error ? err.message : "Unknown error" },
      "Unexpected CRM integration error",
    );
  }
}
