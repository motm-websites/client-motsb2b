import { motion } from "framer-motion";
import { Link } from "wouter";

// All case studies use anonymised client descriptions.
// Metrics are drawn directly from verified engagement data.
// No metrics have been combined across engagements or used outside their documented context.
// Flagged statistics have been withheld pending internal verification.

const caseStudies = [
  {
    sector: "EPC & Environmental Services",
    tag: "ETP/STP Turnkey Projects · India",
    profile:
      "A turnkey EPC company with strong technical capabilities and high client satisfaction — but business development entirely dependent on irregular referrals. Sales team bandwidth consumed by project execution, leaving insufficient capacity for systematic prospecting.",
    challengeHeadline: "100% referral-dependent. Zero outbound. No pipeline visibility.",
    challenges: [
      "Every new engagement came through referrals — zero systematic prospecting or proactive market development.",
      "No outbound outreach or structured pipeline development activity.",
      "Inconsistent prospect engagement and follow-up across long industrial sales cycles.",
      "No view of opportunity stages, next actions, or revenue forecasting.",
      "Sales team capacity stretched by project execution, limiting business development bandwidth.",
    ],
    whyEngaged: [
      "Build outreach capability beyond the referral network.",
      "Create a disciplined follow-up cadence appropriate for long industrial sales cycles.",
      "Provide professional sales execution without requiring major additional internal resources.",
    ],
    approach: [
      "Multi-touch calling and personalised email outreach to decision-makers at manufacturing facilities, industrial parks, and municipal authorities.",
      "Structured CRM implementation capturing interactions, opportunity stages, technical requirements, and project timelines.",
      "Weekly dashboards covering outreach volume, pipeline movement, and conversion-funnel analysis.",
      "Defined KPIs for outreach volume, response rates, and meeting conversions with a regular review cadence.",
    ],
    metrics: [
      { value: "127", label: "new EPC decision-maker conversations initiated" },
      { value: "92%", label: "follow-up rate across all open opportunities" },
      { value: "100%", label: "pipeline visibility across all active engagements" },
      { value: "100%→0%", label: "referral dependency before engagement; systematic outbound was zero" },
    ],
    transformation:
      "The business moved from waiting for referrals toward actively shaping its sales pipeline. Leadership gained visibility into opportunity value, stage progression, and next actions — enabling better resource allocation and more confident forecasting. The sales function evolved from a reactive, bandwidth-constrained operation toward a process-driven growth role. Testimonial themes: accountability, consistency, disciplined calling, email follow-up, timely reporting, and improved access to the right decision-makers.",
    engagement: "B2B Lead Generation · Appointment Setting · Pipeline Management",
  },
  {
    sector: "Precision Component Manufacturing",
    tag: "OEM Supply · India · MNC Standards",
    profile:
      "An India-based mid-sized precision manufacturing organisation. 10+ years in business. Manufactures precision-machined small components for Tier-1 suppliers and OEMs under stringent global MNC quality and compliance standards. Approval-based model — supplier approval creates consistent repeat orders. Sales cycles typically 6–18 months. Growth before engagement was largely relationship-driven.",
    challengeHeadline: "Stable revenue, limited OEM reach, person-dependent selling.",
    challenges: [
      "Stable but slow-growing revenue base with limited new account acquisition.",
      "New OEM acquisition came primarily through referrals — no proactive outbound system.",
      "Irregular outbound activity without systematic execution discipline.",
      "Limited access to purchasing and engineering decision-makers at target OEMs.",
      "No structured follow-up tracking and limited pipeline visibility.",
      "Premium pricing required stronger value justification and consistent engagement to compete effectively.",
    ],
    whyEngaged: [
      "Expand OEM account reach beyond existing relationships.",
      "Improve decision-maker access across purchasing and engineering functions.",
      "Build a long-cycle tracking system suited to 6–18 month sales processes.",
    ],
    approach: [
      "Pan-India OEM outreach targeting accounts based on fit and potential.",
      "Account-based targeting of OEM and Tier-1 supplier accounts.",
      "Decision-maker mapping across purchasing and engineering functions at each target account.",
      "Coordinated calling and email outreach with disciplined multi-touch cadences.",
      "Long-cycle tracking system designed for 6–18 month sales processes.",
      "CRM integration for opportunity progression and pipeline health monitoring.",
      "Weekly execution reviews and market feedback loops.",
    ],
    metrics: [
      { value: "80%", label: "increase in addressable OEM coverage reached" },
      { value: "80%", label: "increase in decision-maker access across target accounts" },
      { value: "60%", label: "wider OEM account reach — new segments accessed" },
      { value: "1.5×–2×", label: "improvement in decision-maker engagement volume" },
      { value: "10", label: "serious OEM discussions progressed — 2× increase in qualified conversations" },
      { value: "2×–3×", label: "revenue growth over the engagement period" },
      { value: "2×–3×", label: "improvement in pipeline depth and visibility" },
      { value: "~70%", label: "of sales activity shifted to process-led execution from person-dependent" },
    ],
    transformation:
      "The company expanded OEM reach, improved access to decision-makers, increased qualified OEM discussions, and achieved 2×–3× revenue growth. Sales outcomes shifted from person-dependent toward system-driven execution — creating a multi-year growth foundation. Referral-led acquisition reduced as a share of total new business by 20–25 percentage points over the engagement period.",
    engagement: "B2B Lead Generation · ABM · Appointment Setting · Pipeline Management",
  },
  {
    sector: "Industrial Automation",
    tag: "Enterprise & Premium Segment",
    profile:
      "A premium-segment automation solutions provider selling to large industrial enterprises. Existing outreach produced low-quality enquiries and wasted sales team time on poorly qualified meetings. Target buyers — C-suite and senior engineering decision-makers — are notoriously difficult to access through standard outreach methods.",
    challengeHeadline: "Premium product. Wrong contacts. Poorly qualified pipeline.",
    challenges: [
      "Reaching C-suite and senior engineering decision-makers in large industrial enterprises.",
      "Low-quality inbound enquiries consuming sales team bandwidth.",
      "No qualification discipline — meetings were volume-based, not fit-based.",
      "Pipeline lacked depth: few opportunities advanced past first conversation.",
    ],
    whyEngaged: [
      "Access enterprise-level C-suite and VP decision-makers systematically.",
      "Apply ABM methodology to named high-value accounts.",
      "Build a pipeline measured by opportunity quality, not raw lead count.",
    ],
    approach: [
      "Defined a precise ICP targeting enterprise-scale manufacturing and process industry accounts.",
      "Deployed ABM methodology — personalised, account-specific outreach at C-suite and VP level.",
      "Multi-channel engagement across calling, email, LinkedIn, and WhatsApp.",
      "Rigorous qualification criteria applied before advancing any opportunity.",
      "CRM pipeline management with full opportunity-stage tracking.",
    ],
    metrics: [
      { value: "150+", label: "sales-ready leads generated" },
      { value: "85%", label: "C-suite and senior-level engagement rate" },
      { value: "95%", label: "lead qualification rate — measured against defined ICP criteria" },
      { value: "$2.5M+", label: "pipeline value built" },
    ],
    transformation:
      "The client moved from volume-based outreach to a precision ABM model — fewer conversations, better contacts, higher conversion potential. The sales team's time shifted to advancing qualified opportunities rather than filtering poor-fit enquiries.",
    engagement: "Account-Based Marketing (ABM) · B2B Lead Generation · Inside Sales",
  },
  {
    sector: "Industrial Belt Manufacturing & Export",
    tag: "International Market Expansion",
    profile:
      "An established industrial belt manufacturer with a strong domestic market position seeking to develop international export markets — identifying qualified importers, distributors, and OEM buyers across geographies. No existing international sales infrastructure or structured process for importer identification.",
    challengeHeadline: "Strong product. No international pipeline. No importer intelligence.",
    challenges: [
      "No existing international sales infrastructure or outreach capability.",
      "No process for identifying qualified importers, distributors, or OEM buyers internationally.",
      "Stakeholder mapping across multiple geographies and time zones.",
      "Multi-channel international outreach adapted to different business norms.",
    ],
    whyEngaged: [
      "Build an international prospect and importer universe from scratch.",
      "Execute structured outreach across geographies and time zones.",
      "Develop qualified export opportunities through a managed pipeline.",
    ],
    approach: [
      "Systematic research across target geographies to identify qualified importers and distributors.",
      "Stakeholder mapping — purchasing leads, technical managers, and commercial decision-makers — at each account.",
      "Multi-channel international outreach adapted for time zones and local business norms.",
      "Disciplined follow-up management across 60+ simultaneous importer conversations.",
      "Qualified export opportunities tracked through a structured pipeline.",
    ],
    metrics: [
      { value: "300+", label: "companies researched across target export markets" },
      { value: "120+", label: "qualified importers identified and profiled" },
      { value: "80+", label: "decision-maker stakeholders mapped" },
      { value: "60+", label: "active importer conversations initiated" },
      { value: "12–15", label: "qualified export opportunities developed" },
      { value: "20–30%", label: "annual growth sustained over 3 years of engagement" },
    ],
    transformation:
      "The client built an international pipeline from a standing start — moving from zero structured export outreach to 60+ simultaneous importer conversations and a qualified opportunity pipeline that supported 20–30% annual growth over three consecutive years.",
    engagement: "Market Research · Outbound Sales · International Expansion",
  },
  {
    sector: "Steel & Alloy Trading",
    tag: "Customer Acquisition & Revenue Predictability",
    profile:
      "A steel and alloy trading business growing through opportunistic transactions rather than a structured customer acquisition system. Revenue was unpredictable, repeat business was low relative to potential, and the owner was personally involved in most sales conversations — a ceiling that could not be resolved without a system.",
    challengeHeadline: "Owner-dependent. Low repeat business. Unpredictable revenue.",
    challenges: [
      "Growth through opportunistic transactions — no systematic customer acquisition program.",
      "Revenue unpredictable; forecasting unreliable.",
      "Repeat order rate lower than client base warranted.",
      "Owner personally managing most sales conversations, creating a hard scale ceiling.",
    ],
    whyEngaged: [
      "Build a structured outbound acquisition program for manufacturing and fabrication buyers.",
      "Increase repeat orders through disciplined account management.",
      "Reduce owner involvement in routine sales activity.",
    ],
    approach: [
      "Structured outbound acquisition targeting industrial buyers across manufacturing and fabrication segments.",
      "Inside-sales execution across calling, email, and WhatsApp with disciplined follow-up cadences.",
      "Account management discipline to grow repeat orders from existing customers.",
      "CRM tracking with weekly pipeline dashboards and KPI accountability.",
      "Systematic reduction of owner involvement in routine sales conversations.",
    ],
    metrics: [
      { value: "70+", label: "new customers onboarded" },
      { value: "45%", label: "increase in repeat orders from existing customers" },
      { value: "~30%", label: "revenue growth over the engagement period" },
      { value: "+25%", label: "expansion in active customer base" },
      { value: "+40%", label: "improvement in sales predictability" },
      { value: "75%", label: "reduction in owner's direct involvement in sales" },
    ],
    transformation:
      "The business moved from ad-hoc, owner-driven selling to a process-led acquisition and account management system. Revenue became more predictable, repeat business improved substantially, and the owner's time was freed for higher-value priorities — strategy, operations, and key account relationships.",
    engagement: "Sales Outsourcing · Inside Sales · Pipeline Management",
  },
];

export function Work() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-eyebrow mb-6 block"
          >
            OUR WORK
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="heading-1 mb-8"
          >
            Pipeline built. Revenue won.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="body-text text-muted-foreground max-w-[620px]"
          >
            Engagements across industrial B2B — EPC, precision manufacturing, automation, export, trading, and more. Client identities are anonymised. All metrics are drawn from documented engagement data.
          </motion.p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="pb-32 px-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-12 md:gap-16">
          {caseStudies.map((study, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="card-base p-8 md:p-12"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-8 pb-8 border-b border-border">
                <div>
                  <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-1">{study.sector}</h2>
                  <span className="font-mono text-xs text-muted-foreground">{study.tag}</span>
                </div>
                <span className="shrink-0 font-mono text-xs text-primary bg-[rgba(212,98,42,0.10)] border border-primary/20 px-3 py-1.5 rounded self-start">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Engagement type */}
              <div className="mb-8">
                <span className="text-eyebrow mb-2 block">Engagement</span>
                <p className="font-medium text-primary text-sm">{study.engagement}</p>
              </div>

              {/* Client profile */}
              <div className="mb-10 p-5 bg-[rgba(255,255,255,0.02)] rounded-lg border border-border">
                <span className="text-eyebrow mb-2 block">Client profile</span>
                <p className="text-sm leading-relaxed text-muted-foreground">{study.profile}</p>
              </div>

              {/* Challenge headline */}
              <div className="mb-6">
                <span className="text-eyebrow mb-2 block">The Challenge</span>
                <p className="text-foreground font-medium text-lg leading-snug mb-4">{study.challengeHeadline}</p>
                <ul className="flex flex-col gap-2">
                  {study.challenges.map((c, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="text-primary shrink-0 font-mono text-xs mt-1">·</span>
                      <span className="text-muted-foreground text-sm leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Why engaged */}
              <div className="mb-10 mt-8">
                <span className="text-eyebrow mb-3 block">Why MOTSB2B was engaged</span>
                <ul className="flex flex-col gap-2">
                  {study.whyEngaged.map((w, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="text-primary shrink-0 font-mono text-xs mt-1">→</span>
                      <span className="text-foreground text-sm leading-relaxed">{w}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Approach */}
              <div className="mb-10">
                <span className="text-eyebrow mb-3 block">What We Did</span>
                <ul className="flex flex-col gap-2">
                  {study.approach.map((a, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="text-primary shrink-0 font-mono text-xs mt-1">·</span>
                      <span className="text-foreground text-sm leading-relaxed">{a}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 mb-8 bg-[rgba(212,98,42,0.04)] rounded-lg border border-primary/10 px-6">
                {study.metrics.map((m, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <span className="font-mono tabular-nums text-xl md:text-2xl font-medium text-foreground leading-none">
                      {m.value}
                    </span>
                    <span className="text-xs text-muted-foreground leading-snug mt-1">{m.label}</span>
                  </div>
                ))}
              </div>

              {/* Transformation */}
              <div className="pt-6 border-t border-border">
                <span className="text-eyebrow mb-3 block">Business Transformation</span>
                <p className="text-foreground text-sm leading-relaxed italic">{study.transformation}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-card border-t border-border">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="heading-2 mb-6">A similar challenge?</h2>
            <p className="body-text text-muted-foreground mb-10 max-w-[480px] mx-auto">
              Tell us about your pipeline situation. We will be direct about whether our approach fits your business.
            </p>
            <Link href="/contact" className="btn-primary">
              Get Your B2B Growth Plan
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
