import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLeadCapture } from "@/hooks/useLeadCapture";
import { WEB3FORMS_ACCESS_KEY } from "@/config/site";
import { SEO } from "@/components/SEO";

/**
 * Best-effort email notification via Web3Forms — the lead is already
 * captured via `useLeadCapture` above, so a failure here must never affect
 * the visitor-facing success state.
 */
async function notifyByEmail(payload: {
  name: string;
  email: string;
  phone?: string;
  company: string;
  message: string;
}) {
  if (!WEB3FORMS_ACCESS_KEY) return;
  try {
    // FormData (not JSON) is required: a JSON content-type forces a CORS
    // preflight that Web3Forms rejects for arbitrary origins, while a
    // FormData POST is a "simple request" that skips preflight entirely.
    const formData = new FormData();
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", `New contact form submission — ${payload.company}`);
    formData.append("name", payload.name);
    formData.append("email", payload.email);
    formData.append("company", payload.company);
    if (payload.phone) formData.append("phone", payload.phone);
    formData.append("message", payload.message);

    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });
  } catch {
    // Best-effort — silently ignore, the lead is already captured above.
  }
}

const issueLabels: Record<string, string> = {
  "market-access-gap": "Market Access Gap",
  "qualification-failure": "Qualification Failure",
  "conversion-failure": "Conversion Failure",
  "account-penetration-plateau": "Account Penetration Plateau",
  "process-gap": "Process Gap",
};

const CONTACT_FAQ_JSONLD = {
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What happens after I submit the contact form?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We review your submission and respond within 48 hours to schedule a structured 45-minute conversation — not a sales call. We will be direct about whether and how we can help.",
      },
    },
    {
      "@type": "Question",
      name: "Is MOTSB2B right for my engineering or manufacturing business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "MOTSB2B works with Indian engineering, manufacturing, and industrial B2B businesses with annual revenues between Rs.2Cr and Rs.200Cr+ that are looking to build qualified pipeline beyond referrals. If that describes your business, submit your details and we will assess fit honestly.",
      },
    },
    {
      "@type": "Question",
      name: "Where is MOTSB2B located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "MOTSB2B is based at Wagholi, Pune — Beside Mahindra Showroom, First Floor, Reality Warehousing Pvt Ltd, Gat No.-1337/1, Pune-Nagar Road, Pune 412207. It is a specialist brand under MOTM Technologies (motm.tech).",
      },
    },
  ],
};

export function Contact() {
  const { isLoading, isSuccess, isError, errorMsg, submit } = useLeadCapture();

  const [source, setSource] = useState<string | null>(null);
  const [issue, setIssue] = useState<string | null>(null);
  const [issueLabel, setIssueLabel] = useState<string>("");

  // Controlled fields — preserved on error so visitor never loses input
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [industry, setIndustry] = useState("");
  const [revenue, setRevenue] = useState("");
  const [challenge, setChallenge] = useState("");

  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sourceParam = params.get("source");
    const issueParam = params.get("issue");
    if (sourceParam === "diagnosis" && issueParam) {
      setSource(sourceParam);
      setIssue(issueParam);
      setIssueLabel(issueLabels[issueParam] || "Pipeline Gap");
    }
  }, []);

  // Focus first field on error so visitor can correct and re-submit
  useEffect(() => {
    if (isError) firstFieldRef.current?.focus();
  }, [isError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
      phone: phone || undefined,
      company,
      message: contextLines,
    });

    notifyByEmail({
      name,
      email,
      phone: phone || undefined,
      company,
      message: contextLines,
    });
  };

  return (
    <div className="w-full">
      <SEO
        title="Get Your B2B Growth Plan"
        description="Tell us about your business, your market, and where your pipeline is stalling. MOTSB2B will be direct about whether and how we can help — no pitch, no generic proposal."
        canonical="/contact"
        jsonLd={CONTACT_FAQ_JSONLD}
      />

      <section className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 md:mb-24">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-eyebrow mb-6 block"
            >
              CONTACT
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="heading-1 mb-8"
            >
              Get your B2B growth plan.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="body-text text-muted-foreground max-w-[580px]"
            >
              Tell us about your business, your market, and where your pipeline is stalling. We will be direct about whether and how we can help — no pitch, no generic proposal.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-7"
            >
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
                  <h2 className="text-2xl font-medium mb-4">Message received.</h2>
                  <p className="body-text text-muted-foreground mx-auto max-w-[380px]">
                    We will review your submission and respond within 48 hours to schedule a conversation.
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
                        Phone <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                        placeholder="+91 98765 43210"
                      />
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
            </motion.div>

            {/* Right panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="lg:col-span-5"
            >
              <div className="card-base p-8 md:p-10 lg:!sticky lg:!top-32">
                <h2 className="text-xl font-medium mb-8 pb-8 border-b border-border">What to expect</h2>

                <ol className="flex flex-col gap-6 mb-12" aria-label="What happens after you submit">
                  <li className="flex gap-4">
                    <span className="font-mono text-primary text-sm mt-0.5 shrink-0" aria-hidden="true">01</span>
                    <span className="text-sm leading-relaxed text-foreground">A structured 45-minute conversation about your business, your market, and your pipeline situation — not a sales call.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-primary text-sm mt-0.5 shrink-0" aria-hidden="true">02</span>
                    <span className="text-sm leading-relaxed text-foreground">A specific outline of what a B2B growth engagement would look like for your situation — scope, approach, and expected outcomes.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-primary text-sm mt-0.5 shrink-0" aria-hidden="true">03</span>
                    <span className="text-sm leading-relaxed text-foreground">Direct feedback on whether our approach fits your situation. If it does not, we will tell you plainly.</span>
                  </li>
                </ol>

                <div className="flex flex-col gap-6 pt-8 border-t border-border">
                  <div>
                    <span className="text-eyebrow block mb-2">OFFICE</span>
                    <address className="not-italic text-sm text-foreground leading-relaxed">
                      Beside Mahindra Showroom, First Floor<br />
                      Reality Warehousing Pvt Ltd<br />
                      Gat No.-1337/1, Pune-Nagar Road<br />
                      Wagholi, Pune – 412207
                    </address>
                  </div>
                  <div>
                    <span className="text-eyebrow block mb-2">PARENT ENTITY</span>
                    <a
                      href="https://motm.tech"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-foreground hover:text-primary transition-colors font-medium"
                    >
                      MOTM Technologies (motm.tech)
                    </a>
                  </div>
                </div>

                {/* FAQ — AEO/GEO: structured, directly-quotable answers */}
                <div className="mt-8 pt-8 border-t border-border">
                  <h3 className="text-xs text-eyebrow mb-5">COMMON QUESTIONS</h3>
                  <dl className="flex flex-col gap-5">
                    <div>
                      <dt className="text-sm font-medium text-foreground mb-1">Is this a sales call?</dt>
                      <dd className="text-xs text-muted-foreground leading-relaxed">No. Our first conversation is a structured assessment — we ask specific questions about your pipeline, your market, and your business. We tell you directly if we can help.</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-foreground mb-1">How long does a response take?</dt>
                      <dd className="text-xs text-muted-foreground leading-relaxed">We respond within 48 hours of receiving your submission to schedule the conversation at a time that suits you.</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Google Maps embed */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-eyebrow mb-4 block">FIND US</span>
            <p className="text-sm text-muted-foreground mb-5 max-w-[52ch]">
              Beside Mahindra Showroom, First Floor, Reality Warehousing Pvt Ltd,
              Gat No.-1337/1, Pune-Nagar Road, Wagholi, Pune – 412207
            </p>
            <div className="rounded-2xl overflow-hidden border border-border h-[320px] md:h-[400px]">
              <iframe
                title="MOTSB2B Office — Wagholi, Pune"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Reality+Warehousing+Pvt+Ltd,+Gat+No+1337,+Pune+Nagar+Road,+Wagholi,+Pune+412207,+India&output=embed&z=15"
                style={{ border: 0 }}
                aria-label="Map showing MOTSB2B office at Wagholi, Pune"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
