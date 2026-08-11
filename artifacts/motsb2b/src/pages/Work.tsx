import { motion } from "framer-motion";
import { Link } from "wouter";

// All case studies use anonymised client descriptions.
// Metrics are drawn directly from verified engagement data.
// No metrics have been combined across engagements or used outside their documented context.
const caseStudies = [
  {
    sector: "EPC & Environmental Services",
    tag: "ETP/STP Turnkey Projects",
    challenge:
      "An EPC company specialising in effluent and sewage treatment plant projects needed structured access to decision-makers across industrial and municipal accounts. Their business development was relationship-dependent, with no system for consistent outreach, follow-up, or pipeline tracking across a long and complex sales cycle.",
    engagement: "B2B Lead Generation · Appointment Setting · Pipeline Management",
    approach: [
      "Built a targeted account universe across industrial estates, municipal bodies, and process industry buyers",
      "Mapped decision-makers — plant heads, procurement committees, and environmental compliance officers",
      "Executed multi-channel outreach with a structured 7+ touchpoint cadence per account",
      "Managed disciplined follow-up across all open conversations",
      "Implemented pipeline tracking with full stage-level visibility",
    ],
    metrics: [
      { value: "127", label: "new EPC decision-maker conversations initiated" },
      { value: "92%", label: "follow-up rate achieved across all open opportunities" },
      { value: "100%", label: "pipeline visibility delivered across all active engagements" },
    ],
  },
  {
    sector: "Industrial Automation",
    tag: "Enterprise & Premium Segment",
    challenge:
      "A premium-segment automation solutions provider needed to reach C-suite and senior engineering decision-makers in large industrial enterprises — a buyer profile that is notoriously difficult to access through standard outreach. Their existing approach produced low-quality enquiries and wasted the sales team's time on poorly qualified meetings.",
    engagement: "Account-Based Marketing (ABM) · B2B Lead Generation · Inside Sales",
    approach: [
      "Defined a precise ICP targeting enterprise-scale manufacturing and process industry accounts",
      "Deployed ABM methodology — personalised, account-specific outreach at the C-suite and VP level",
      "Executed multi-channel engagement across calling, email, LinkedIn, and WhatsApp",
      "Applied rigorous qualification criteria before advancing any opportunity",
      "Built and managed the pipeline through CRM with full opportunity-stage tracking",
    ],
    metrics: [
      { value: "150+", label: "sales-ready leads generated" },
      { value: "85%", label: "C-suite and senior-level engagement rate" },
      { value: "95%", label: "lead qualification rate — measured against defined ICP criteria" },
      { value: "$2.5M+", label: "pipeline value built" },
    ],
  },
  {
    sector: "Industrial Belt Manufacturing & Export",
    tag: "International Market Expansion",
    challenge:
      "An established industrial belt manufacturer with a strong domestic position sought to develop international export markets — specifically to identify qualified importers, distributors, and OEM buyers across geographies. They had no existing international sales infrastructure and no structured process for importer identification or international outreach.",
    engagement: "Market Research · Outbound Sales · International Expansion",
    approach: [
      "Conducted systematic research across target geographies to identify qualified importers and distributors",
      "Mapped stakeholders — purchasing leads, technical managers, and commercial decision-makers — at each target account",
      "Executed multi-channel international outreach adapted for time zones and local business norms",
      "Managed follow-up across 60+ active importer conversations simultaneously",
      "Developed and tracked qualified export opportunities through a structured pipeline",
    ],
    metrics: [
      { value: "300+", label: "companies researched across target export markets" },
      { value: "120+", label: "qualified importers identified and profiled" },
      { value: "80+", label: "decision-maker stakeholders mapped" },
      { value: "60+", label: "active importer conversations initiated" },
      { value: "12–15", label: "qualified export opportunities developed" },
      { value: "20–30%", label: "annual growth sustained over 3 years of engagement" },
    ],
  },
  {
    sector: "Steel & Alloy Trading",
    tag: "Customer Acquisition & Revenue Predictability",
    challenge:
      "A steel and alloy trading business was growing through opportunistic transactions rather than a structured customer acquisition system. Revenue was unpredictable, repeat business was low relative to potential, and the owner was personally involved in most sales conversations — creating a ceiling on scale and a dependency that could not be resolved without a system.",
    engagement: "Sales Outsourcing · Inside Sales · Pipeline Management",
    approach: [
      "Built a structured outbound acquisition program targeting industrial buyers across manufacturing and fabrication segments",
      "Deployed inside-sales execution across calling, email, and WhatsApp with disciplined follow-up cadences",
      "Implemented account management discipline to grow repeat orders from existing customers",
      "Installed CRM tracking with weekly pipeline dashboards and KPI accountability",
      "Systematically reduced owner involvement in routine sales conversations",
    ],
    metrics: [
      { value: "70+", label: "new customers onboarded" },
      { value: "45%", label: "increase in repeat orders from existing customers" },
      { value: "~30%", label: "revenue growth over the engagement period" },
      { value: "+25%", label: "expansion in active customer base" },
      { value: "+40%", label: "improvement in sales predictability" },
      { value: "75%", label: "reduction in owner's direct involvement in sales" },
    ],
  },
  {
    sector: "Precision Component Manufacturing",
    tag: "OEM Supply Chain & MNC Growth",
    challenge:
      "The Indian subsidiary of a global precision manufacturing group needed to expand its OEM customer base beyond existing relationships. Decision-maker access was limited, pipeline depth was shallow, and the sales motion was not generating enough qualified opportunities to meet growth targets set by the global parent.",
    engagement: "B2B Lead Generation · ABM · Appointment Setting",
    approach: [
      "Defined ICP across Tier-1 OEM, export, and precision sub-assembly segments",
      "Built a targeted account universe and mapped decision-makers — sourcing heads, engineering leads, and procurement managers",
      "Deployed multi-channel ABM outreach with account-specific technical messaging",
      "Managed systematic follow-up across all open opportunities",
      "Delivered qualified meetings and tracked opportunity progression through CRM",
    ],
    metrics: [
      { value: "2×–3×", label: "revenue growth achieved over the engagement period" },
      { value: "60%", label: "wider OEM reach — new customer segments accessed" },
      { value: "80%", label: "increase in decision-maker access across target accounts" },
      { value: "2×–3×", label: "improvement in pipeline depth and visibility" },
    ],
  },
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
            Engagements across industrial B2B — EPC, automation, export, trading, and precision manufacturing. Client identities are anonymised. All metrics are drawn from documented engagement data.
          </motion.p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="pb-32 px-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-10 md:gap-14">
          {caseStudies.map((study, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="card-base p-8 md:p-12"
            >
              {/* Header row */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-8 pb-8 border-b border-border">
                <div>
                  <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-1">{study.sector}</h2>
                  <span className="font-mono text-xs text-muted-foreground">{study.tag}</span>
                </div>
                <span className="shrink-0 font-mono text-xs text-primary bg-[rgba(212,98,42,0.10)] border border-primary/20 px-3 py-1.5 rounded self-start">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Engagement */}
              <div className="mb-8">
                <span className="text-eyebrow mb-2 block">Engagement</span>
                <p className="font-medium text-primary text-sm">{study.engagement}</p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 py-8 mb-8 bg-[rgba(255,255,255,0.02)] rounded-lg border border-border px-6">
                {study.metrics.map((m, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <span className="font-mono tabular-nums text-2xl md:text-3xl font-medium text-foreground leading-none">
                      {m.value}
                    </span>
                    <span className="text-xs text-muted-foreground leading-snug mt-1">{m.label}</span>
                  </div>
                ))}
              </div>

              {/* Challenge + Approach */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <span className="text-eyebrow mb-4 block">The Challenge</span>
                  <p className="body-text text-foreground text-sm leading-relaxed">{study.challenge}</p>
                </div>
                <div>
                  <span className="text-eyebrow mb-4 block">What We Did</span>
                  <ul className="flex flex-col gap-3">
                    {study.approach.map((item, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="text-primary shrink-0 font-mono text-xs mt-1">·</span>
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
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="heading-2 mb-6">A similar challenge?</h2>
            <p className="body-text text-muted-foreground mb-10 max-w-[480px] mx-auto">
              Tell us about your pipeline situation. We will be direct about whether our approach fits your business.
            </p>
            <Link href="/contact" className="btn-primary">
              Get Your B2B Growth Plan
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
