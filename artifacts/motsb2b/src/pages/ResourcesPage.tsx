import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SEO } from "@/components/SEO";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticWrapper } from "@/components/MagneticWrapper";

// ─── Model comparison data ────────────────────────────────────────────────────

const COMPARISON = [
  { attribute: "Cost model",     motsb2b: "Engagement fee, outcome-aligned",   agency: "Retainer or project fee",       inhouse: "Fixed salary + overhead" },
  { attribute: "Ramp-up time",   motsb2b: "2–4 weeks to first outreach",       agency: "6–12 weeks typical",            inhouse: "3–6 months to hire + train" },
  { attribute: "ICP discipline", motsb2b: "Research-first, ICP-validated",     agency: "Template approach, variable",   inhouse: "Dependent on individual skill" },
  { attribute: "Follow-up",      motsb2b: "7+ touch system, managed",          agency: "Typically 2–3 touches",         inhouse: "Person-dependent, inconsistent" },
  { attribute: "Reporting",      motsb2b: "Weekly dashboards, full visibility", agency: "Monthly report, activity focus", inhouse: "Variable, often minimal" },
  { attribute: "Scalability",    motsb2b: "Scale up/down without headcount",   agency: "Scope change required",         inhouse: "Hire or restructure needed" },
  { attribute: "Industrial expertise", motsb2b: "Sector-native, India-focused", agency: "Generic, often B2C-biased",   inhouse: "Role-specific only" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export function ResourcesPage() {
  const { slug } = useParams<{ slug: string }>();

  // Route to correct page
  if (slug === "case-studies") {
    return (
      <>
        <SEO title="Case Studies — MOTSB2B" description="Real outcomes from real MOTSB2B engagements across Indian industrial B2B sectors." canonical="/resources/case-studies" />
        <div className="pt-32">
          <section className="py-16 px-6 border-b border-border">
            <div className="max-w-[1280px] mx-auto">
              <span className="text-eyebrow mb-4 block">RESOURCES</span>
              <MaskedHeading className="heading-2 mb-4">Case Studies</MaskedHeading>
              <p className="text-[#3a3a3a] text-base max-w-[52ch]">Real outcomes from real MOTSB2B engagements.</p>
            </div>
          </section>
          <section className="py-8 px-6">
            <div className="max-w-[1280px] mx-auto">
              <div className="text-center py-20 text-[#9a9a9a]">
                Full case study library coming soon — <Link href="/work" className="text-primary hover:underline">view current case studies →</Link>
              </div>
            </div>
          </section>
        </div>
      </>
    );
  }

  if (slug === "insights") {
    // Redirect to insights
    window.location.href = "/insights";
    return null;
  }

  // Default: model-comparison
  return (
    <>
      <SEO
        title="Model Comparison — MOTSB2B vs Alternatives"
        description="How MOTSB2B compares to traditional marketing agencies and in-house sales teams for B2B lead generation."
        canonical="/resources/model-comparison"
      />

      <section className="pt-32 pb-16 px-6 border-b border-border" style={{ background: "#0e0e0e" }}>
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
            <span className="text-eyebrow-white mb-4 block">RESOURCES</span>
            <MaskedHeading
              className="font-sans font-bold text-white text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] mb-5"
              style={{ letterSpacing: "-0.025em" }}
            >
              MOTSB2B vs. the alternatives.
            </MaskedHeading>
            <p className="text-white/55 text-lg max-w-[50ch]">
              How a specialist B2B sales execution partner compares to a marketing agency or an in-house sales hire.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-x-auto rounded-2xl border border-border"
          >
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "#0e0e0e" }}>
                  <th className="text-left p-5 text-white/50 font-medium text-xs uppercase tracking-wider w-[30%]">Attribute</th>
                  <th className="text-left p-5 w-[23%]">
                    <span
                      className="text-base font-bold"
                      style={{
                        backgroundImage: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      MOTSB2B
                    </span>
                  </th>
                  <th className="text-left p-5 text-white/55 font-semibold text-sm w-[23%]">Marketing Agency</th>
                  <th className="text-left p-5 text-white/55 font-semibold text-sm">In-House Sales</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#fafafa]"}>
                    <td className="p-5 text-[#1a1a1a] font-semibold">{row.attribute}</td>
                    <td className="p-5 text-[#cd3e2d] font-medium">{row.motsb2b}</td>
                    <td className="p-5 text-[#5a5a5a]">{row.agency}</td>
                    <td className="p-5 text-[#5a5a5a]">{row.inhouse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 text-center"
          >
            <p className="text-[#3a3a3a] text-base mb-6">Ready to see what a specialist engagement looks like for your business?</p>
            <MagneticWrapper>
              <Link href="/contact" className="btn-primary">Start a conversation →</Link>
            </MagneticWrapper>
          </motion.div>
        </div>
      </section>
    </>
  );
}
