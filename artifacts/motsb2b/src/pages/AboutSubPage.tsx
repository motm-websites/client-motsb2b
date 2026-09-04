import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import { useContactModal } from "@/hooks/useContactModal";

const TEAM_ROLES = [
  { role: "Market Research", count: "20+", desc: "Account universe building, ICP validation, importer identification, decision-maker research, and market intelligence." },
  { role: "Outreach & Tele-Sales", count: "40+", desc: "Disciplined calling and follow-up execution — 7+ touchpoints per prospect, managed across the full sales cycle." },
  { role: "Email & LinkedIn Specialists", count: "15+", desc: "Personalised, domain-credible messaging at scale — coordinated with calling and CRM for unified multi-channel engagement." },
  { role: "ABM Specialists", count: "10+", desc: "Named-account strategy, decision-unit mapping, and enterprise-level outreach for premium and high-value segments." },
  { role: "Coordinators & Supervisors", count: "15+", desc: "Campaign coordination, reporting systems, KPI tracking, and management oversight behind every engagement." },
];

export function AboutSubPage() {
  const { openContactModal } = useContactModal();
  return (
    <>
      <SEO
        title="Our Team — MOTSB2B"
        description="100+ specialists in B2B lead generation, appointment setting, ABM, and sales outsourcing for Indian industrial businesses."
        canonical="/about/our-team"
      />

      <section className="relative pt-32 pb-20 px-6 border-b border-border" style={{ background: "#0e0e0e" }}>
        <div className="relative max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <span className="text-eyebrow-white mb-4 block">THE TEAM</span>
            <MaskedHeading
              className="font-sans font-bold text-white text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] mb-5"
              style={{ letterSpacing: "-0.025em" }}
            >
              A team that works like your growth engine.
            </MaskedHeading>
            <p className="text-white/55 text-lg max-w-[52ch]">
              100+ team members embedded as a cross-functional growth function — researchers, tele-sales, email marketers, LinkedIn specialists, and supervisors.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TEAM_ROLES.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-border bg-white p-8 card-premium flex flex-col gap-4"
              >
                <div
                  className="text-[clamp(2rem,3vw,2.5rem)] font-bold tabular-nums leading-none"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {t.count}
                </div>
                <h3 className="font-sans font-semibold text-foreground text-lg">{t.role}</h3>
                <p className="text-[#3a3a3a] text-sm leading-relaxed">{t.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 text-center"
          >
            <MagneticWrapper>
              <button type="button" onClick={() => openContactModal()} className="btn-primary">Work with this team →</button>
            </MagneticWrapper>
          </motion.div>
        </div>
      </section>
    </>
  );
}
