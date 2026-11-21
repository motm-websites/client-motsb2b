import { motion } from "framer-motion";
import { ImagePanel } from "@/components/ImagePanel";
import { images } from "@/data/images";
import { SEO } from "@/components/SEO";
import { useContactModal } from "@/hooks/useContactModal";

// All case studies use anonymised client descriptions.
// Metrics are drawn directly from verified engagement data.
// No metrics have been combined across engagements or used outside their documented context.
// Flagged statistics have been withheld pending internal verification.

const caseStudies = [
  {
    imageId: "case-epc",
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
      { value: "0 → Active", label: "systematic outbound — from zero to a running pipeline" },
    ],
    transformation:
      "The business moved from waiting for referrals toward actively shaping its sales pipeline. Leadership gained visibility into opportunity value, stage progression, and next actions — enabling better resource allocation and more confident forecasting. The sales function evolved from a reactive, bandwidth-constrained operation toward a process-driven growth role.",
    engagement: "B2B Lead Generation · Appointment Setting · Pipeline Management",
  },
  {
    imageId: "case-precision-mfg",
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
      { value: "~70%", label: "of sales activity shifted to process-led from person-dependent" },
    ],
    transformation:
      "The company expanded OEM reach, improved access to decision-makers, increased qualified OEM discussions, and achieved 2×–3× revenue growth. Sales outcomes shifted from person-dependent toward system-driven execution — creating a multi-year growth foundation. Referral-led acquisition reduced as a share of total new business by 20–25 percentage points over the engagement period.",
    engagement: "B2B Lead Generation · ABM · Appointment Setting · Pipeline Management",
  },
  {
    imageId: "case-automation",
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
      { value: "85%", label: "C-suite and senior-level engagement rate (from under 20%)" },
      { value: "150+", label: "sales-ready leads generated" },
      { value: "90%", label: "lead acceptance rate by the sales team" },
      { value: "95%", label: "lead qualification rate — measured against defined ICP criteria" },
      { value: "60%", label: "reduction in wasted sales team effort on poor-fit enquiries" },
      { value: "$2.5M+", label: "pipeline value built" },
      { value: "3", label: "large FMCG enterprise accounts acquired" },
    ],
    transformation:
      "The client moved from volume-based outreach — which was misaligned with brand standards and reaching the wrong contacts — to a precision ABM model with verified decision-maker access, premium messaging, and rigorous qualification. The sales team's time shifted from filtering poor-fit enquiries to advancing qualified enterprise opportunities.",
    engagement: "Account-Based Marketing (ABM) · B2B Lead Generation · Inside Sales",
  },
  {
    imageId: "case-belts",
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
      { value: "4–6", label: "touchpoints per account — disciplined multi-touch cadence" },
    ],
    transformation:
      "The client built a structured international pipeline from a standing start — moving from fragmented, founder-dependent export development to a systematic importer identification and engagement program with active opportunities at multiple pipeline stages.",
    engagement: "Market Research · Outbound Sales · International Expansion",
  },
  {
    imageId: "case-steel",
    sector: "Steel & Alloy Trading",
    tag: "MSME Sales Transformation · 30+ Year Business",
    profile:
      "A mid-sized Indian steel and alloy trading company in the MSME segment. Volume-driven, price-sensitive model. 30+ years in business — a highly competitive, thin-margin environment where customer acquisition was unpredictable and reactive. Changing procurement teams at customer accounts made relationship continuity difficult.",
    challengeHeadline: "Owner-dependent. Reactive selling. Revenue impossible to forecast.",
    challenges: [
      "Average conversion rate of 15% before engagement — opportunities were lost not through poor product fit but through absent follow-up discipline.",
      "Sales target attainment at 60% — consistent underperformance against plan.",
      "Repeat business below 20% — existing customer base undermonetised.",
      "Owner personally managing 4+ hours of sales activity daily, creating a ceiling on scale.",
      "Zero sales automation — all tracking manual, all follow-up person-dependent.",
      "Revenue forecasting was nearly impossible without pipeline structure.",
    ],
    whyEngaged: [
      "Build a structured outbound acquisition system targeting manufacturing and fabrication buyers.",
      "Increase repeat orders through disciplined account management.",
      "Reduce owner involvement in routine sales — target reduction of 70%.",
      "Replace ad-hoc sales effort with a system — target 85% reduction in unstructured activity.",
    ],
    approach: [
      "Daily calling and structured follow-ups — 95% prospect follow-up completion achieved.",
      "Multi-channel outreach across phone, email, field visits, and messaging.",
      "Average 7+ touchpoints per prospect — sustained engagement through the full decision cycle.",
      "Daily customer tracking and pipeline reporting with full opportunity-stage visibility.",
      "Full MOTM execution ownership, reducing client sales-team involvement by 80%.",
    ],
    metrics: [
      { value: "70+", label: "new customers onboarded" },
      { value: "45%", label: "increase in repeat orders from existing customers" },
      { value: "~30%", label: "revenue growth over the engagement period" },
      { value: "+25%", label: "expansion in active customer base" },
      { value: "+40%", label: "improvement in sales predictability" },
      { value: "75%", label: "reduction in owner's direct involvement in sales" },
      { value: "95%", label: "prospect follow-up completion rate" },
      { value: "7+", label: "average touchpoints per prospect across the sales cycle" },
    ],
    transformation:
      "The business moved from owner-dependent, unpredictable selling toward a process-driven acquisition system. The result was a broader customer base, more repeat business, stronger revenue performance, and significantly lower day-to-day owner involvement. Revenue became more predictable and the owner's time was freed for higher-value priorities.",
    engagement: "Sales Outsourcing · Inside Sales · Pipeline Management",
  },
  {
    imageId: "case-solar-epc",
    sector: "Solar EPC",
    tag: "Commercial & Industrial Solar · India",
    profile:
      "An established Indian solar EPC company with 8+ years of design, installation and commissioning experience. Designs and installs rooftop, ground-mounted and captive solar systems for factories, warehouses and commercial buildings. Consultative, ROI-led sales model with 3 to 12 month decision cycles.",
    challengeHeadline: "Strong installations. Uneven orders from referrals and tenders.",
    challenges: [
      "New projects came mainly from word-of-mouth and public tenders.",
      "Limited reach to CFOs, plant heads and promoters who approve energy spend.",
      "Savings and payback were rarely discussed early enough in the conversation.",
      "Site surveys and proposals lacked structured follow-through.",
      "Lumpy pipeline — order flow swung widely, making planning and hiring difficult.",
      "Engineering teams handled selling alongside delivery.",
    ],
    whyEngaged: [
      "Build proactive outreach to factories and commercial facilities beyond the existing referral network.",
      "Open direct conversations with finance heads, plant leaders and owners who control energy decisions.",
      "Carry prospects from first call to site survey and proposal with structured follow-up.",
      "Operate as an extended sales team alongside the client's engineering and project teams.",
    ],
    approach: [
      "Consumption-based targeting — 300+ high-consumption facilities researched and prioritised by energy use, roof or land availability and fit.",
      "Decision-maker mapping — 110+ CFOs, plant heads and promoters profiled.",
      "Savings-led messaging opening with payback, tariff impact and sustainability goals — 6–7 touchpoints per account across calls, email and messaging.",
      "Every survey request, proposal and revision tracked to closure.",
      "CRM-based pipeline view of opportunity stage and expected capacity.",
      "Weekly reviews refining segments and talking points.",
    ],
    metrics: [
      { value: "300+", label: "high-consumption facilities researched" },
      { value: "110+", label: "CFOs, plant heads and promoters mapped" },
      { value: "6–7", label: "touchpoints per account — savings-led sequences" },
      { value: "40+", label: "site surveys requested" },
      { value: "60+", label: "qualified conversations with decision-makers" },
      { value: "12–15", label: "live proposals under evaluation" },
      { value: "3–4", label: "orders won within the first nine months" },
      { value: "10+ MW", label: "qualified pipeline across evaluation stages" },
    ],
    transformation:
      "The company moved from waiting for the next referral or tender to steadily building its own commercial and industrial pipeline — planned outbound prospecting, savings-led first conversations and a tracked survey-to-proposal journey. The result was a forecastable capacity pipeline that supports planning for people, procurement and project capacity.",
    engagement: "Outbound Sales · Appointment Setting · Pipeline Management",
  },
  {
    imageId: "case-industrial-iot",
    sector: "Industrial IoT & Smart Factory",
    tag: "Enterprise ABM · Pilot-Led Sales · India",
    profile:
      "An emerging Indian industrial IoT and smart-factory solutions provider with 6+ years of building and deploying plant-floor solutions — machine monitoring, OEE dashboards and maintenance analytics. Demo-led, pilot-first selling to manufacturing plants.",
    challengeHeadline: "Strong technology. Too few of the right people seeing it.",
    challenges: [
      "Low solution awareness — plant teams unfamiliar with how monitoring would change daily operations.",
      "Limited pathways to the operations heads who sponsor new initiatives.",
      "Multi-stakeholder buying — maintenance, IT and finance all influenced the decision.",
      "Promising demos lost momentum without structured follow-up, stalling pilots.",
      "Long cycles with inconsistent engagement across contacts.",
      "Technical team stretched between delivery and selling.",
    ],
    whyEngaged: [
      "Run ABM-led outreach with account selection by industry cluster instead of mass marketing.",
      "Reach operations, maintenance, IT and finance stakeholders within each target plant.",
      "Apply qualification criteria and stage tracking so only sales-ready opportunities moved forward.",
      "Carry conversations from first demo to pilot discussion — without diluting a technology-first brand.",
    ],
    approach: [
      "Account-based targeting — 100+ plants selected by sector, size and downtime exposure.",
      "Buying-committee mapping — 250+ operations, maintenance, IT and finance stakeholders profiled.",
      "Role-specific messaging with different value stories for plant heads, maintenance and finance.",
      "Synchronised calling, email and content-led engagement — 6–8 touchpoints per account.",
      "CRM pilot-pipeline view of every demo, objection and next step.",
      "Weekly reviews refining targeting and messaging.",
    ],
    metrics: [
      { value: "100+", label: "target plant accounts selected" },
      { value: "250+", label: "buying-committee stakeholders mapped" },
      { value: "6–8", label: "touchpoints per account — tailored by role" },
      { value: "40+", label: "plant-level discussions with operations and maintenance leaders" },
      { value: "25+", label: "qualified demos to multi-stakeholder buying teams" },
      { value: "8–10", label: "pilot discussions — scope, success criteria and rollout" },
      { value: "~35%", label: "demo-to-pilot progression" },
    ],
    transformation:
      "The company moved from occasional introductions and single-contact conversations to a deliberate, account-based growth motion — mapped buying committees, multi-threaded engagement and structured demo-to-pilot follow-up. Leadership gained a stage-by-stage view of how enterprise opportunities move toward pilots.",
    engagement: "Account-Based Marketing (ABM) · Appointment Setting · Pipeline Management",
  },
  {
    imageId: "case-specialty-chemicals",
    sector: "Specialty Chemicals Export",
    tag: "Distributor Development · Middle East, Africa & South-East Asia",
    profile:
      "An established India-based specialty chemicals manufacturer with 15+ years of process and manufacturing expertise. Supplies industrial additives, auxiliaries and treatment chemicals to industrial customers where consistency, documentation and compliance decide every purchase. Distributor-led export sales across the Middle East, Africa and South-East Asia.",
    challengeHeadline: "Proven product. Export growth left to portal enquiries and founder bandwidth.",
    challenges: [
      "Manual, time-intensive distributor research across multiple regions.",
      "Documentation-heavy buying — specifications, SDS and compliance details expected early.",
      "Time-zone gaps let promising conversations go cold.",
      "No structured tracking after samples were dispatched.",
      "Little clarity on which export opportunities were real.",
      "Heavy reliance on leadership bandwidth for every conversation.",
    ],
    whyEngaged: [
      "Identify distributors whose portfolios and customers matched the product range.",
      "Build direct pathways to owners, purchase heads and technical buyers who approve distribution partnerships.",
      "Run multi-touch sequences planned around regional time zones and business cultures.",
      "Operate as an extension of the client's own export function — executing, not just advising.",
    ],
    approach: [
      "Region-based targeting — distributor lists built by geography, application segment and product fit.",
      "Market mapping across 400+ companies; 150+ qualified distributors shortlisted.",
      "Decision engagement — 90+ owners and procurement leaders mapped.",
      "Technical-commercial calling and email sequences — 5–7 touchpoints per account.",
      "Every sample, specification request and follow-up logged and actioned.",
      "CRM tracking of every conversation and stage movement, with weekly reviews and market feedback loops.",
    ],
    metrics: [
      { value: "400+", label: "companies researched across target export regions" },
      { value: "150+", label: "qualified distributors shortlisted" },
      { value: "90+", label: "decision-makers mapped" },
      { value: "5–7", label: "touchpoints per account — multi-channel sequences" },
      { value: "2×", label: "qualified distributor enquiries" },
      { value: "50+", label: "distributor conversations across export regions" },
      { value: "20+", label: "sample requests — hands-on product evaluation" },
      { value: "6–8", label: "active distribution discussions in negotiation" },
    ],
    transformation:
      "The company moved from reacting to scattered export enquiries to proactively building distributor relationships — planned outreach, decision-makers mapped by region and a tracked sample-to-order journey. Export development shifted from a founder-led effort to a structured, repeatable process with medium-term pipeline visibility.",
    engagement: "Market Research · Outbound Sales · International Expansion",
  },
];

const proofThemes = [
  {
    theme: "Referral Dependency Broken",
    detail:
      "EPC began at 100% referral dependency. Precision manufacturing was referral-led. Export expansion was founder-dependent. In every case, MOTSB2B built a proactive acquisition system to replace relationship-driven growth.",
  },
  {
    theme: "Decision-Maker Access",
    detail:
      "C-suite, VP, procurement, purchase, engineering, plant-head, and importer stakeholders systematically targeted across all eight cases — not gatekeepers or junior contacts.",
  },
  {
    theme: "Follow-Up Discipline",
    detail:
      "EPC: 92% follow-up rate. Steel: 95% follow-up completion. Export: 4–6 touches per account. OEM: long-cycle systems for 6–18 month sales processes. Steel: 7+ touchpoints per prospect.",
  },
  {
    theme: "Pipeline Visibility",
    detail:
      "EPC: 100% pipeline visibility. Precision: 2×–3× improvement. Export: active international pipeline established. Steel: +40% predictability improvement.",
  },
  {
    theme: "Owner & Founder Dependency Reduced",
    detail:
      "Steel: −75% owner time. Precision: ~70% process-led execution. Export: embedded sales-team model replacing founder dependency. Each engagement reduced person-dependency as a core outcome.",
  },
  {
    theme: "Multi-Channel Execution",
    detail:
      "Calling, email, LinkedIn, WhatsApp, field visits, CRM, and account-based engagement appear across all eight cases — matched to the channel preferences and buying contexts of each sector.",
  },
  {
    theme: "Precision Over Volume",
    detail:
      "Especially clear in premium automation and precision manufacturing — account fit, stakeholder relevance, qualification, and brand alignment were prioritised. Raw lead counts were not the objective.",
  },
  {
    theme: "Industrial Specialisation",
    detail:
      "Cases span EPC, environmental services, precision manufacturing, OEM components, industrial automation, industrial belt manufacturing, export markets, steel and alloy trading, solar EPC, industrial IoT, and specialty chemicals.",
  },
];

export function Work() {
  const { openContactModal } = useContactModal();
  return (
    <div className="w-full">
      <SEO
        title="Client Work & Case Studies"
        description="Real case studies from MOTSB2B engagements — how Indian engineering and manufacturing businesses built qualified pipelines, entered new markets, and fixed broken conversion funnels."
        canonical="/work"
      />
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
            Engagements across industrial B2B — EPC, precision manufacturing, automation, export, trading, solar, industrial IoT, specialty chemicals, and more. Client identities are anonymised. All metrics are drawn from documented engagement data.
          </motion.p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-12 md:gap-16">
          {caseStudies.map((study, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] } }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="card-base overflow-hidden"
            >
              {/* Case image banner */}
              <ImagePanel
                entry={images[study.imageId]}
                aspectClass="aspect-[16/9]"
                className="rounded-none shrink-0"
              />

              {/* Card body */}
              <div className="p-8 md:p-12">
                {/* Header */}
                <div className="mb-8 pb-8 border-b border-border">
                  <div className="leading-none select-none mb-2">
                    <span
                      className="font-mono font-black leading-none"
                      style={{
                        fontSize: "clamp(3rem, 5vw, 4.5rem)",
                        backgroundImage: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        opacity: 0.85,
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 leading-tight tracking-tight">{study.sector}</h2>
                  <span className="font-mono text-xs text-muted-foreground">{study.tag}</span>
                </div>

                {/* Engagement type */}
                <div className="mb-8">
                  <span className="text-eyebrow mb-2 block">Engagement</span>
                  <p className="font-medium text-primary text-sm">{study.engagement}</p>
                </div>

                {/* Client profile */}
                <div className="mb-10 pl-5 border-l-[2px] border-primary/30">
                  <span className="text-eyebrow mb-2 block">Client profile</span>
                  <p className="text-sm leading-relaxed text-muted-foreground">{study.profile}</p>
                </div>

                {/* Challenge */}
                <div className="mb-8">
                  <span className="text-eyebrow mb-2 block">The Challenge</span>
                  <p className="text-foreground font-semibold text-lg leading-snug mb-4">{study.challengeHeadline}</p>
                  <ul className="flex flex-col gap-2">
                    {study.challenges.map((c, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="shrink-0 rounded-full" style={{ width: "6px", height: "6px", marginTop: "7px", flexShrink: 0, background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }} />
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
                        <span className="shrink-0 rounded-full" style={{ width: "6px", height: "6px", marginTop: "7px", flexShrink: 0, background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }} />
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
                        <span className="shrink-0 rounded-full" style={{ width: "6px", height: "6px", marginTop: "7px", flexShrink: 0, background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }} />
                        <span className="text-foreground text-sm leading-relaxed">{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 py-8 mb-8 bg-[rgba(205,62,45,0.04)] rounded-lg border border-primary/10 px-6">
                  {study.metrics.map((m, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <span className="font-sans tabular-nums text-lg md:text-xl font-bold text-foreground leading-none">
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
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Cross-Case Proof Themes */}
      <section className="py-24 px-6 bg-[#f8f8f8] border-y border-border">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">PATTERNS ACROSS ENGAGEMENTS</span>
            <h2 className="heading-2 max-w-2xl">What every case has in common.</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {proofThemes.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: (idx % 2) * 0.06 }}
                className="p-6 rounded-xl border border-border bg-background flex flex-col gap-3 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:border-primary/35 hover:shadow-[0_10px_24px_rgba(0,0,0,0.09),0_3px_7px_rgba(0,0,0,0.05)] transition-[border-color,box-shadow]"
              >
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }} />
                  <h3 className="font-semibold text-foreground text-base">{t.theme}</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed pl-5">{t.detail}</p>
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
            <h2 className="heading-2 mb-6">A similar challenge?</h2>
            <p className="body-text text-muted-foreground mb-10 max-w-[480px] mx-auto">
              Tell us about your pipeline situation. We will be direct about whether our approach fits your business.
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
