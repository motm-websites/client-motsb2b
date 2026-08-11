import { motion } from "framer-motion";

export function Work() {
  const caseStudies = [
    {
      title: "Precision Parts Manufacturer — Maharashtra",
      challenge: "A Tier-2 auto component supplier with Rs.35Cr revenue, entirely dependent on 3 OEM customers. No structured pipeline outside existing relationships.",
      engagement: "Market Entry & Account Acquisition — 9 months",
      metrics: [
        { value: "22Cr", label: "pipeline built" },
        { value: "18", label: "new enterprise accounts" },
        { value: "4", label: "new OEM relationships" }
      ],
      did: [
        "Built ICP for Tier-1 OEM and export markets",
        "Deployed structured outreach across 240 target accounts",
        "Installed CRM discipline and weekly pipeline review cadence"
      ]
    },
    {
      title: "Industrial Automation Integrator — Pune",
      challenge: "A 60-person automation firm with strong technical delivery but no formal sales function. Growth was entirely referral-driven; revenue stalled at Rs.12Cr for 3 years.",
      engagement: "Sales Organisation Design + Pipeline Development — 12 months",
      metrics: [
        { value: "8.4Cr", label: "new revenue" },
        { value: "3x", label: "pipeline depth" },
        { value: "0 to 4", label: "sales team size" }
      ],
      did: [
        "Designed sales team structure and hired first 2 salespeople",
        "Built outreach motion targeting process industry capex cycles",
        "Delivered proposal templates and pursuit playbooks"
      ]
    },
    {
      title: "Specialty Chemicals Distributor — Gujarat",
      challenge: "Rs.28Cr distributor losing wallet share with key industrial accounts as competitors offered technical services. No account retention system in place.",
      engagement: "Revenue Retention & Growth — 6 months",
      metrics: [
        { value: "94%", label: "retention (from 71%)" },
        { value: "6.2Cr", label: "expansion revenue" },
        { value: "2.4x", label: "average account size" }
      ],
      did: [
        "Deployed account health scoring across 85 active accounts",
        "Built QBR framework and escalation protocols",
        "Launched value-add technical services bundling"
      ]
    }
  ];

  return (
    <div className="w-full">
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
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
            className="body-text text-muted-foreground mx-auto"
          >
            Case studies use anonymised client names to protect commercially sensitive information.
          </motion.p>
        </div>
      </section>

      <section className="pb-32 px-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-16 md:gap-24">
          {caseStudies.map((study, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="card-base p-8 md:p-12"
            >
              <h2 className="heading-2 mb-2 text-primary">{study.title}</h2>
              <span className="text-sm font-mono text-muted-foreground block mb-10">
                {study.engagement}
              </span>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 py-8 border-y border-border">
                {study.metrics.map((metric, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <span className="font-mono text-3xl font-medium text-foreground">
                      {metric.value === "22Cr" || metric.value === "8.4Cr" || metric.value === "6.2Cr" ? "Rs." : ""}{metric.value}
                    </span>
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <span className="text-eyebrow mb-4 block">The Challenge</span>
                  <p className="body-text text-foreground">
                    {study.challenge}
                  </p>
                </div>
                <div>
                  <span className="text-eyebrow mb-4 block">What We Did</span>
                  <ul className="flex flex-col gap-3">
                    {study.did.map((item, i) => (
                      <li key={i} className="flex gap-4 items-start">
                        <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
