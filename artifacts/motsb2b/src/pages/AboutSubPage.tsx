import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticWrapper } from "@/components/MagneticWrapper";

const TEAM_ROLES = [
  { role: "Market Research", count: "20+", desc: "Account universe building, ICP validation, importer identification, decision-maker research, and market intelligence." },
  { role: "Outreach & Tele-Sales", count: "40+", desc: "Disciplined calling and follow-up execution — 7+ touchpoints per prospect, managed across the full sales cycle." },
  { role: "Email & LinkedIn Specialists", count: "15+", desc: "Personalised, domain-credible messaging at scale — coordinated with calling and CRM for unified multi-channel engagement." },
  { role: "ABM Specialists", count: "10+", desc: "Named-account strategy, decision-unit mapping, and enterprise-level outreach for premium and high-value segments." },
  { role: "Coordinators & Supervisors", count: "15+", desc: "Campaign coordination, reporting systems, KPI tracking, and management oversight behind every engagement." },
];

const OPEN_ROLES = [
  { title: "B2B Research Analyst", type: "Full-Time", location: "Pune, Wagholi" },
  { title: "Outreach & Tele-Sales Executive", type: "Full-Time", location: "Pune, Wagholi" },
  { title: "LinkedIn & Email Outreach Specialist", type: "Full-Time", location: "Pune, Wagholi" },
  { title: "ABM Campaign Coordinator", type: "Full-Time", location: "Pune, Wagholi" },
  { title: "Sales Operations & Reporting Analyst", type: "Full-Time", location: "Pune, Wagholi" },
];

export function AboutSubPage() {
  const { section } = useParams<{ section: string }>();

  if (section === "careers") {
    return (
      <>
        <SEO
          title="Careers — MOTSB2B"
          description="Join the MOTSB2B team. We are a fast-growing B2B sales execution team based in Pune, India."
          canonical="/about/careers"
        />

        <section className="relative pt-32 pb-20 px-6 border-b border-border" style={{ background: "#0e0e0e" }}>
          <div className="relative max-w-[1280px] mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <span className="text-eyebrow-white mb-4 block">CAREERS</span>
              <MaskedHeading
                className="font-sans font-bold text-white text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] mb-5"
                style={{ letterSpacing: "-0.025em" }}
              >
                Grow with us.
              </MaskedHeading>
              <p className="text-white/55 text-lg max-w-[48ch]">
                MOTSB2B is a fast-growing B2B sales execution team based in Wagholi, Pune. We are always looking for disciplined, execution-focused people.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-[1280px] mx-auto">
            <span className="text-eyebrow mb-4 block">OPEN ROLES</span>
            <MaskedHeading className="heading-2 mb-10">Current openings.</MaskedHeading>
            <div className="flex flex-col divide-y divide-border rounded-2xl border border-border overflow-hidden">
              {OPEN_ROLES.map((role, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-white hover:bg-[rgba(205,62,45,0.025)] transition-colors"
                >
                  <div>
                    <div className="font-semibold text-foreground text-lg">{role.title}</div>
                    <div className="text-sm text-[#6b6b6b] mt-1">{role.location} · {role.type}</div>
                  </div>
                  <Link
                    href="/contact"
                    className="shrink-0 text-primary text-sm font-semibold link-underline"
                  >
                    Apply now →
                  </Link>
                </motion.div>
              ))}
            </div>
            <p className="mt-8 text-sm text-[#9a9a9a] text-center">
              Don't see a role that fits? <Link href="/contact" className="text-primary hover:underline">Send us your CV →</Link>
            </p>
          </div>
        </section>
      </>
    );
  }

  // Default: our-team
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
              <Link href="/contact" className="btn-primary">Work with this team →</Link>
            </MagneticWrapper>
          </motion.div>
        </div>
      </section>
    </>
  );
}
