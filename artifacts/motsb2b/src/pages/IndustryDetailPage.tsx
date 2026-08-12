import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SEO } from "@/components/SEO";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticWrapper } from "@/components/MagneticWrapper";

// ─── Industry data ────────────────────────────────────────────────────────────

const INDUSTRIES: Record<string, {
  title: string; overview: string; challenges: string[]; services: string[];
}> = {
  "manufacturing-industrial-machinery": {
    title: "Manufacturing & Industrial Machinery",
    overview: "We build qualified B2B pipelines for manufacturers of industrial machinery and capital equipment — reaching plant managers, procurement heads, and engineering decision-makers across Indian manufacturing.",
    challenges: ["Long sales cycles with multiple decision-makers", "Technical product requiring credibility-first outreach", "Geographic spread across industrial clusters"],
    services: ["B2B Lead Generation", "B2B Appointment Setting", "Market Research & Account Mapping"],
  },
  "precision-manufacturing-engineering": {
    title: "Precision Manufacturing & Engineering",
    overview: "Precision manufacturers need to reach OEM buyers, Tier-1 suppliers, and MNC procurement teams. We identify and engage the right contacts — not just purchasing, but engineering and quality leads who influence sourcing decisions.",
    challenges: ["Accessing MNC procurement in closed vendor ecosystems", "Quality and engineering credibility before procurement contact", "Identifying the right plant-level contacts at scale"],
    services: ["B2B Lead Generation", "Account-Based Marketing", "Market Research & Account Mapping"],
  },
  "pumps-valves-compressors": {
    title: "Pumps, Valves & Compressors",
    overview: "PVC manufacturers need to reach plant engineers, maintenance managers, and procurement in process industries — EPC, chemical, pharma, power, and water. We map those accounts and build qualified pipeline.",
    challenges: ["Multiple buyer personas within one plant", "Specification influence at engineering level", "Sector-wide competition on price and brand recognition"],
    services: ["B2B Lead Generation", "B2B Appointment Setting", "Sales Outsourcing"],
  },
  "energy-renewables": {
    title: "Energy & Renewables",
    overview: "For suppliers to the energy and renewables sector — solar EPC, wind, power distribution, and energy management — we identify and engage developers, project managers, and procurement teams at scale.",
    challenges: ["Rapidly changing project landscape", "Multiple stakeholders per project decision", "Short project windows requiring timely pipeline"],
    services: ["B2B Lead Generation", "Market Research & Account Mapping", "Account-Based Marketing"],
  },
  "electronics-electricals": {
    title: "Electronics & Electricals",
    overview: "We help B2B electronics and electrical equipment suppliers build pipeline with OEM buyers, panel builders, system integrators, and industrial end-users across India.",
    challenges: ["Fragmented buyer landscape", "Product specification influence at design stage", "Price sensitivity balanced with quality requirement"],
    services: ["B2B Lead Generation", "B2B Appointment Setting", "Digital Visibility & Authority Support"],
  },
  "industrial-professional-services": {
    title: "Industrial & Professional Services",
    overview: "Industrial consulting, testing, inspection, certification, and professional services firms need to reach the right decision-makers in engineering and procurement. We build that pipeline systematically.",
    challenges: ["Relationship-dependent industry requiring trust-building", "Multiple sectors requiring targeted positioning", "Long evaluation cycles before first engagement"],
    services: ["B2B Lead Generation", "Account-Based Marketing", "Digital Visibility & Authority Support"],
  },
  "b2b-technology-saas": {
    title: "B2B Technology & SaaS",
    overview: "For B2B technology and SaaS companies targeting industrial, manufacturing, and engineering buyers — we build qualified pipeline through structured outreach to operational and IT decision-makers.",
    challenges: ["Technical product requiring education before interest", "Multiple stakeholder types: IT, operations, finance", "Long enterprise sales cycles"],
    services: ["B2B Lead Generation", "Account-Based Marketing", "B2B Appointment Setting"],
  },
  "packaging-equipment": {
    title: "Packaging Equipment",
    overview: "Packaging equipment manufacturers need to reach production heads, plant managers, and procurement in FMCG, pharma, food, and industrial sectors. We identify and engage those buyers at scale.",
    challenges: ["Sector diversity requiring targeted messaging per vertical", "Competition from established local and international brands", "Capital investment decisions with long approval cycles"],
    services: ["B2B Lead Generation", "Market Research & Account Mapping", "Sales Outsourcing"],
  },
  "engineering-products": {
    title: "Engineering Products",
    overview: "For manufacturers of engineering products — components, tools, fasteners, abrasives, and accessories — we build qualified B2B pipeline across OEM, MRO, and project-supply segments.",
    challenges: ["Commodity perception requiring value-based outreach", "Wide account universe with varied buyer personas", "MRO vs. project-spec distinction in targeting"],
    services: ["B2B Lead Generation", "B2B Appointment Setting", "Market Research & Account Mapping"],
  },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export function IndustryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const industry = INDUSTRIES[slug ?? ""] ?? INDUSTRIES["manufacturing-industrial-machinery"];

  return (
    <>
      <SEO
        title={`${industry.title} — MOTSB2B`}
        description={industry.overview}
        canonical={`/industries/${slug}`}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 px-6 border-b border-border" style={{ background: "#0e0e0e" }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 55% 65% at 0% 50%, rgba(205,62,45,0.08) 0%, transparent 60%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-eyebrow-white mb-4 block">INDUSTRY</span>
            <MaskedHeading
              className="font-sans font-bold text-white text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.1] mb-5 max-w-3xl"
              style={{ letterSpacing: "-0.025em" }}
            >
              {industry.title}
            </MaskedHeading>
            <p className="text-white/60 text-lg leading-relaxed max-w-[52ch] mb-10">{industry.overview}</p>
            <MagneticWrapper>
              <Link href="/contact" className="btn-primary">Build pipeline in this sector →</Link>
            </MagneticWrapper>
          </motion.div>
        </div>
      </section>

      {/* Challenges + Services */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-eyebrow mb-4 block">SECTOR CHALLENGES</span>
            <MaskedHeading className="heading-2 mb-8">What makes this sector hard to sell into.</MaskedHeading>
            <div className="flex flex-col gap-4">
              {industry.challenges.map((c, i) => (
                <div key={i} className="flex items-start gap-4 p-5 rounded-xl border border-border bg-white card-premium">
                  <span
                    className="w-2 h-2 rounded-full shrink-0 mt-2"
                    style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }}
                  />
                  <p className="text-[#3a3a3a] text-base leading-relaxed">{c}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-eyebrow mb-4 block">RELEVANT SERVICES</span>
            <MaskedHeading className="heading-2 mb-8">How we help.</MaskedHeading>
            <div className="flex flex-col gap-4">
              {industry.services.map((s, i) => (
                <div key={i} className="flex items-center justify-between p-5 rounded-xl border border-border bg-white card-premium group">
                  <span className="text-foreground font-medium">{s}</span>
                  <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/contact" className="btn-primary">Discuss your sector →</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
