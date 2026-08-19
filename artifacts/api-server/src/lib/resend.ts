import { Resend } from "resend";

let client: Resend | null = null;

function getClient(): Resend {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) {
    throw new Error(
      "RESEND_API_KEY environment variable is required but was not provided.",
    );
  }
  if (!client) {
    client = new Resend(apiKey);
  }
  return client;
}

export type ContactSubmission = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message?: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(submission: ContactSubmission): string {
  const rows: Array<[string, string | undefined]> = [
    ["Name", submission.name],
    ["Email", submission.email],
    ["Phone", submission.phone],
    ["Company", submission.company],
    ["Message", submission.message],
  ];

  const rowsHtml = rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:12px 16px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#374151;width:140px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:12px 16px;border-bottom:1px solid #e5e7eb;color:#111827;white-space:pre-wrap;">${escapeHtml(value ?? "")}</td>
        </tr>`,
    )
    .join("");

  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;">
      <div style="background:#0B1622;padding:24px 28px;border-radius:8px 8px 0 0;">
        <h1 style="margin:0;color:#ffffff;font-size:18px;font-weight:700;">New Website Enquiry</h1>
      </div>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;border-top:none;">
        ${rowsHtml}
      </table>
      <p style="color:#9ca3af;font-size:12px;margin-top:16px;">Submitted via the MOTSB2B website contact form.</p>
    </div>
  `;
}

export async function sendContactEmail(
  submission: ContactSubmission,
): Promise<void> {
  const to = process.env["CONTACT_EMAIL"];
  if (!to) {
    throw new Error(
      "CONTACT_EMAIL environment variable is required but was not provided.",
    );
  }

  const resend = getClient();
  const { error } = await resend.emails.send({
    from: "MOTSB2B Website <hello@motsb2b.com>",
    to,
    replyTo: submission.email,
    subject: `New Website Enquiry - ${submission.name}`,
    html: buildEmailHtml(submission),
  });

  if (error) {
    // The Resend SDK's error object never contains the API key — safe to surface.
    throw new Error(error.message || "Resend failed to send the email.");
  }
}
