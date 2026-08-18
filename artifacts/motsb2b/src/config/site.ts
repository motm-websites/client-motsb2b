/** Single source of truth for site-wide configuration. */
export const PROJECT_ID = "motsb2b";
export const SITE_URL = "https://www.motsb2b.com";
export const SITE_NAME = "MOTSB2B";

/** Lead-capture endpoint — all forms POST here, never mocked. */
export const LEADS_ENDPOINT = "https://studio.b2botix.ai/api/leads";

/**
 * Web3Forms access key — routes contact-form submissions to an inbox by email.
 * Get one free at https://web3forms.com (enter the destination email, no
 * signup required) and paste it here. Safe to expose client-side — it is a
 * public form identifier, not a secret.
 */
export const WEB3FORMS_ACCESS_KEY = "c70739ef-bf68-440a-916d-9f3d9531bc4f";
