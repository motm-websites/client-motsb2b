import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { ContactForm } from "@/components/ContactForm";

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
  const [source, setSource] = useState<string | null>(null);
  const [issue, setIssue] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sourceParam = params.get("source");
    const issueParam = params.get("issue");
    if (sourceParam === "diagnosis" && issueParam) {
      setSource(sourceParam);
      setIssue(issueParam);
    }
  }, []);

  return (
    <div className="w-full">
      <SEO
        title="Contact MOTSB2B | Get Your B2B Growth Plan"
        description="Talk to MOTSB2B about your B2B growth goals. Explore lead generation, sales outsourcing, appointment setting, account-based marketing, and other growth solutions."
        canonical="/contact"
        jsonLd={CONTACT_FAQ_JSONLD}
        fullTitle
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
              style={{ fontSize: "clamp(2.6rem, 5.5vw, 5rem)" }}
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
              <ContactForm source={source} issue={issue} />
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
