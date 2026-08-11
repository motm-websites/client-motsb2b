import { motion } from "framer-motion";
import { Link } from "wouter";
import { DiagnosisEngine } from "@/components/DiagnosisEngine";
import { ScrollTimeline } from "@/components/ScrollTimeline";

export function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const sectors = [
    "B2B MANUFACTURING",
    "ENGINEERING",
    "INDUSTRIAL",
    "OEM & TIER-1 SUPPLIERS",
    "AUTOMATION & MACHINERY",
    "TECHNOLOGY (B2B)",
    "PROFESSIONAL SERVICES"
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
    }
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

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary">
                Start a Conversation
              </Link>
              <Link href="/services" className="btn-secondary">
                See our services →
              </Link>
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
              ["Activity-focused", "Qualified-opportunity focused"]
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

      {/* Services Preview */}
      <section className="w-full py-24 md:py-32 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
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
                viewport={{ once: true, margin: '-80px' }}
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
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4 }}
          >
            <Link href="/services" className="btn-secondary inline-flex">
              View all services →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* What makes MOTSB2B different */}
      <section className="w-full py-24 md:py-32 px-6 bg-card border-y border-border">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">THE DISTINCTION</span>
            <h2 className="heading-2">Not a lead vendor. A growth-execution partner.</h2>
          </motion.div>

          <div className="flex flex-col gap-12">
            {[
              {
                label: "PRECISION OVER VOLUME",
                text: "Account fit, stakeholder relevance, qualification, and brand alignment matter more than raw lead counts. Long industrial buying cycles require months of consistent follow-up and multi-stakeholder engagement."
              },
              {
                label: "INDUSTRIAL DOMAIN DEPTH",
                text: "We understand industrial products, technical applications, and the distinct logic of manufacturing and engineering procurement — no generalist playbooks, no consumer-marketing thinking."
              },
              {
                label: "STRATEGY + EXECUTION",
                text: "We do not just advise on what to do. We build the ICP, run the outreach, manage the CRM, and report the pipeline — a fully executed growth system, not a slide deck."
              }
            ].map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex flex-col md:flex-row gap-6 md:gap-16 items-start border-b border-border pb-12 last:border-b-0 last:pb-0"
              >
                <div className="w-56 shrink-0">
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
      <section className="w-full bg-background border-b border-border">
        <ScrollTimeline />
      </section>

      {/* CTA Section */}
      <section className="w-full py-24 md:py-32 px-6 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="heading-2 mb-6">Ready to build a real pipeline?</h2>
            <p className="body-text text-muted-foreground mx-auto mb-12 max-w-[580px]">
              Tell us about your business. We will be direct about whether and how we can help — no pitch, no generic proposal.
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
