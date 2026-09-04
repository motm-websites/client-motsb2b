import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { useContactModal } from "@/hooks/useContactModal";

const differentiators = [
  "Industrial and engineering domain understanding — not a generic digital agency.",
  "Strategy plus execution combined: research, targeting, outreach, follow-up, qualification and pipeline management in one engagement.",
  "Multi-channel execution across calling, email, LinkedIn, WhatsApp and field visits.",
  "Cross-functional team model: researchers, tele-sales, email marketers, LinkedIn specialists, campaign coordinators, supervisors and management — not a single freelancer.",
  "ABM capability for enterprise and premium-segment clients.",
  "Long-cycle pipeline management designed for 6–18 month industrial sales cycles.",
  "Proven track record across EPC, precision manufacturing, automation, industrial belts, export markets and steel trading.",
  "Founder/owner dependency reduction — builds process-driven acquisition systems.",
  "Transparent reporting: weekly dashboards, KPI accountability and pipeline visibility.",
  "Operates as an embedded extension of the client's sales team, not an external vendor.",
  "Precision over volume philosophy: qualified opportunities, decision-maker access and account fit prioritised over raw lead counts.",
  "International market expansion capability: importer identification, stakeholder mapping and multi-touch engagement across geographies and time zones.",
  "Retainer plus commission model available — aligns MOTSB2B incentives with client revenue outcomes.",
];

const principles = [
  "Customer success first.",
  "Protect trust.",
  "Be transparent.",
  "Never overpromise.",
  "Focus on long-term relationships.",
  "Build systems rather than heroics.",
  "Continuously improve.",
  "Measure performance.",
  "Learn from failures.",
  "Create value before seeking rewards.",
];

export function About() {
  const { openContactModal } = useContactModal();
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="w-full">
      <SEO
        title="About MOTSB2B — Our Approach to B2B Growth"
        description="We are not a vendor or a lead-generation agency. MOTSB2B is an execution partner for Indian industrial businesses that need to build real B2B pipeline — strategy and execution in one engagement."
        canonical="/about"
      />
      {/* Hero */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.span
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-eyebrow mb-6 block"
          >
            ABOUT MOTSB2B
          </motion.span>
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="heading-1 mb-12"
          >
            Built for industrial complexity.
          </motion.h1>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="flex flex-col gap-8 text-lg md:text-xl leading-relaxed text-muted-foreground mb-24"
          >
            <p>
              MOTSB2B is a specialist B2B growth and sales-execution partner — a distinct brand under MOTM Technologies — focused exclusively on Indian engineering, manufacturing, and industrial businesses. We are not a telecalling agency, a digital marketing vendor, or a generic lead generation firm. We build structured, measurable, and repeatable B2B pipeline for companies with complex products, technical applications, and long buying cycles.
            </p>
            <p>
              Most industrial companies grow through relationships, referrals, and the personal networks of founders or senior leaders. That works — until it does not. When markets shift, when key people leave, or when targets require scale beyond what relationships can deliver, ad-hoc selling fails. We exist to replace that dependency with a system: proactive, process-driven, and built to run without founder involvement in every deal.
            </p>
            <p>
              Our operating model covers the full pipeline development cycle — from market research and ICP definition to account targeting, decision-maker outreach, multi-channel follow-up, qualification, appointment setting, and pipeline management. Strategy and execution, together, in one engagement — with a cross-functional team of researchers, tele-sales specialists, email marketers, LinkedIn practitioners, and campaign coordinators.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Principles / Approach */}
      <section className="py-24 px-6 bg-[#f8f8f8] border-y border-border">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">HOW WE THINK</span>
            <h2 className="heading-2">Principles that drive how we work.</h2>
          </motion.div>

          <div className="flex flex-col gap-0">
            {[
              {
                label: "DOMAIN FIRST",
                text: "We operate only in engineering, manufacturing, and industrial B2B. We understand technical products, application-based selling, and the procurement logic of plant managers, purchase committees, and OEM sourcing teams. No generalist playbooks.",
              },
              {
                label: "PROCESS OVER REFERRALS",
                text: "We build systems that survive personnel changes and do not depend on any one relationship. Referrals and networks are an output of a healthy pipeline — not the pipeline itself.",
              },
              {
                label: "PRECISION OVER VOLUME",
                text: "Account fit, stakeholder relevance, and qualification discipline matter more than raw outreach numbers. Long industrial buying cycles demand months of consistent, multi-stakeholder engagement — not a spray of cold messages.",
              },
              {
                label: "EXECUTION, NOT ADVICE",
                text: "We do not hand over a report and leave. We build the target account list, run the outreach, manage the CRM, track the pipeline, and report outcomes — a fully executed growth function, operating as an extension of your team.",
              },
            ].map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex flex-col md:flex-row gap-6 md:gap-16 items-start border-b border-border py-12 first:pt-0 last:border-b-0"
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

      {/* Operating Principles */}
      <section className="py-24 md:py-32 px-6 bg-background">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">HOW WE OPERATE</span>
            <h2 className="heading-2">Our internal principles.</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {principles.map((principle, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: (idx % 2) * 0.06 }}
                className="flex gap-4 items-start py-5 border-b border-border last:border-b-0 md:odd:pr-12 md:even:pl-12 md:even:border-l md:even:border-border"
              >
                <span className="font-mono text-primary text-xs shrink-0 mt-1 tabular-nums font-medium">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-foreground font-medium text-sm leading-relaxed">{principle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-24 px-6 bg-[#f8f8f8] border-y border-border">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">WHY MOTSB2B</span>
            <h2 className="heading-2">What makes us different.</h2>
          </motion.div>

          <div className="flex flex-col gap-0">
            {differentiators.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="flex gap-4 items-start py-5 border-b border-border last:border-b-0"
              >
                <span className="font-mono text-primary text-xs shrink-0 mt-1 tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-foreground text-sm leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What we are not */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-eyebrow mb-4 block">THE DISTINCTION</span>
            <h2 className="heading-2 mb-10">What we are not.</h2>
            <div className="flex flex-col gap-0">
              {[
                "Not a telecalling agency running high-volume cold calls.",
                "Not a digital marketing agency running ads and content.",
                "Not a generic lead generation vendor selling contact lists.",
                "Not a consulting firm delivering strategy decks without execution.",
                "Not a staffing agency placing salespeople and stepping away.",
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start py-5 border-b border-border last:border-b-0">
                  <span className="text-primary mt-1 shrink-0 font-mono text-sm">—</span>
                  <p className="text-foreground font-medium">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 bg-[#f8f8f8] border-t border-border">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-eyebrow mb-4 block">THE TEAM</span>
            <h2 className="heading-2 mb-8">Practitioners, not consultants.</h2>
            <p className="body-text text-muted-foreground text-lg md:text-xl mb-12">
              Our team brings direct experience from industrial sales leadership, channel management, business development, and B2B growth roles — not from consulting firms or marketing agencies. With 100+ team members across research, tele-sales, email marketing, LinkedIn outreach, campaign coordination, and management, we operate as a fully integrated growth function — not a one-person freelance operation.
            </p>
            <button type="button" onClick={() => openContactModal()} className="btn-primary">
              Get Your B2B Growth Plan
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
