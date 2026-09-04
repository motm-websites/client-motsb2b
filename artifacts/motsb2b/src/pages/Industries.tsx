import { motion } from "framer-motion";
import { ImagePanel } from "@/components/ImagePanel";
import { images } from "@/data/images";
import { SEO } from "@/components/SEO";
import { useContactModal } from "@/hooks/useContactModal";

const industries = [
  {
    imageId: "industry-epc",
    title: "EPC & Environmental Services",
    desc: "Engineering, procurement, and construction companies — including ETP and STP turnkey project providers — selling to industrial estates, process industries, and municipal bodies with complex, long-cycle procurement processes.",
  },
  {
    imageId: "industry-precision-mfg",
    title: "Precision Component Manufacturing & OEM Supply",
    desc: "CNC machined components, forged and cast parts, and precision sub-assemblies supplied to OEMs, Tier-1 manufacturers, and export markets. Businesses competing on quality, tolerance, and technical specification.",
  },
  {
    imageId: "industry-automation",
    title: "Industrial Automation",
    desc: "Systems integrators, PLC/SCADA vendors, automation solution providers, and enterprise-segment capital equipment companies where C-suite and engineering leadership are the primary buying decision-makers.",
  },
  {
    imageId: "industry-belts",
    title: "Industrial Belt Manufacturing & Export",
    desc: "Manufacturers and exporters of industrial belts, conveyor systems, and transmission products — including companies seeking to identify qualified importers, distributors, and OEM buyers in international markets.",
  },
  {
    imageId: "industry-steel",
    title: "Steel & Alloy Trading",
    desc: "B2B steel and alloy traders supplying fabricators, manufacturers, and engineering workshops. Businesses where customer acquisition discipline and repeat-order systems determine revenue predictability.",
  },
  {
    imageId: "industry-engineering-products",
    title: "Engineering Product Manufacturing",
    desc: "Manufacturers of engineered industrial products — valves, pumps, fittings, fasteners, heat exchangers, and related components — selling to process industries, OEMs, and project contractors.",
  },
  {
    imageId: "industry-machinery",
    title: "Machinery & Capital Equipment",
    desc: "Manufacturers and dealers of industrial machinery, production systems, material handling equipment, and test and measurement instruments — where long sales cycles and multi-stakeholder procurement are the norm.",
  },
  {
    imageId: "industry-b2b-tech",
    title: "B2B Technology",
    desc: "Industrial software, IoT, ERP, and SaaS platforms selling to manufacturing and engineering enterprises in India. Companies where technical credibility must be established before commercial discussions begin.",
  },
  {
    imageId: "industry-professional-services",
    title: "B2B Professional Services",
    desc: "Testing, certification, calibration, inspection, consulting, and other industrial professional services companies where client acquisition is relationship-dependent and systematic business development is typically absent.",
  },
];

export function Industries() {
  const { openContactModal } = useContactModal();
  return (
    <div className="w-full">
      <SEO
        title="Industries We Serve — Engineering, Manufacturing & Industrial B2B"
        description="MOTSB2B works with EPC, precision manufacturing, industrial automation, steel trading, machinery, and allied B2B sectors across India. Deep domain understanding, not generic sales."
        canonical="/industries"
      />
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
            className="body-text text-muted-foreground max-w-[620px]"
          >
            We operate exclusively in industrial and B2B sectors — no retail, no consumer, no D2C. Domain depth enables better targeting, more relevant outreach, and faster qualification across every engagement.
          </motion.p>
        </div>
      </section>

      {/* Industries — Alternating Editorial */}
      <section className="px-6 pb-8">
        <div className="max-w-7xl mx-auto divide-y divide-border">
          {industries.map((ind, idx) => (
            <div key={idx} className="py-16 md:py-24">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 lg:gap-24 items-center">

                {/* Image side */}
                <motion.div
                  className={idx % 2 === 1 ? "md:order-2" : ""}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="rounded-2xl shadow-[0_14px_48px_rgba(0,0,0,0.14),0_3px_12px_rgba(0,0,0,0.07)]">
                    <ImagePanel
                      entry={images[ind.imageId]}
                      aspectClass="aspect-[4/3]"
                      className="rounded-2xl"
                    />
                  </div>
                </motion.div>

                {/* Content side */}
                <motion.div
                  className={idx % 2 === 1 ? "md:order-1" : ""}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                >
                  <div className="mb-1 leading-none select-none">
                    <span
                      className="font-mono font-black leading-none"
                      style={{
                        fontSize: "clamp(4rem, 7vw, 6.5rem)",
                        backgroundImage: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        opacity: 0.82,
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2
                    className="font-bold font-sans text-foreground mb-5 leading-tight tracking-tight"
                    style={{ fontSize: "clamp(1.75rem, 2.8vw, 2.25rem)" }}
                  >
                    {ind.title}
                  </h2>
                  <p className="text-muted-foreground text-[0.9375rem] leading-relaxed max-w-[52ch]">
                    {ind.desc}
                  </p>
                </motion.div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Closing statement */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-white p-10 md:p-16 rounded-[24px] text-center"
            style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }}
          >
            <p className="text-xl md:text-3xl font-sans font-medium leading-tight max-w-4xl mx-auto">
              If your buyer is a plant manager, purchase committee, procurement head, or OEM sourcing team — we understand their decision process, their evaluation criteria, and what it takes to earn a place on their vendor list.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Profiles */}
      <section className="py-24 px-6 bg-[#f8f8f8] border-t border-border">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow mb-4 block">WHO WE WORK WITH</span>
            <h2 className="heading-2">Company profiles we typically engage.</h2>
          </motion.div>

          <div className="flex flex-col gap-0">
            {[
              "Industrial and engineering product manufacturers seeking to enter new markets or OEM accounts.",
              "Companies with strong delivery capabilities but inconsistent, relationship-dependent sales.",
              "Founder- or owner-driven businesses wanting to systematise and scale their sales function.",
              "Organisations facing conversion and follow-up challenges in long industrial buying cycles.",
              "MSMEs in competitive industrial markets needing market visibility and business development.",
              "Exporters seeking international importer and OEM identification through structured outreach.",
              "Indian subsidiaries of global companies requiring ABM and enterprise-level outreach programs.",
              "Companies lacking a clear industrial sales strategy or a structured go-to-market process.",
            ].map((profile, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="flex gap-4 items-start py-5 border-b border-border last:border-b-0"
              >
                <span className="text-primary shrink-0 font-mono text-sm mt-0.5">—</span>
                <p className="text-foreground text-sm leading-relaxed">{profile}</p>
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
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="heading-2 mb-6">Does your business fit?</h2>
            <p className="body-text text-muted-foreground mb-10 max-w-[480px] mx-auto">
              Tell us about your company, your market, and where your pipeline is underperforming. We will be direct about whether we can help.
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
