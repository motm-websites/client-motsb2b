import { motion } from "framer-motion";
import { Link } from "wouter";

export function Services() {
  const services = [
    {
      title: "Market Entry & Pipeline Development",
      subhead: "Enter new markets with a structured playbook, not a hope.",
      body: "For companies launching into new geographies, account segments, or product lines. We build the ICP, account universe, and outreach infrastructure before any sales motion begins.",
      deliverables: [
        "ICP definition",
        "Target account list 300-500 accounts",
        "Market entry sequencing plan",
        "Outreach infrastructure setup",
        "90-day pipeline build cadence"
      ]
    },
    {
      title: "Account Acquisition Systems",
      subhead: "A repeatable system for winning new enterprise accounts.",
      body: "End-to-end B2B pursuit management from first touchpoint to signed purchase order. Covers qualification, proposal strategy, stakeholder mapping, and negotiation support.",
      deliverables: [
        "Account prioritisation framework",
        "Multi-stakeholder mapping",
        "Proposal and pricing strategy",
        "Win/loss debrief system",
        "CRM pipeline discipline"
      ]
    },
    {
      title: "Revenue Retention & Growth",
      subhead: "Make existing accounts your highest-margin growth lever.",
      body: "Most industrial companies under-harvest their installed base. We build account expansion programs that systematically grow wallet share and contract renewal rates.",
      deliverables: [
        "Account health scoring",
        "Expansion opportunity mapping",
        "Renewal cadence system",
        "Escalation and risk protocols",
        "QBR framework"
      ]
    },
    {
      title: "Sales Organisation Design",
      subhead: "Build the team and structure that scales beyond you.",
      body: "For companies ready to hire or restructure their sales function. We define roles, compensation structures, performance metrics, and the management cadence to run a high-performing B2B team.",
      deliverables: [
        "Role design and JD templates",
        "Compensation model",
        "Ramp and onboarding plan",
        "Performance dashboard",
        "Sales manager playbook"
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
            OUR SERVICES
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="heading-1"
          >
            How we build your pipeline.
          </motion.h1>
        </div>
      </section>

      <section className="pb-32 px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-24 md:gap-32">
          {services.map((service, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-24 items-center`}
              >
                <div className="w-full md:w-1/2">
                  <div className="aspect-square bg-card border border-border rounded-[24px] flex items-center justify-center p-12">
                    <span className="font-mono text-8xl text-border font-bold opacity-30">
                      0{idx + 1}
                    </span>
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 flex flex-col items-start">
                  <h2 className="heading-2 mb-4">{service.title}</h2>
                  <h3 className="text-xl md:text-2xl text-primary mb-6 font-medium leading-tight">
                    {service.subhead}
                  </h3>
                  <p className="body-text text-muted-foreground mb-10">
                    {service.body}
                  </p>
                  
                  <div className="w-full">
                    <span className="text-eyebrow mb-4 block">Deliverables</span>
                    <ul className="flex flex-col gap-3">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex gap-4 items-start">
                          <span className="text-primary mt-1 flex-shrink-0">•</span>
                          <span className="font-mono text-sm text-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
      
      <section className="py-24 px-6 bg-card border-t border-border">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <h2 className="heading-2 mb-8">Discuss your pipeline constraints.</h2>
          <Link href="/contact" className="btn-primary">
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
