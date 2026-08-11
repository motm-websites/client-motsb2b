import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const issueLabels: Record<string, string> = {
  "market-access-gap": "Market Access Gap",
  "qualification-failure": "Qualification Failure",
  "conversion-failure": "Conversion Failure",
  "account-penetration-plateau": "Account Penetration Plateau",
  "process-gap": "Process Gap",
};

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [source, setSource] = useState<string | null>(null);
  const [issue, setIssue] = useState<string | null>(null);
  const [issueLabel, setIssueLabel] = useState<string>("");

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full">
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
                <div className="mb-8 p-4 bg-[rgba(212,98,42,0.10)] border border-primary/20 rounded-lg flex items-start gap-4">
                  <span className="text-primary mt-0.5 font-mono text-xs shrink-0">→</span>
                  <div>
                    <span className="text-xs font-mono text-primary uppercase block mb-1">Diagnosis Result</span>
                    <span className="text-foreground font-medium text-sm">Based on your diagnosis: {issueLabel}</span>
                  </div>
                </div>
              )}

              {submitted ? (
                <div className="bg-card border border-border rounded-lg p-12 text-center">
                  <div className="w-16 h-16 bg-[rgba(212,98,42,0.12)] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-medium mb-4">Message received.</h3>
                  <p className="body-text text-muted-foreground mx-auto max-w-[380px]">
                    We will review your submission and respond within 48 hours to schedule a conversation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">
                        Name <span className="text-primary">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        autoComplete="name"
                        className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="company" className="text-sm font-medium text-foreground">
                        Company <span className="text-primary">*</span>
                      </label>
                      <input
                        type="text"
                        id="company"
                        required
                        autoComplete="organization"
                        className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                        placeholder="Company name"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="industry" className="text-sm font-medium text-foreground">
                      Industry <span className="text-primary">*</span>
                    </label>
                    <select
                      id="industry"
                      required
                      defaultValue=""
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
                      Annual revenue range <span className="text-primary">*</span>
                    </label>
                    <select
                      id="revenue"
                      required
                      defaultValue=""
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
                      Primary sales or pipeline challenge <span className="text-primary">*</span>
                    </label>
                    <textarea
                      id="challenge"
                      required
                      rows={5}
                      className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all resize-y"
                      placeholder="Where is your pipeline stalling? What does growth look like for you over the next 12 months?"
                    />
                  </div>

                  <input type="hidden" name="source" value={source || ""} />
                  <input type="hidden" name="issue" value={issue || ""} />

                  <div className="mt-4">
                    <button type="submit" className="btn-primary w-full md:w-auto">
                      Get Your B2B Growth Plan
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
              <div className="card-base p-8 md:p-10 sticky top-32">
                <h3 className="text-xl font-medium mb-8 pb-8 border-b border-border">What to expect</h3>

                <ul className="flex flex-col gap-6 mb-12">
                  <li className="flex gap-4">
                    <span className="font-mono text-primary text-sm mt-0.5 shrink-0">01</span>
                    <span className="text-sm leading-relaxed text-foreground">A structured 45-minute conversation about your business, your market, and your pipeline situation — not a sales call.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-primary text-sm mt-0.5 shrink-0">02</span>
                    <span className="text-sm leading-relaxed text-foreground">A specific outline of what a B2B growth engagement would look like for your situation — scope, approach, and expected outcomes.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-primary text-sm mt-0.5 shrink-0">03</span>
                    <span className="text-sm leading-relaxed text-foreground">Direct feedback on whether our approach fits your situation. If it does not, we will tell you plainly.</span>
                  </li>
                </ul>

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
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
