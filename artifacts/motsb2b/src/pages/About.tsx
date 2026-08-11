import { motion } from "framer-motion";

export function About() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="w-full">
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-3xl mx-auto">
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
              MOTSB2B was built on a simple observation: most Indian engineering and manufacturing companies grow through relationships, not systems. That works until it does not — when markets shift, when key people leave, or when targets require scale beyond what referrals can deliver.
            </p>
            <p>
              We exist to install the systems that replace dependency with predictability. Our work sits at the intersection of deep industrial domain knowledge and disciplined B2B sales execution — not generic consulting, not theory. We build pipelines that produce revenue.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6 bg-card border-y border-border">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col gap-16">
            {[
              {
                label: "DOMAIN FIRST",
                text: "We operate only in engineering, manufacturing, and industrial sectors. No generalist playbooks."
              },
              {
                label: "PROCESS OVER RELATIONSHIPS",
                text: "We build systems that survive personnel changes. Relationships are an output, not the input."
              },
              {
                label: "REVENUE ACCOUNTABILITY",
                text: "We measure success in pipeline value and won revenue, not activity metrics."
              }
            ].map((pillar, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col md:flex-row gap-6 md:gap-12 items-start"
              >
                <div className="w-48 shrink-0">
                  <span className="text-eyebrow text-primary">{pillar.label}</span>
                </div>
                <p className="body-text text-foreground font-medium md:text-xl">
                  {pillar.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-eyebrow mb-4 block">THE TEAM</span>
            <h2 className="heading-2 mb-8">Senior practitioners, not consultants.</h2>
            <p className="body-text text-muted-foreground text-lg md:text-xl">
              Our team brings direct experience from industrial sales leadership, channel management, and B2B growth roles — not from consulting firms. We have sat on the other side of the table.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
