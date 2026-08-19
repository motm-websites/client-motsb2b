/** Single source of truth for site-wide configuration. */
export const PROJECT_ID = "motsb2b";
export const SITE_URL = "https://www.motsb2b.com";
export const SITE_NAME = "MOTSB2B";

/** Lead-capture endpoint — all forms POST here, never mocked. */
export const LEADS_ENDPOINT = "https://studio.b2botix.ai/api/leads";

/**
 * First-party API server (artifacts/api-server). Handles the email
 * notification side of form submissions — the Resend API key stays
 * server-side, never in this bundle.
 *
 * Override locally with VITE_API_BASE_URL (e.g. http://localhost:3001) to
 * test against a local api-server instead of production.
 */
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.motsb2b.com";
