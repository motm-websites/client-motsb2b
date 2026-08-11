import { motion } from "framer-motion";
import { Link } from "wouter";

export function Industries() {
  const industries = [
    {
      title: "Precision & Component Manufacturing",
      desc: "CNC, forging, casting, and precision parts suppliers selling to OEMs and tier-1 manufacturers."
    },
    {
      title: "Process Industries",
      desc: "Chemicals, speciality materials, polymers, and process intermediates with complex B2B supply chains."
    },
    {
      title: "Industrial Automation & Controls",
      desc: "Systems integrators, PLC/SCADA vendors, and automation solution providers."
    },
    {
      title: "EPC & Project Contracting",
      desc: "Engineering, procurement, and construction firms pursuing large capital projects."
    },
    {
      title: "Capital Equipment & Machinery",
      desc: "Manufacturers and dealers of industrial machinery, test equipment, and production systems."
    },
    {
      title: "Industrial Services & MRO",
      desc: "Maintenance, repair, calibration, and specialised industrial services companies."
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
            className="body-text text-muted-foreground mx-auto"
          >
            We operate exclusively in industrial B2B — no retail, no consumer, no SaaS. Depth beats breadth.
          </motion.p>
        </div>
      </section>

      <section className="pb-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-24">
            {industries.map((ind, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card-base p-8 md:p-10 flex flex-col"
              >
                <div className="w-10 h-10 rounded bg-[rgba(212,98,42,0.12)] border border-primary/20 flex items-center justify-center mb-6">
                  <span className="font-mono text-primary text-sm font-bold">0{idx + 1}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-medium mb-4">{ind.title}</h3>
                <p className="body-text text-muted-foreground">
                  {ind.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="bg-primary text-primary-foreground p-10 md:p-16 rounded-[24px] text-center"
          >
            <p className="text-xl md:text-3xl font-sans font-medium leading-tight max-w-4xl mx-auto">
              If your buyer is a plant manager, purchase committee, or procurement head — we know how they think, what they measure, and what it takes to win their trust.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
