import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import { SEO } from "@/components/SEO";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticWrapper } from "@/components/MagneticWrapper";

// ─── Service data ─────────────────────────────────────────────────────────────

const SERVICES: Record<string, {
  title: string; sub: string; eyebrow: string;
  overview: string; points: string[]; outcome: string;
}> = {
  "b2b-lead-generation": {
    title: "B2B Lead Generation",
    sub: "Qualified pipeline, not just leads",
    eyebrow: "SERVICE",
    overview: "We identify, research, and engage your ideal-fit accounts using a structured, multi-channel approach — so every lead that reaches your team has already been qualified against your ICP.",
    points: [
      "Ideal Customer Profile (ICP) definition and validation",
      "Account universe research and list building",
      "Multi-channel outreach: calling, email, LinkedIn, WhatsApp",
      "7+ touchpoint follow-up across the full sales cycle",
      "Lead qualification before handoff to your sales team",
      "Weekly pipeline dashboards and progress reporting",
    ],
    outcome: "Qualified conversations with decision-makers — not raw contact data.",
  },
  "b2b-appointment-setting": {
    title: "B2B Appointment Setting",
    sub: "Sales-ready meetings, consistently delivered",
    eyebrow: "SERVICE",
    overview: "We handle the entire prospecting and outreach process so your sales team focuses only on closing. Every meeting we set is pre-qualified and relevant — no cold hand-offs, no wasted diary slots.",
    points: [
      "Full prospecting: research, targeting, and list build",
      "Decision-maker identification and stakeholder mapping",
      "Multi-channel outreach with consistent follow-up cadences",
      "Pre-meeting qualification call or verification",
      "Calendar coordination and confirmed appointment delivery",
      "CRM logging and outcome tracking per appointment",
    ],
    outcome: "Your team shows up only to meetings that matter.",
  },
  "account-based-marketing": {
    title: "Account-Based Marketing",
    sub: "Named-account precision at scale",
    eyebrow: "SERVICE",
    overview: "For companies where a single large account can define a year of revenue. We build account-specific strategies, map decision-making units, and execute multi-stakeholder engagement over the full acquisition cycle.",
    points: [
      "Named-account list curation and prioritisation",
      "Decision-unit mapping across all buying stakeholders",
      "Account-specific messaging and outreach personalisation",
      "Multi-stakeholder engagement: procurement, engineering, C-suite",
      "Long-cycle nurture and relationship-building sequences",
      "Account pipeline tracking and quarterly business reviews",
    ],
    outcome: "Systematic penetration of high-value accounts your competitors cannot reach.",
  },
  "sales-outsourcing": {
    title: "Sales Outsourcing",
    sub: "A full outbound engine, embedded",
    eyebrow: "SERVICE",
    overview: "We function as your external business development team — researching, prospecting, outreaching, qualifying, and reporting as an embedded extension of your organisation. You gain a full pipeline function without the hiring risk.",
    points: [
      "Dedicated team of researchers, outreach specialists, and coordinators",
      "Full pipeline development from ICP to qualified opportunity",
      "Aligned KPIs: meetings delivered, pipeline value, conversion rates",
      "CRM setup, opportunity staging, and weekly reporting",
      "Weekly check-ins with shared dashboards and direct team access",
      "Scalable model — ramp up or down without fixed headcount risk",
    ],
    outcome: "A complete B2B sales development function without the internal cost and risk.",
  },
  "market-research-account-mapping": {
    title: "Market Research & Account Mapping",
    sub: "Know your market before you enter it",
    eyebrow: "SERVICE",
    overview: "Before outreach, you need a precise picture of your addressable market, the accounts worth pursuing, and the people who make decisions within them. We build that intelligence foundation so nothing is wasted.",
    points: [
      "Total Addressable Market (TAM) analysis for your product",
      "ICP definition with firmographic and technographic parameters",
      "Account universe build — company-level data for all target accounts",
      "Decision-maker identification: name, role, email, LinkedIn, phone",
      "Importer and international buyer research for export companies",
      "Competitive landscape and positioning intelligence",
    ],
    outcome: "A fully-mapped account universe ready for precision outreach.",
  },
  "digital-visibility-authority": {
    title: "Digital Visibility & Authority Support",
    sub: "Build presence where your buyers look",
    eyebrow: "SERVICE",
    overview: "Industrial buyers research suppliers online before they engage. We build your digital presence — LinkedIn authority, search visibility, and content credibility — so MOTSB2B outreach is reinforced by a brand that looks like the right choice.",
    points: [
      "LinkedIn company page and personal profile optimisation",
      "Thought-leadership content strategy for decision-maker audiences",
      "Google Business Profile setup and local SEO fundamentals",
      "Website credibility review and conversion-focused recommendations",
      "Testimonial and case study documentation support",
      "Organic search keyword positioning for industrial buyers",
    ],
    outcome: "A digital presence that makes your outreach land with credibility.",
  },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES[slug ?? ""] ?? SERVICES["b2b-lead-generation"];

  return (
    <>
      <SEO
        title={`${service.title} — MOTSB2B`}
        description={service.overview}
        canonical={`/services/${slug}`}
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
            <span className="text-eyebrow-white mb-4 block">{service.eyebrow}</span>
            <MaskedHeading
              className="font-sans font-bold text-white text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.1] mb-5 max-w-3xl"
              style={{ letterSpacing: "-0.025em" }}
            >
              {service.title}
            </MaskedHeading>
            <p className="text-white/60 text-lg leading-relaxed max-w-[52ch] mb-10">
              {service.sub}
            </p>
            <MagneticWrapper>
              <Link href="/contact" className="btn-primary">
                Start a conversation →
              </Link>
            </MagneticWrapper>
          </motion.div>
        </div>
      </section>

      {/* Overview + points */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-eyebrow mb-4 block">WHAT IT COVERS</span>
            <MaskedHeading className="heading-2 mb-6 max-w-md">
              What we deliver.
            </MaskedHeading>
            <p className="text-[#3a3a3a] text-base leading-relaxed mb-10">{service.overview}</p>
            <div
              className="rounded-2xl p-7 border"
              style={{ background: "rgba(205,62,45,0.04)", borderColor: "rgba(205,62,45,0.15)" }}
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">Outcome</div>
              <p className="text-foreground font-medium leading-relaxed">{service.outcome}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3"
          >
            {service.points.map((point, i) => (
              <div key={i} className="flex items-start gap-4 p-5 rounded-xl border border-border bg-white card-premium">
                <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-foreground text-base">{point}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[720px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <MaskedHeading className="heading-2 mb-5">Ready to build your pipeline?</MaskedHeading>
            <p className="text-[#3a3a3a] text-base leading-relaxed mb-8 max-w-[44ch] mx-auto">
              Tell us about your business. We will be direct about whether and how we can help.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <MagneticWrapper>
                <Link href="/contact" className="btn-primary">Get a B2B Pipeline</Link>
              </MagneticWrapper>
              <Link href="/services" className="btn-secondary">
                All services <ArrowRight className="w-4 h-4 inline ml-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
