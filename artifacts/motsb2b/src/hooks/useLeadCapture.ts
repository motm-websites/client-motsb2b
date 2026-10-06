import { useState, useCallback, useRef } from "react";
import { API_BASE_URL } from "@/config/site";

export type LeadPayload = {
  name: string;
  email?: string;
  phone: string;
  company?: string;
  message?: string;
  /** Honeypot — only ever set when a bot fills the hidden field. */
  _gotcha?: string;
};

type State = "idle" | "loading" | "success" | "error";

/**
 * Real lead-capture hook.
 * POSTs to the first-party API server (Resend-backed) and only transitions
 * to "success" after a genuine 2xx response. Never simulates success.
 */
export function useLeadCapture() {
  const [state, setState] = useState<State>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  // Guards against a double-fire (e.g. a fast double-click) landing two
  // in-flight requests before the disabled button's state re-render lands.
  const isSubmittingRef = useRef(false);

  const submit = useCallback(async (payload: LeadPayload) => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setState("loading");
    setErrorMsg(null);
    try {
      let res: Response;
      try {
        res = await fetch(`${API_BASE_URL}/api/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch {
        // fetch() itself rejected — the request never reached the server
        // (offline, DNS/network failure, or blocked by CORS).
        throw new Error(
          "Unable to reach the server. Please check your connection and try again, or contact us directly.",
        );
      }

      // The API always responds with JSON ({ ok: true } or { ok: false, error }),
      // but parse defensively in case something in front of it (a proxy/gateway)
      // returns a non-JSON error page.
      let data: { ok?: boolean; error?: string } | null = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || `Request failed (HTTP ${res.status}).`);
      }

      setState("success");
    } catch (err) {
      setState("error");
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong — please try again or contact us directly.",
      );
    } finally {
      isSubmittingRef.current = false;
    }
  }, []);

  const reset = useCallback(() => {
    setState("idle");
    setErrorMsg(null);
  }, []);

  return {
    isLoading: state === "loading",
    isSuccess: state === "success",
    isError: state === "error",
    errorMsg,
    submit,
    reset,
  };
}
