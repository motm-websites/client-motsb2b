import { motion } from "framer-motion";
import { Link } from "wouter";

// Case studies are illustrative — client names anonymised to protect commercially sensitive information.
const caseStudies = [
  {
    title: "Precision Parts Manufacturer — Maharashtra",
    segment: "B2B Manufacturing · OEM Supply Chain",
    challenge: "A component manufacturer with strong production capacity but no structured pipeline outside three existing OEM relationships. Growth was entirely dependent on existing accounts and personal referrals from the founder — with no visibility into the broader market or formal outreach process.",
    engagement: "B2B Lead Generation + Account-Based Marketing",
    did: [
      "Defined ICP across Tier-1 OEM and export market segments",
      "Built a targeted account universe of 300+ qualified prospects",
      "Executed multi-channel outreach with 7+ touchpoints per account",
      "Installed CRM discipline and weekly pipeline review cadence",
      "Managed appointment setting with procurement and sourcing heads"
    ]
  },
  {
    title: "Industrial Automation Integrator — Pune",
    segment: "Automation & Machinery · B2B Technology",
    challenge: "A 60-person automation and systems integration firm with strong technical delivery capabilities but no formal sales function. Revenue growth had stalled — entirely referral-driven, with no structured outbound motion and no pipeline visibility beyond incoming enquiries.",
    engagement: "Sales Outsourcing + Inside Sales",
    did: [
      "Built the full outbound sales motion from zero — ICP, account list, outreach",
      "Deployed inside-sales execution across email, LinkedIn, and calling channels",
      "Targeted process industry and manufacturing capex cycles for timing precision",
      "Established CRM pipeline tracking and weekly pipeline reporting",
      "Handed off qualified meetings to the client's technical team for closure"
    ]
  },
  {
    title: "Specialty Chemicals Distributor — Gujarat",
    segment: "Industrial · B2B Manufacturing",
    challenge: "A distributor serving industrial accounts facing increasing wallet-share loss as competitors bundled technical services alongside their products. There was no structured account management process, no systematic follow-up, and no visibility into which accounts were at risk.",
    engagement: "Outbound Sales + Pipeline Management",
    did: [
      "Mapped decision-making units across 80+ active industrial accounts",
      "Built structured outreach cadences targeting expansion and cross-sell opportunities",
      "Implemented CRM-based account health tracking and reporting",
      "Executed consistent follow-up across procurement, technical, and commercial contacts",
      "Produced weekly pipeline dashboards with opportunity-stage visibility"
    ]
  }
];

export function Work() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-eyebrow mb-6 block"
          >
            OUR WORK
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="heading-1 mb-8"
          >
            Pipeline built. Revenue won.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="body-text text-muted-foreground max-w-[600px]"
          >
            Illustrative engagements showing how we apply our operating model to real industrial B2B pipeline challenges. Client names are anonymised.
          </motion.p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="pb-32 px-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-12 md:gap-16">
          {caseStudies.map((study, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="card-base p-8 md:p-12"
            >
              {/* Title row */}
              <div className="mb-8 pb-8 border-b border-border">
                <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-2">{study.title}</h2>
                <span className="font-mono text-xs text-muted-foreground">{study.segment}</span>
              </div>

              {/* Engagement type */}
              <div className="mb-8">
                <span className="text-eyebrow mb-2 block">Engagement</span>
                <p className="font-medium text-primary">{study.engagement}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <span className="text-eyebrow mb-4 block">The Challenge</span>
                  <p className="body-text text-foreground leading-relaxed">
                    {study.challenge}
                  </p>
                </div>
                <div>
                  <span className="text-eyebrow mb-4 block">What We Did</span>
                  <ul className="flex flex-col gap-3">
                    {study.did.map((item, i) => (
                      <li key={i} className="flex gap-4 items-start">
                        <span className="text-primary mt-1.5 shrink-0 font-mono text-xs">·</span>
                        <span className="text-foreground text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-card border-t border-border">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="heading-2 mb-6">A similar challenge?</h2>
            <p className="body-text text-muted-foreground mb-10 max-w-[480px] mx-auto">
              Tell us about your pipeline situation. We will be direct about whether our approach fits your business.
            </p>
            <Link href="/contact" className="btn-primary">
              Start a Conversation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
