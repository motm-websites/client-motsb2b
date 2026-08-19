import { useState, useCallback, useRef } from "react";
import { PROJECT_ID, LEADS_ENDPOINT, API_BASE_URL } from "@/config/site";

export type LeadPayload = {
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
};

type State = "idle" | "loading" | "success" | "error";

/**
 * Best-effort email notification via the first-party API server (Resend-
 * backed). The lead is already captured via the CRM POST below, so a
 * failure here must never affect the visitor-facing success state.
 */
async function notifyByEmail(payload: LeadPayload) {
  try {
    await fetch(`${API_BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // Best-effort — silently ignore, the lead is already captured above.
  }
}

/**
 * Real lead-capture hook.
 * POSTs to the shared leads endpoint and only transitions to "success"
 * after a genuine 2xx response. Never simulates success.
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
      const res = await fetch(LEADS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: PROJECT_ID, ...payload }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setState("success");
    } catch {
      setState("error");
      setErrorMsg(
        "Something went wrong — please try again or contact us directly."
      );
    } finally {
      // Fires regardless of the CRM outcome above — a redundant capture
      // path so an enquiry still reaches an inbox if the CRM is down.
      notifyByEmail(payload);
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
