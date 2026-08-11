import { motion } from "framer-motion";
import { Link } from "wouter";
import { DiagnosisEngine } from "@/components/DiagnosisEngine";
import { ScrollTimeline } from "@/components/ScrollTimeline";

const painPoints = [
  "No consistent B2B lead generation system — dependent on referrals or personal relationships.",
  "Opportunities lost due to weak or absent follow-up discipline.",
  "Wrong targeting — reaching the wrong companies, industries or contacts.",
  "Poor visibility into pipeline stages, opportunity value and next actions.",
  "No structured sales approach or process documentation.",
  "Limited access to decision-makers — procurement heads, plant heads, C-suite, engineering leaders.",
  "Founder or owner spending 4+ hours per day on sales firefighting.",
  "Person-dependent selling that cannot scale.",
  "Long industrial buying cycles (6–18 months) without a system to manage them.",
  "Fragmented or inconsistent outbound activity.",
  "Export businesses unable to identify qualified importers or key international stakeholders.",
  "Low repeat business and unpredictable revenue forecasting.",
];

export function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const sectors = [
    "EPC & ENVIRONMENTAL SERVICES",
    "PRECISION MANUFACTURING",
    "INDUSTRIAL AUTOMATION",
    "INDUSTRIAL BELT & EXPORT",
    "STEEL & ALLOY TRADING",
    "ENGINEERING PRODUCTS",
    "MACHINERY",
    "B2B TECHNOLOGY",
    "B2B PROFESSIONAL SERVICES",
  ];

  const services = [
    {
      title: "B2B Lead Generation",
      desc: "Identify the right industries, companies, and decision-makers. Execute targeted outreach to generate qualified opportunities — not raw lead volume.",
    },
    {
      title: "Account-Based Marketing",
      desc: "Target specific named accounts and decision-making units with personalised, brand-aligned outreach and rigorous qualification.",
    },
    {
      title: "Sales Outsourcing",
      desc: "End-to-end sales execution as an extension of your internal team — prospecting, outreach, follow-up, qualification, and pipeline management.",
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center pt-20 pb-32 px-6 overflow-hidden blueprint-grid">
        <div className="scan-line" />

        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
            }}
            className="flex flex-col items-center"
          >
            <motion.span variants={fadeInUp} className="text-eyebrow mb-6">
              B2B GROWTH & SALES EXECUTION
            </motion.span>

            <motion.h1 variants={fadeInUp} className="heading-1 mb-8 max-w-[820px]">
              Build qualified B2B pipeline — not just more leads.
            </motion.h1>

            <motion.p variants={fadeInUp} className="body-text text-muted-foreground mb-12 max-w-[680px]">
              From market research and account targeting to decision-maker outreach, follow-up, qualification, and pipeline management — MOTSB2B combines strategy with execution so growth does not depend on referrals, founders, or inconsistent sales activity.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link href="/contact" className="btn-primary">
                Get Your B2B Growth Plan
              </Link>
              <Link href="/services" className="btn-secondary">
                See our services →
              </Link>
            </motion.div>

            {/* Portfolio-level proof points */}
            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-sm text-muted-foreground">
              <span><span className="font-mono tabular-nums text-foreground font-medium">140+</span> businesses supported</span>
              <span className="hidden sm:inline text-border">·</span>
              <span><span className="font-mono tabular-nums text-foreground font-medium">100+</span> team members</span>
              <span className="hidden sm:inline text-border">·</span>
              <span>Omnichannel: calling, email, LinkedIn, WhatsApp &amp; field visits</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Transformation Band */}
      <section className="w-full py-10 px-6 bg-card border-b border-border overflow-x-auto">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-mono">
            {[
              ["Reactive", "Proactive"],
              ["Referral-dependent", "Market-driven"],
              ["Person-dependent", "System-driven"],
              ["Inconsistent", "Repeatable"],
              ["Activity-focused", "Qualified-opportunity focused"],
            ].map(([from, to], idx) => (
              <span key={idx} className="flex items-center gap-2 whitespace-nowrap">
                <span className="text-muted-foreground line-through">{from}</span>
                <span className="text-primary">→</span>
                <span className="text-foreground font-medium">{to}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnosis Engine */}
      <section className="w-full bg-background border-y border-border">
        <DiagnosisEngine />
      </section>

      {/* Sectors Band */}
      <section className="w-full py-12 px-6 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
          <span className="text-eyebrow">SECTORS WE OPERATE IN</span>
          <div className="flex flex-wrap justify-center gap-3">
            {sectors.map((sector) => (
              <span key={sector} className="px-4 py-2 rounded border border-border bg-background text-xs font-mono text-muted-foreground">
                {sector}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="w-full py-24 md:py-32 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">CHALLENGES WE SOLVE</span>
            <h2 className="heading-2 max-w-xl">If any of these sound familiar, we should talk.</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {painPoints.map((point, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: (idx % 2) * 0.06 }}
                className="flex gap-4 items-start py-5 border-b border-border last:border-b-0 md:odd:pr-12 md:even:pl-12 md:even:border-l md:even:border-border"
              >
                <span className="text-primary shrink-0 font-mono text-xs mt-1">—</span>
                <p className="text-foreground text-sm leading-relaxed">{point}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-12"
          >
            <Link href="/contact" className="btn-primary">
              Get Your B2B Growth Plan
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="w-full py-24 md:py-32 px-6 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">WHAT WE DO</span>
            <h2 className="heading-2 max-w-xl">Qualified pipeline, systematically built.</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="card-base p-8 flex flex-col h-full group"
              >
                <div className="flex-1">
                  <h3 className="text-xl font-medium mb-4">{service.title}</h3>
                  <p className="body-text text-muted-foreground mb-8 text-sm md:text-base">
                    {service.desc}
                  </p>
                </div>
                <Link href="/services" className="text-primary font-medium text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn more <span aria-hidden="true">→</span>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4 }}
          >
            <Link href="/services" className="btn-secondary inline-flex">
              View all 10 services →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="w-full py-24 md:py-32 px-6 bg-background">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">THE DISTINCTION</span>
            <h2 className="heading-2">Not a lead vendor. A growth-execution partner.</h2>
          </motion.div>

          <div className="flex flex-col gap-0">
            {[
              {
                label: "DOMAIN DEPTH",
                text: "Industrial and engineering domain understanding — not a generic digital agency. We know technical products, application-based selling, and how procurement works in manufacturing and engineering organisations.",
              },
              {
                label: "STRATEGY + EXECUTION",
                text: "Research, targeting, outreach, follow-up, qualification, and pipeline management combined in one engagement. A cross-functional team — researchers, tele-sales, email marketers, LinkedIn specialists, campaign coordinators, supervisors — not a single freelancer.",
              },
              {
                label: "PRECISION OVER VOLUME",
                text: "Qualified opportunities, decision-maker access, and account fit prioritised over raw lead counts. Long industrial buying cycles require months of consistent, multi-stakeholder engagement — not a spray of cold messages.",
              },
              {
                label: "TRANSPARENT ACCOUNTABILITY",
                text: "Weekly dashboards, KPI accountability, and full pipeline visibility. We operate as an embedded extension of your sales team — not an external vendor sending a monthly report.",
              },
              {
                label: "LONG-CYCLE CAPABILITY",
                text: "Pipeline management designed for 6–18 month industrial sales cycles. We maintain seven or more touchpoints per prospect, manage multi-stakeholder engagement, and track every opportunity through every stage.",
              },
            ].map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="flex flex-col md:flex-row gap-6 md:gap-16 items-start border-b border-border py-10 first:pt-0 last:border-b-0"
              >
                <div className="w-52 shrink-0">
                  <span className="text-eyebrow text-primary">{pillar.label}</span>
                </div>
                <p className="body-text text-foreground font-medium md:text-lg leading-relaxed">
                  {pillar.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll Timeline */}
      <section className="w-full bg-card border-y border-border">
        <ScrollTimeline />
      </section>

      {/* CTA Section */}
      <section className="w-full py-24 md:py-32 px-6 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="heading-2 mb-6">Ready to build a real pipeline?</h2>
            <p className="body-text text-muted-foreground mx-auto mb-12 max-w-[580px]">
              Tell us about your business. We will be direct about whether and how we can help — no pitch, no generic proposal.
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
