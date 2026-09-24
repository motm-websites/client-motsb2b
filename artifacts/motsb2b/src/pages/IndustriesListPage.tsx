import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Wrench, Settings, Gauge, Zap, Cpu, Briefcase, Monitor, Package, Factory,
  Truck, Server, ShieldCheck, Users, HeartPulse, Landmark, RadioTower,
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import { useContactModal } from "@/hooks/useContactModal";

const INDUSTRIES = [
  { label: "Manufacturing & Industrial Machinery",     slug: "manufacturing-industrial-machinery",    icon: Factory },
  { label: "Precision Manufacturing & Engineering",    slug: "precision-manufacturing-engineering",   icon: Settings },
  { label: "Pumps, Valves & Compressors",              slug: "pumps-valves-compressors",              icon: Gauge },
  { label: "Energy & Renewables",                      slug: "energy-renewables",                     icon: Zap },
  { label: "Electronics & Electricals",                slug: "electronics-electricals",               icon: Cpu },
  { label: "Industrial & Professional Services",       slug: "industrial-professional-services",      icon: Briefcase },
  { label: "B2B Technology & SaaS",                    slug: "b2b-technology-saas",                   icon: Monitor },
  { label: "Packaging Equipment",                      slug: "packaging-equipment",                   icon: Package },
  { label: "Engineering Products",                     slug: "engineering-products",                  icon: Wrench },
  { label: "Machinery & Capital Equipment",            slug: "machinery-capital-equipment",           icon: Factory },
  { label: "Logistics, 3PL, Freight & Warehousing",    slug: "logistics-3pl-freight-warehousing",     icon: Truck },
  { label: "IT Services, Software Development & MSP",  slug: "it-services-software-development-msp",  icon: Server },
  { label: "Cybersecurity, Cloud & AI",                slug: "cybersecurity-cloud-ai",                icon: ShieldCheck },
  { label: "HR, Recruitment & Staffing",               slug: "hr-recruitment-staffing",               icon: Users },
  { label: "Healthtech & Medtech",                     slug: "healthtech-medtech",                    icon: HeartPulse },
  { label: "Fintech & B2B Finance",                    slug: "fintech-b2b-finance",                   icon: Landmark },
  { label: "Telecom & Managed Services",               slug: "telecom-managed-services",              icon: RadioTower },
];

export function IndustriesListPage() {
  const { openContactModal } = useContactModal();
  return (
    <>
      <SEO
        title="Industries We Serve — MOTSB2B"
        description="MOTSB2B builds B2B pipeline across manufacturing, engineering, energy, technology, and industrial sectors across India."
        canonical="/industries"
      />

      <section className="pt-32 pb-16 px-6 border-b border-border" style={{ background: "#0e0e0e" }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 55% 65% at 0% 50%, rgba(205,62,45,0.08) 0%, transparent 60%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <span className="text-eyebrow-white mb-4 block">INDUSTRIES WE SERVE</span>
            <MaskedHeading
              className="font-sans font-bold text-white text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] mb-5"
              style={{ letterSpacing: "-0.025em" }}
            >
              Sectors we know deeply.
            </MaskedHeading>
            <p className="text-white/55 text-lg max-w-[50ch]">
              We work exclusively in industrial and B2B sectors across India — so we understand your buyers, your language, and your sales cycle.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="block h-full rounded-2xl border border-border bg-white p-8 card-premium flex flex-col gap-5 group"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: "linear-gradient(135deg, rgba(205,62,45,0.10), rgba(226,108,73,0.06))",
                        border: "1px solid rgba(205,62,45,0.18)",
                      }}
                    >
                      <Icon className="w-5 h-5 text-[#cd3e2d]" />
                    </div>
                    <h3 className="font-sans font-semibold text-foreground text-lg leading-snug group-hover:text-primary transition-colors">
                      {ind.label}
                    </h3>
                    <span className="text-primary text-sm font-semibold link-underline mt-auto">Explore →</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 text-center"
          >
            <p className="text-[#6b6b6b] text-base mb-6">Don't see your sector? We likely have relevant experience.</p>
            <MagneticWrapper>
              <button type="button" onClick={() => openContactModal()} className="btn-primary">Talk to us →</button>
            </MagneticWrapper>
          </motion.div>
        </div>
      </section>
    </>
  );
}
