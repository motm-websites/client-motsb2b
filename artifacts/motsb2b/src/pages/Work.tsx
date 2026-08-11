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
      { value: "0→Active", label: "systematic outbound — from zero to a running pipeline" },
    ],
    transformation:
      "The business moved from waiting for referrals toward actively shaping its sales pipeline. Leadership gained visibility into opportunity value, stage progression, and next actions — enabling better resource allocation and more confident forecasting. The sales function evolved from a reactive, bandwidth-constrained operation toward a process-driven growth role.",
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
      { value: "10", label: "serious OEM discussions progressed (2× increase in qualified conversations)" },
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
    tag: "Enterprise ABM · Premium Segment · Indian MNC Subsidiary",
    profile:
      "Indian subsidiary of a leading global automation company operating in the premium enterprise technology segment. Success depended on reaching the right decision-makers — not maximising contact volume. Brand required precise, premium-aligned messaging; generic outreach was incompatible with enterprise positioning.",
    challengeHeadline: "Premium brand. Wrong contacts. Volume outreach was damaging, not helpful.",
    challenges: [
      "Target segment penetration below 5% before engagement — the right accounts were not being reached.",
      "Only 15% of leads reached were actual decision-makers; the majority were gatekeepers or wrong contacts.",
      "C-suite and VP-level engagement below 20% — insufficient for enterprise-level sales conversations.",
      "Generic outreach was misaligned with premium brand standards — risking brand perception at target accounts.",
      "Insufficient access to senior procurement, engineering, and executive decision-makers in enterprise accounts.",
    ],
    whyEngaged: [
      "Access C-suite, VP-level, and senior procurement decision-makers in named enterprise accounts.",
      "Apply ABM methodology — account-fit, intent-based targeting, and decision-unit mapping.",
      "Protect brand alignment through premium, precise, account-specific messaging.",
      "Qualify rigorously so only sales-ready opportunities reached the sales team.",
    ],
    approach: [
      "Account-Based Marketing strategy based on account fit, intent signals, and opportunity size.",
      "Stakeholder-level targeting with decision-making-unit mapping within each named account.",
      "Brand-aligned, account-specific messaging and creative designed for premium enterprise positioning.",
      "Rigorous lead qualification — only sales-ready opportunities with verified buying authority progressed to the sales team.",
    ],
    metrics: [
      { value: "<5%→Active", label: "target segment penetration — from below 5% to structured ABM coverage" },
      { value: "85%", label: "C-suite and senior-level engagement rate (from below 20%)" },
      { value: "150+", label: "sales-ready leads generated" },
      { value: "90%", label: "lead acceptance rate by the sales team" },
      { value: "95%", label: "lead qualification rate — measured against defined ICP criteria" },
      { value: "60%", label: "reduction in wasted sales team effort on poor-fit enquiries" },
      { value: "$2.5M+", label: "pipeline value built" },
      { value: "3", label: "large FMCG enterprise accounts acquired" },
    ],
    transformation:
      "The client moved from volume-based outreach — which was misaligned with brand standards and reaching the wrong contacts — to a precision ABM model with verified decision-maker access, premium messaging, and rigorous qualification. The sales team's time shifted from filtering poor-fit enquiries to advancing qualified enterprise opportunities. The objective was not simply more leads — it was better leads with verified buying authority and stronger alignment with enterprise sales priorities.",
    engagement: "Account-Based Marketing (ABM) · B2B Lead Generation · Inside Sales",
  },
  {
    sector: "Industrial Belt Manufacturing & Export",
    tag: "International Market Expansion · 3-Year Engagement",
    profile:
      "An established Indian industrial belt manufacturer with 20+ years of manufacturing experience. Products include V belts, cogged/narrow/wrapped variants, Poly V belts, Hexagonal V belts, Harvester and Lawn Mower belts, and Kevlar Cord belts. Export presence across the United States, Russia, Egypt, and other markets. Strong domestic position, but international expansion was fragmented and founder-dependent before the MOTM engagement.",
    challengeHeadline: "Export growth limited by founder bandwidth and manual importer research.",
    challenges: [
      "International market expansion was fragmented and heavily reliant on founder bandwidth.",
      "Inconsistent engagement with potential international buyers across target markets.",
      "Manual, time-intensive importer identification with no systematic research methodology.",
      "Limited access to key decision-makers — C-level executives and procurement leaders at target importers.",
      "No systematic lead-nurturing or follow-up process for international prospects.",
      "Low transparency into export opportunities and pipeline status.",
    ],
    whyEngaged: [
      "Build a structured importer identification and qualification process across international geographies.",
      "Access C-level and procurement decision-makers at target importers systematically.",
      "Operate as an embedded extension of the client's export sales capability.",
    ],
    approach: [
      "Systematic research to identify and qualify importers in target geographies — 300+ companies mapped.",
      "Shortlisting and profiling of 120+ qualified importers based on fit and potential.",
      "Decision-maker access targeting C-level executives and senior procurement leaders.",
      "Stakeholder mapping — 80+ decision-makers identified and engaged across target accounts.",
      "Multi-touch engagement adapted for time zones and cultural contexts — 4–6 touchpoints per account.",
      "Operated as an embedded extension of the client's internal export sales capability throughout.",
    ],
    metrics: [
      { value: "300+", label: "companies researched across target export geographies" },
      { value: "120+", label: "qualified importers identified and profiled" },
      { value: "80+", label: "decision-maker stakeholders mapped" },
      { value: "60+", label: "active importer conversations initiated" },
      { value: "12–15", label: "qualified export opportunities developed per cycle" },
      { value: "20–30%", label: "annual growth sustained over 3 years of engagement" },
      { value: "4–6", label: "touchpoints per account — disciplined multi-touch follow-up cadence" },
    ],
    transformation:
      "The client built a structured international pipeline from a standing start — moving from fragmented, founder-dependent export development to a systematic importer identification and engagement program with active opportunities at multiple pipeline stages. The client states the partnership began three years ago and describes MOTM as operating like an extension of the internal team — with engineering expertise, market targeting, market research, importer identification, and decision-maker access contributing to sustained international growth. Structured methodology created a sustainable international funnel improving visibility and predictability for export revenue.",
    engagement: "Market Research · Outbound Sales · International Expansion",
  },
  {
    sector: "Steel & Alloy Trading",
    tag: "Customer Acquisition & Revenue Predictability",
    profile:
      "A steel and alloy trading business growing through opportunistic transactions rather than a structured customer acquisition system. Revenue was unpredictable, repeat business was low relative to potential, and the owner was personally managing most sales conversations — a ceiling that could not be resolved without a system.",
    challengeHeadline: "Owner-dependent. Low repeat business. Unpredictable revenue.",
    challenges: [
      "Growth through opportunistic transactions — no systematic customer acquisition program.",
      "Revenue unpredictable; forecasting unreliable.",
      "Repeat order rate lower than the client base warranted.",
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

              {/* Challenge */}
              <div className="mb-8">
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
              <div className="mb-8 mt-8">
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
                    <span className="font-mono tabular-nums text-lg md:text-2xl font-medium text-foreground leading-none">
                      {m.value}
                    </span>
                    <span className="text-xs text-muted-foreground leading-snug mt-1">{m.label}</span>
                  </div>
                ))}
              </div>

              {/* Transformation */}
              <div className="pt-6 border-t border-border">
                <span className="text-eyebrow mb-3 block">Business Transformation</span>
                <p className="text-foreground text-sm leading-relaxed">{study.transformation}</p>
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
