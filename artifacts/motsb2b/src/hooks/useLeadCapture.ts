import { useState, useCallback } from "react";
import { PROJECT_ID, LEADS_ENDPOINT } from "@/config/site";

export type LeadPayload = {
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
};

type State = "idle" | "loading" | "success" | "error";

/**
 * Real lead-capture hook.
 * POSTs to the shared leads endpoint and only transitions to "success"
 * after a genuine 2xx response. Never simulates success.
 */
export function useLeadCapture() {
  const [state, setState] = useState<State>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const submit = useCallback(async (payload: LeadPayload) => {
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
