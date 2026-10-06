import { useEffect, useRef, useState } from "react";
import { useLeadCapture } from "@/hooks/useLeadCapture";

export const issueLabels: Record<string, string> = {
  "market-access-gap": "Market Access Gap",
  "qualification-failure": "Qualification Failure",
  "conversion-failure": "Conversion Failure",
  "account-penetration-plateau": "Account Penetration Plateau",
  "process-gap": "Process Gap",
};

interface ContactFormProps {
  /** Pre-fills the hidden "source" field (e.g. "strategy", "diagnosis"). */
  source?: string | null;
  /** Pre-fills the hidden "issue" field when source is "diagnosis". */
  issue?: string | null;
}

/**
 * The MOTSB2B contact/inquiry form — same fields, validation, and
 * submit behavior used on the /contact page and inside the contact modal.
 * Kept as the single implementation so both call sites stay in sync.
 */
export function ContactForm({ source = null, issue = null }: ContactFormProps) {
  const { isLoading, isSuccess, isError, errorMsg, submit } = useLeadCapture();

  const issueLabel = issue ? issueLabels[issue] || "Pipeline Gap" : "";

  // Controlled fields — preserved on error so visitor never loses input
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [industry, setIndustry] = useState("");
  const [revenue, setRevenue] = useState("");
  const [challenge, setChallenge] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const firstFieldRef = useRef<HTMLInputElement>(null);
  const phoneFieldRef = useRef<HTMLInputElement>(null);

  // Focus first field on error so visitor can correct and re-submit
  useEffect(() => {
    if (isError) firstFieldRef.current?.focus();
  }, [isError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const honeypot = (e.currentTarget as HTMLFormElement).elements.namedItem("_gotcha") as HTMLInputElement | null;

    // Phone is mandatory — block submission and surface a clear message
    // if it's missing (the form has noValidate, so this must be enforced here).
    if (!phone.trim()) {
      setPhoneError("Phone number is required.");
      phoneFieldRef.current?.focus();
      return;
    }
    setPhoneError(null);

    // Build message that captures the full context of the form
    const contextLines = [
      challenge,
      industry ? `Industry: ${industry}` : "",
      revenue ? `Revenue range: ${revenue}` : "",
      source === "diagnosis" && issueLabel ? `Diagnosis issue: ${issueLabel}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    await submit({
      name,
      email,
      phone,
      company,
      message: contextLines,
      ...(honeypot?.value ? { _gotcha: honeypot.value } : {}),
    });
  };

  return (
    <div>
      {source === "diagnosis" && (
        <div className="mb-8 p-4 bg-[rgba(205,62,45,0.10)] border border-primary/20 rounded-lg flex items-start gap-4">
          <span className="text-primary mt-0.5 font-mono text-xs shrink-0">→</span>
          <div>
            <span className="text-xs font-mono text-primary uppercase block mb-1">Diagnosis Result</span>
            <span className="text-foreground font-medium text-sm">Based on your diagnosis: {issueLabel}</span>
          </div>
        </div>
      )}

      {isSuccess ? (
        <div className="bg-card border border-border rounded-lg p-12 text-center">
          <div className="w-16 h-16 bg-[rgba(205,62,45,0.12)] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 className="text-2xl font-medium mb-4">Thank you!</h2>
          <p className="body-text text-muted-foreground mx-auto max-w-[380px]">
            Your inquiry has been submitted successfully. We'll get back to you shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
          {/* Error banner */}
          {isError && (
            <div role="alert" className="p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-foreground">
                Name <span className="text-primary" aria-hidden="true">*</span>
              </label>
              <input
                ref={firstFieldRef}
                type="text"
                id="name"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                placeholder="Your name"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="company" className="text-sm font-medium text-foreground">
                Company <span className="text-primary" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="company"
                required
                autoComplete="organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                placeholder="Company name"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Work email <span className="text-primary" aria-hidden="true">*</span>
              </label>
              <input
                type="email"
                id="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                placeholder="you@company.com"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-sm font-medium text-foreground">
                Phone <span className="text-primary" aria-hidden="true">*</span>
              </label>
              <input
                ref={phoneFieldRef}
                type="tel"
                id="phone"
                required
                autoComplete="tel"
                aria-invalid={phoneError ? true : undefined}
                aria-describedby={phoneError ? "phone-error" : undefined}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneError) setPhoneError(null);
                }}
                className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                placeholder="+91 98765 43210"
              />
              {phoneError && (
                <p id="phone-error" role="alert" className="text-xs text-red-600">
                  {phoneError}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="industry" className="text-sm font-medium text-foreground">
              Industry <span className="text-primary" aria-hidden="true">*</span>
            </label>
            <select
              id="industry"
              required
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all appearance-none"
            >
              <option value="" disabled>Select your industry…</option>
              <option value="EPC & Environmental Services">EPC &amp; Environmental Services</option>
              <option value="Precision Manufacturing & OEM Supply">Precision Manufacturing &amp; OEM Supply</option>
              <option value="Industrial Automation">Industrial Automation</option>
              <option value="Industrial Belt Manufacturing & Export">Industrial Belt Manufacturing &amp; Export</option>
              <option value="Steel & Alloy Trading">Steel &amp; Alloy Trading</option>
              <option value="Engineering Product Manufacturing">Engineering Product Manufacturing</option>
              <option value="Machinery & Capital Equipment">Machinery &amp; Capital Equipment</option>
              <option value="B2B Technology">B2B Technology</option>
              <option value="B2B Professional Services">B2B Professional Services</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="revenue" className="text-sm font-medium text-foreground">
              Annual revenue range <span className="text-primary" aria-hidden="true">*</span>
            </label>
            <select
              id="revenue"
              required
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
              className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all appearance-none"
            >
              <option value="" disabled>Select a range…</option>
              <option value="Under Rs.2Cr">Under Rs.2Cr</option>
              <option value="Rs.2–10Cr">Rs.2–10Cr</option>
              <option value="Rs.10–50Cr">Rs.10–50Cr</option>
              <option value="Rs.50–200Cr">Rs.50–200Cr</option>
              <option value="Above Rs.200Cr">Above Rs.200Cr</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="challenge" className="text-sm font-medium text-foreground">
              Primary sales or pipeline challenge <span className="text-primary" aria-hidden="true">*</span>
            </label>
            <textarea
              id="challenge"
              required
              rows={5}
              value={challenge}
              onChange={(e) => setChallenge(e.target.value)}
              className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all resize-y"
              placeholder="Where is your pipeline stalling? What does growth look like for you over the next 12 months?"
            />
          </div>

          <input type="hidden" name="source" value={source || ""} />
          {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
          <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>
          <input type="hidden" name="issue" value={issue || ""} />

          <div className="mt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full md:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Sending…" : "Get Your B2B Growth Plan"}
            </button>
            <p className="text-xs text-muted-foreground mt-4">
              No pitch. Direct assessment of your situation within 48 hours.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
