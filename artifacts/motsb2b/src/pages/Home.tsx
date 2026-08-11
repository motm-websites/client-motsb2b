import { motion } from "framer-motion";
import { Link } from "wouter";
import { DiagnosisEngine } from "@/components/DiagnosisEngine";
import { ScrollTimeline } from "@/components/ScrollTimeline";

export function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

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
              B2B GROWTH EXECUTION
            </motion.span>
            
            <motion.h1 variants={fadeInUp} className="heading-1 mb-8 max-w-[800px]">
              Revenue systems for industrial India.
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="body-text text-muted-foreground mb-12 max-w-[700px]">
              MOTSB2B builds end-to-end B2B pipelines for engineering and manufacturing companies — systematic market entry, account acquisition, and revenue predictability.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link href="/contact" className="btn-primary">
                Book a Growth Audit
              </Link>
              <Link href="/work" className="btn-secondary">
                See our work →
              </Link>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm md:text-base text-muted-foreground">
              <span><span className="font-mono text-foreground font-medium">180Cr+</span> Revenue pipeline built</span>
              <span className="hidden sm:inline">·</span>
              <span><span className="font-mono text-foreground font-medium">40+</span> Industrial clients</span>
              <span className="hidden sm:inline">·</span>
              <span><span className="font-mono text-foreground font-medium">7</span> Industry verticals</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Diagnosis Engine */}
      <section className="w-full bg-background border-y border-border">
        <DiagnosisEngine />
      </section>

      {/* Social Proof Band */}
      <section className="w-full py-12 px-6 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
          <span className="text-eyebrow">SECTORS WE OPERATE IN</span>
          <div className="flex flex-wrap justify-center gap-4">
            {["PRECISION MANUFACTURING", "PROCESS INDUSTRIES", "INDUSTRIAL AUTOMATION", "EPC & CONTRACTING", "CAPITAL EQUIPMENT"].map((sector) => (
              <span key={sector} className="px-4 py-2 rounded-full border border-border bg-background text-xs font-mono text-muted-foreground">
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
            <h2 className="heading-2">Revenue growth, systematically executed.</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Market Entry & Pipeline Development",
                desc: "Structured go-to-market for new geographies and account segments.",
                href: "/services"
              },
              {
                title: "Account Acquisition Systems",
                desc: "End-to-end pursuit management from ICP definition to signed order.",
                href: "/services"
              },
              {
                title: "Revenue Retention & Growth",
                desc: "Account expansion programs and renewal systems for industrial clients.",
                href: "/services"
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card-base p-8 flex flex-col h-full group"
              >
                <div className="flex-1">
                  <h3 className="text-xl font-medium mb-4">{service.title}</h3>
                  <p className="body-text text-muted-foreground mb-8 text-sm md:text-base">
                    {service.desc}
                  </p>
                </div>
                <Link href={service.href} className="text-primary font-medium text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn more <span aria-hidden="true">→</span>
                </Link>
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
      <section className="w-full py-24 md:py-32 px-6 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="heading-2 mb-6">Ready to build a real pipeline?</h2>
            <p className="body-text text-muted-foreground mx-auto mb-12 max-w-[600px]">
              Book a 45-minute growth audit — no pitch, just a structured assessment of your B2B situation.
            </p>
            <Link href="/contact" className="btn-primary">
              Book a Growth Audit
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
