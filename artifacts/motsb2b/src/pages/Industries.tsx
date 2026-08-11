import { motion } from "framer-motion";
import { Link } from "wouter";

const industries = [
  {
    title: "B2B Manufacturing",
    desc: "Product manufacturers selling to other businesses — components, assemblies, finished goods, and custom-engineered products across industrial supply chains."
  },
  {
    title: "Engineering",
    desc: "Engineering firms, design houses, EPC contractors, and project-based businesses where technical credibility and long sales cycles define the commercial landscape."
  },
  {
    title: "Industrial",
    desc: "Industrial product and services companies operating in sectors where relationships, specification, and procurement processes govern purchasing decisions."
  },
  {
    title: "OEM & Tier-1 Suppliers",
    desc: "Original equipment manufacturers and Tier-1 supply-chain participants who need structured pipelines to enter new OEM relationships or grow within existing ones."
  },
  {
    title: "Automation & Machinery",
    desc: "Automation integrators, machinery manufacturers, systems vendors, and capital equipment companies with technical sales cycles and multi-stakeholder procurement."
  },
  {
    title: "Technology (B2B)",
    desc: "B2B technology businesses — including industrial software, IoT, and SaaS platforms — selling to manufacturing and industrial enterprises in India."
  },
  {
    title: "Professional Services (B2B)",
    desc: "B2B-focused professional services firms — testing, certification, consulting, calibration, inspection — where client acquisition is relationship-dependent and underserved."
  },
  {
    title: "Exporters & International Expansion",
    desc: "Indian manufacturers and exporters seeking to identify and engage importers, distributors, and OEM buyers in international markets through structured outreach."
  }
];

export function Industries() {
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
            INDUSTRIES WE SERVE
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="heading-1 mb-8"
          >
            Deep in the sectors that matter.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="body-text text-muted-foreground max-w-[600px]"
          >
            We operate exclusively in industrial and B2B sectors — no retail, no consumer, no D2C. Domain depth enables better targeting, more relevant outreach, and faster qualification.
          </motion.p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-24">
            {industries.map((ind, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
                className="card-base p-8 md:p-10 flex flex-col"
              >
                <div className="w-10 h-10 rounded bg-[rgba(212,98,42,0.12)] border border-primary/20 flex items-center justify-center mb-6 shrink-0">
                  <span className="font-mono text-primary text-xs font-bold">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-medium mb-4">{ind.title}</h3>
                <p className="body-text text-muted-foreground text-sm leading-relaxed">
                  {ind.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Closing statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="bg-primary text-primary-foreground p-10 md:p-16 rounded-[24px] text-center"
          >
            <p className="text-xl md:text-3xl font-sans font-medium leading-tight max-w-4xl mx-auto">
              If your buyer is a plant manager, purchase committee, procurement head, or OEM sourcing team — we understand their decision process, their evaluation criteria, and what it takes to earn a place on their vendor list.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Profiles */}
      <section className="py-24 px-6 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow mb-4 block">WHO WE WORK WITH</span>
            <h2 className="heading-2">Company profiles we typically engage.</h2>
          </motion.div>

          <div className="flex flex-col gap-0">
            {[
              "Industrial and engineering product manufacturers seeking to enter new markets or accounts.",
              "Companies with strong delivery capabilities but inconsistent, relationship-dependent sales.",
              "Founder- or owner-driven businesses wanting to systematise and scale their sales function.",
              "Organisations facing conversion and follow-up challenges in long industrial buying cycles.",
              "MSMEs in competitive industrial markets needing market visibility and business development.",
              "Exporters seeking international importer and OEM identification and outreach.",
              "Indian subsidiaries of global companies requiring ABM and enterprise-level outreach programs.",
              "Companies lacking a clear industrial sales strategy or a structured go-to-market process."
            ].map((profile, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex gap-4 items-start py-5 border-b border-border last:border-b-0"
              >
                <span className="text-primary shrink-0 font-mono text-sm mt-0.5">—</span>
                <p className="text-foreground">{profile}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="heading-2 mb-6">Does your business fit?</h2>
            <p className="body-text text-muted-foreground mb-10 max-w-[480px] mx-auto">
              Tell us about your company, your market, and where your pipeline is underperforming. We will be direct about whether we can help.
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
