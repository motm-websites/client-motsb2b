import { useState } from "react";
import { useParams } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CheckCircle, ArrowRight } from "lucide-react";
import { SEO } from "@/components/SEO";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import { ImagePanel } from "@/components/ImagePanel";
import { images } from "@/data/images";
import { SITE_URL } from "@/config/site";
import { useContactModal } from "@/hooks/useContactModal";

// ─── CASE STUDIES ─────────────────────────────────────────────────────────────

type CaseStudy = {
  id: string;
  sector: string;
  imageId: string;
  headline: string;
  metric: string;
  metricLabel: string;
  context: string;
  icp: string;
  channels: string;
  activity: string;
  qualification: string;
  outcome: string;
  outcomeFull: string;
};

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "epc",
    sector: "EPC & Environmental Services",
    imageId: "case-epc",
    headline: "From referral dependency to a structured B2B pipeline",
    metric: "127",
    metricLabel: "Qualified EPC conversations initiated",
    context: "An EPC and environmental services company had grown entirely through referrals and industry relationships. There was no structured outbound programme, no defined ICP, and no systematic follow-up process. Business development was founder-dependent — if the founder was not personally active, the pipeline stopped. When growth targets demanded more than relationships could deliver, they engaged MOTSB2B to build a repeatable outbound function.",
    icp: "EPC project managers, procurement heads, environmental and site engineers, and plant operations heads at industrial accounts — large manufacturing organisations, municipal infrastructure projects, and real estate developers commissioning effluent treatment, STP, and environmental compliance systems.",
    channels: "Multi-channel: structured calling for direct decision-maker engagement; personalised email sequences for asynchronous follow-up; LinkedIn for senior stakeholder reach. All three channels coordinated from a single CRM with shared contact history.",
    activity: "MOTSB2B built the target account universe from scratch — researching EPC project accounts, mapping relevant decision-makers by role and project stage, verifying contact details, and prioritising accounts by project pipeline fit. Outreach sequences were built with role-specific messaging calibrated to EPC procurement cycles. A 7-touchpoint follow-up system was deployed across all accounts.",
    qualification: "Prospects were qualified for active or upcoming project activity, decision-making authority over commissioning or procurement, and geographic and sector fit. Contacts confirmed to be at active project stage were escalated immediately; others were placed in a nurture sequence with touchpoints aligned to likely project timeline.",
    outcome: "127 qualified EPC conversations initiated",
    outcomeFull: "127 qualified EPC conversations initiated across the engagement. A 92% follow-up completion rate was maintained across the full prospect list — ensuring no active opportunity was lost to inconsistent follow-up. The client moved from zero structured pipeline to an ongoing outbound function with measurable, reportable activity.",
  },
  {
    id: "precision",
    sector: "Precision Component Manufacturing (MNC)",
    imageId: "case-precision-mfg",
    headline: "OEM decision-maker access and $2.5M+ qualified pipeline",
    metric: "$2.5M+",
    metricLabel: "Pipeline value built at engagement handoff",
    context: "A precision component manufacturer operating as an MNC needed to break into OEM supply chains and reach Tier-1 procurement contacts at automotive, industrial, and engineering manufacturers. Existing sales activity was largely reactive — responding to inbound enquiries and relying on exhibition contacts. There was no structured account targeting, no decision-maker mapping, and no outreach programme capable of penetrating closed MNC procurement ecosystems.",
    icp: "OEM procurement heads, production managers, quality leads, and engineering decision-makers at automotive manufacturers, Tier-1 industrial equipment manufacturers, and engineering OEMs across India. Priority on accounts with active sourcing or vendor qualification cycles in precision components.",
    channels: "LinkedIn and email as primary channels for initial senior-contact outreach and relationship establishment; structured calling for follow-up qualification and meeting conversion. ABM tracks deployed for highest-priority named accounts with coordinated multi-stakeholder engagement across procurement, engineering, and quality functions.",
    activity: "MOTSB2B built a segmented account universe across automotive OEM, industrial equipment, and engineering segments — with decision-maker mapping by role for each priority account. Personalised outreach sequences were deployed with capability-led messaging calibrated to procurement and engineering audiences. ABM sequences were run in parallel for a shortlist of high-value named accounts with multi-stakeholder coverage.",
    qualification: "Leads pre-qualified for buying authority (procurement or engineering influence over vendor selection), product fit (volume and specification requirements consistent with the client's capability), and active sourcing activity before handoff to the client's internal team.",
    outcome: "150+ qualified leads; $2.5M+ pipeline built",
    outcomeFull: "150+ qualified sales-ready leads generated and handed off to the client's internal team. Pipeline value at handoff was documented at $2.5M+. OEM buyers and Tier-1 procurement contacts — accounts previously inaccessible through referrals — were introduced through the structured outreach programme.",
  },
  {
    id: "automation",
    sector: "Industrial Automation",
    imageId: "case-automation",
    headline: "Enterprise ABM programme for a complex, multi-stakeholder market",
    metric: "Enterprise",
    metricLabel: "ABM programme delivered across named accounts",
    context: "An industrial automation company targeting large enterprise manufacturers required a structured Account-Based Marketing programme. Their solution involved significant capital investment, long evaluation cycles, and buying committees that typically included C-suite, operations, IT, and engineering stakeholders. Standard lead generation approaches — volume outreach to a broad contact list — were producing low-quality pipeline and poor conversion. A named-account, multi-stakeholder approach was required.",
    icp: "Operations directors, plant heads, CTO and CIO-level technology leadership, industrial engineering heads, and digital transformation sponsors at large industrial manufacturers with active automation, Industry 4.0, or operational efficiency initiatives. Named accounts selected for strategic fit, scale, and programme relevance.",
    channels: "LinkedIn as primary channel for C-suite and senior decision-maker outreach — credibility-first positioning before calling contact. Email sequences for multi-stakeholder engagement within named accounts. Calling for qualification and meeting conversion after initial engagement is established.",
    activity: "MOTSB2B built a priority named-account list from the client's total addressable market — screening for enterprise fit, automation readiness, and decision-making structure. Each account was mapped with 5–7 contacts across the buying committee. Coordinated, account-specific outreach sequences were deployed with messaging differentiated by stakeholder role. Engagement was tracked at the account level across all contacts simultaneously.",
    qualification: "Accounts qualified for enterprise fit, decision-making structure complexity (buying committee confirmed), and active or upcoming automation initiative. Contacts within accounts qualified for decision-making authority and engagement level before escalation to client.",
    outcome: "Enterprise ABM programme delivered",
    outcomeFull: "Enterprise ABM programme delivered across a structured named-account list. Multiple C-suite conversations initiated at targeted organisations. The programme established a repeatable ABM infrastructure — account selection methodology, decision-unit mapping process, and multi-stakeholder sequencing — that the client could operate and extend beyond the initial engagement.",
  },
  {
    id: "belts",
    sector: "Industrial Belt Manufacturing — Export",
    imageId: "case-belts",
    headline: "International buyer identification for a structured export programme",
    metric: "300+",
    metricLabel: "Companies researched; 120+ qualified buyers identified",
    context: "An industrial belt manufacturer with strong domestic operations wanted to develop an export programme but had no process for identifying international buyers. Previous export efforts were opportunistic — responding to inbound enquiries from overseas traders without any structured approach to market selection, buyer identification, or qualification. The company needed a research-led foundation: a verified universe of qualified importers and distributors in target geographies before direct outreach could begin.",
    icp: "Industrial product importers, distributors, and trading companies in target export geographies with active purchasing of V-belts, Poly-V belts, and related industrial power transmission components. Qualification criteria: volume capacity, product range compatibility, geographic market activity, and importation track record.",
    channels: "Email and LinkedIn for international outreach across multiple time zones. Research-led approach with primary focus on building a verified, qualified buyer list before any outreach commenced. Direct calling used selectively for follow-up on engaged contacts.",
    activity: "MOTSB2B conducted systematic research across target export geographies — identifying industrial product importers, regional distributors, and trading companies with relevant product category activity. Each account was screened against ICP criteria. Verified contact details for key decision-makers were built for all qualifying accounts. The result was a segmented, verified buyer list ready for immediate export outreach.",
    qualification: "Accounts qualified for product fit (industrial power transmission category), volume capacity (minimum import volume consistent with the client's MOQ and production capacity), geographic market activity (active importation from manufacturing source countries), and decision-maker access (verified importer or buying contact identified).",
    outcome: "300+ researched; 120+ qualified buyers",
    outcomeFull: "300+ international companies researched across target export geographies. 120+ qualified international buyers identified and delivered as a verified, segmented contact list ready for direct export outreach. The client moved from zero export pipeline structure to a researched, qualified, and actionable buyer universe — the foundation for a systematic international expansion programme.",
  },
  {
    id: "steel",
    sector: "Steel & Alloy Trading (MSME)",
    imageId: "case-steel",
    headline: "MSME sales transformation through structured outbound",
    metric: "70+",
    metricLabel: "New customers acquired; ~30% revenue growth",
    context: "A steel and alloy trading business operating in the MSME segment relied entirely on walk-in customers and personal referrals for new business. There was no outbound sales activity, no defined customer acquisition process, and no ability to grow beyond the founder's direct relationship network. Revenue was growing slowly, disproportionately dependent on a small number of existing accounts, and vulnerable to customer churn with no pipeline replacement mechanism.",
    icp: "MSME manufacturers, fabricators, construction contractors, and industrial buyers requiring regular steel and alloy supply — purchasing managers, production heads, and proprietors at small and mid-size industrial businesses within the target geography. Qualified for active steel and alloy consumption, purchasing authority, and proximity for supply logistics.",
    channels: "Structured outbound calling as the primary channel — direct decision-maker engagement appropriate for MSME buyer profiles in the steel trading segment. Email for follow-up and quotation communication. Field visit coordination for shortlisted high-value prospects after initial telephone qualification.",
    activity: "MOTSB2B built a target account list of MSME manufacturers, fabricators, and industrial buyers in the relevant geography — segmented by sector (engineering, construction, fabrication, automotive component) and estimated consumption profile. A structured calling and follow-up programme was deployed with disciplined cadence. Qualified prospects were handed to the client's team for commercial follow-up and conversion.",
    qualification: "Prospects qualified for active steel and alloy consumption (confirmed usage or purchase history in relevant grades), purchasing authority (proprietor, purchase manager, or production head with buying autonomy), geographic proximity for supply logistics, and near-term procurement intent (active buying rather than speculative interest).",
    outcome: "70+ new customers; ~30% revenue growth",
    outcomeFull: "70+ new customers acquired through the structured outbound programme. Approximately 30% revenue growth attributed to new customer additions from the engagement. The client moved from pure referral and walk-in dependency to a repeatable outbound function — with a defined account list, a qualification process, and a follow-up cadence that the team could maintain and extend independently.",
  },
];

// ─── MODEL COMPARISON ─────────────────────────────────────────────────────────

type CompTable = {
  title: string;
  intro: string;
  headers: string[];
  rows: string[][];
  guidance: string;
};

const COMP_TABLES: CompTable[] = [
  {
    title: "In-House Sales Team vs MOTSB2B",
    intro: "Hiring an internal sales team and engaging a specialist B2B sales execution partner both produce pipeline — but the cost structure, ramp-up timeline, and operational flexibility are fundamentally different.",
    headers: ["Attribute", "MOTSB2B", "In-House Sales Team"],
    rows: [
      ["Ramp-up time", "2–4 weeks to first outreach", "3–6 months to hire, onboard, and train"],
      ["Cost model", "Engagement fee, aligned to output", "Fixed salary plus benefits and overhead"],
      ["ICP discipline", "Research-first, validated before outreach begins", "Dependent on individual hire's judgement and experience"],
      ["Follow-up system", "7+ touchpoint structured cadence, managed and tracked", "Person-dependent — inconsistent without senior oversight"],
      ["Scalability", "Scale up or down without headcount changes", "Requires hire or restructure for each change in scope"],
      ["Reporting", "Weekly dashboards; pipeline and activity fully visible", "Variable — often minimal without dedicated ops support"],
      ["Industrial expertise", "Sector-native; industrial B2B is our only domain", "Role-specific only; dependent on individual background"],
      ["Risk on departure", "None — function continues regardless of team changes", "Pipeline knowledge leaves with the salesperson"],
    ],
    guidance: "MOTSB2B is the right choice when you need structured pipeline quickly without the risk, cost, or time of a senior hire. In-house makes sense when you have a proven pipeline model and need someone to execute a defined process at scale — typically as a second or third step after pipeline structure is established.",
  },
  {
    title: "B2B Lead Generation vs Appointment Setting",
    intro: "Lead generation and appointment setting address different points in the same pipeline. Understanding the distinction helps you know which approach, or which combination, matches your current situation.",
    headers: ["Attribute", "B2B Lead Generation", "B2B Appointment Setting"],
    rows: [
      ["Primary output", "Qualified prospect data and engaged, expressed-interest contact", "Confirmed meeting with a pre-qualified decision-maker"],
      ["Pipeline stage", "Top-of-funnel — awareness and initial interest", "Mid-funnel — interest converted to conversation"],
      ["Your team's role", "Receives qualified leads for follow-up and nurture", "Receives pre-qualified meetings ready to convert"],
      ["Effort type", "Research-intensive; broad outreach across the addressable market", "Qualification-intensive; focused on reaching and converting decision-makers"],
      ["Best fit", "Building pipeline from scratch; entering a new market or segment", "Existing outbound running, but not enough qualified meetings reaching the sales team"],
      ["Output quality", "Broad pipeline with varying levels of qualification", "High qualification — meeting is with the right person at the right stage"],
    ],
    guidance: "Start with lead generation if you have no structured outbound and need to understand your market and build a prospect universe. Move to appointment setting when you have a defined ICP and a sales team ready to convert meetings — but the volume or quality of incoming conversations is insufficient.",
  },
  {
    title: "Account-Based Marketing (ABM) vs B2B Lead Generation",
    intro: "ABM and lead generation are not interchangeable — they serve different market situations, deal profiles, and sales cycle structures. Many industrial companies need both running in parallel.",
    headers: ["Attribute", "Account-Based Marketing (ABM)", "B2B Lead Generation"],
    rows: [
      ["Targeting logic", "Named accounts selected for strategic fit — typically 20–100 priority targets", "Broad ICP-fit accounts across the total addressable market"],
      ["Volume", "Low account volume; deep per-account engagement", "High volume; breadth of market coverage"],
      ["Engagement depth", "Multi-stakeholder, multi-touch, personalised per account and role", "Single or multi-contact; message-driven outreach at scale"],
      ["Buying cycle fit", "Long-cycle, high-value, complex enterprise deals with buying committees", "Shorter cycles; volume pipeline for transactional or mid-market segments"],
      ["Cost per opportunity", "Higher per-account investment; lower number of opportunities", "Lower per-contact cost; larger volume of opportunities"],
      ["Right for", "Enterprise and premium segment; accounts where one deal justifies significant investment", "Market penetration; pipeline velocity; new segment or geography entry"],
    ],
    guidance: "ABM is the right approach when each deal is high-value, the buying process involves multiple stakeholders, and you cannot afford to lose named accounts to competitors. Lead generation is right when you need pipeline velocity across a broad market. The most effective programmes run both: ABM for the top tier of named accounts, lead generation for broader market coverage.",
  },
  {
    title: "Cold Calling vs Email vs LinkedIn Outreach",
    intro: "Each outreach channel has distinct strengths, limitations, and best-fit scenarios. Relying on a single channel creates gaps. Multi-channel programmes that coordinate all three produce significantly better results than any channel used in isolation.",
    headers: ["Attribute", "Cold Calling", "Email Outreach", "LinkedIn Outreach"],
    rows: [
      ["Decision-maker reach", "Highest for operational and floor-level contacts; limited by gatekeepers at senior levels", "Moderate; deliverability and sender reputation are primary constraints", "High for senior contacts; message lands with no gatekeeper"],
      ["Response pattern", "Immediate or not at all — no delayed engagement", "24–72 hour typical window; async fits busy buyers", "24–96 hours; slower but senior-contact accessible"],
      ["Scalability", "Limited by calling capacity and time zones", "High; automated sequences at scale", "Moderate; constrained by connection and InMail limits"],
      ["Credibility signal", "Dependent on caller quality and script; no pre-established trust", "Dependent on message personalisation and domain reputation", "Profile and company credibility visible before any response — buyer can vet the sender"],
      ["Gatekeeper risk", "High — frequently screened at reception or PA level", "Low — lands in inbox directly", "Very low — no gatekeeper between sender and recipient"],
      ["Best use", "Qualification and follow-up after initial contact is established; relationship deepening", "Initial outreach; nurture sequences; content-driven engagement", "Initial senior-contact outreach; ABM; brand and credibility signalling"],
    ],
    guidance: "MOTSB2B does not rely on a single channel. Every engagement runs calling, email, and LinkedIn as a coordinated system — with each channel playing its specific role in the outreach sequence. Cold calling alone produces low connection rates with senior buyers. Email alone is easily ignored or filtered. LinkedIn alone is too slow for volume pipeline. The combination, sequenced and tracked, produces the 7+ touchpoints that industrial buying cycles require.",
  },
];

// ─── Case Study card ──────────────────────────────────────────────────────────

function CaseCard({ cs, open, onToggle }: {
  cs: CaseStudy; open: boolean; onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-white overflow-hidden card-premium"
    >
      {/* Summary row */}
      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-0">
        <div className="h-52 lg:h-full min-h-[200px] shrink-0">
          <ImagePanel entry={images[cs.imageId]} aspectClass="h-full w-full" loading="lazy" />
        </div>
        <div className="p-7 lg:p-9 flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary bg-[rgba(205,62,45,0.08)] border border-primary/15 px-2.5 py-1 rounded-md">{cs.sector}</span>
            <div className="mt-5 text-[clamp(2.2rem,4vw,3rem)] font-bold leading-none tabular-nums" style={{ backgroundImage: "linear-gradient(135deg,#cd3e2d 30%,#e26c49 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {cs.metric}
            </div>
            <p className="text-sm font-semibold text-foreground mt-1 mb-3">{cs.metricLabel}</p>
            <h3 className="font-sans font-semibold text-foreground text-base leading-snug max-w-md">{cs.headline}</h3>
          </div>
          <button
            onClick={onToggle}
            className="mt-6 self-start flex items-center gap-2 text-sm font-semibold text-primary hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
            aria-expanded={open}
          >
            {open ? "Hide detail" : "Read full case"}
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>

      {/* Expanded detail */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border"
          >
            <div className="p-7 lg:p-9">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {[
                  { label: "CONTEXT", text: cs.context },
                  { label: "IDEAL CUSTOMER PROFILE (ICP)", text: cs.icp },
                  { label: "CHANNELS USED", text: cs.channels },
                  { label: "ACTIVITY SUMMARY", text: cs.activity },
                  { label: "QUALIFICATION APPROACH", text: cs.qualification },
                ].map((block, i) => (
                  <div key={i} className={block.label === "CONTEXT" ? "lg:col-span-2" : ""}>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9a9a9a] block mb-3">{block.label}</span>
                    <p className="text-[#3a3a3a] text-sm leading-relaxed">{block.text}</p>
                  </div>
                ))}
              </div>
              {/* Outcome highlight */}
              <div className="mt-8 rounded-xl p-6 border" style={{ background: "rgba(205,62,45,0.04)", borderColor: "rgba(205,62,45,0.12)" }}>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary block mb-3">COMMERCIAL OUTCOME</span>
                <p className="text-[#2a2a2a] text-sm leading-relaxed font-medium">{cs.outcomeFull}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Comparison table block ────────────────────────────────────────────────────

function CompTableBlock({ table, idx }: { table: CompTable; idx: number }) {
  const colCount = table.headers.length;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: idx * 0.04 }}
      className="mb-20 last:mb-0"
    >
      <span className="text-eyebrow mb-4 block">COMPARISON {String(idx + 1).padStart(2, "0")}</span>
      <MaskedHeading className="heading-2 mb-4 max-w-2xl">{table.title}</MaskedHeading>
      <p className="text-[#3a3a3a] text-base leading-relaxed max-w-3xl mb-8">{table.intro}</p>

      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-sm" role="table">
          <thead>
            <tr style={{ background: "#0e0e0e" }}>
              {table.headers.map((h, hi) => (
                <th key={hi} className={`text-left px-6 py-4 ${hi === 0 ? "w-[26%]" : ""}`}>
                  {hi === 0 ? (
                    <span className="text-white/40 text-xs font-semibold uppercase tracking-wider">{h}</span>
                  ) : hi === 1 ? (
                    <span className="text-base font-bold" style={{ backgroundImage: "linear-gradient(135deg,#cd3e2d 30%,#e26c49 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{h}</span>
                  ) : (
                    <span className="text-white/55 font-semibold text-sm">{h}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, ri) => (
              <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-[#fafafa]"}>
                {row.map((cell, ci) => (
                  <td key={ci} className={`px-6 py-4 align-top ${ci === 0 ? "font-semibold text-foreground" : ci === 1 ? "text-[#cd3e2d] font-medium" : "text-[#5a5a5a]"}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Which is right for you */}
      <div className="mt-6 rounded-xl border border-border p-6 flex items-start gap-4 bg-[#f7f6f4]">
        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9a9a9a] block mb-2">WHICH IS RIGHT FOR YOU?</span>
          <p className="text-[#3a3a3a] text-sm leading-relaxed">{table.guidance}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Route dispatcher ─────────────────────────────────────────────────────────

export function ResourcesPage() {
  const { openContactModal } = useContactModal();
  const { slug } = useParams<{ slug: string }>();

  if (slug === "insights") {
    if (typeof window !== "undefined") window.location.replace("/insights");
    return null;
  }

  if (slug === "model-comparison") {
    const modelSchema = {
      "@type": "WebPage",
      name: "MOTSB2B vs Alternatives — B2B Sales Model Comparison",
      description: "How MOTSB2B compares to in-house sales teams, marketing agencies, and different sales approaches for B2B lead generation in industrial and manufacturing markets.",
      url: `${SITE_URL}/resources/model-comparison`,
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE_URL}/resources/model-comparison` },
          { "@type": "ListItem", position: 3, name: "Model Comparison", item: `${SITE_URL}/resources/model-comparison` },
        ],
      },
    };

    return (
      <>
        <SEO
          title="B2B Sales Model Comparison: In-House vs MOTSB2B vs Agency"
          description="Compare in-house sales, MOTSB2B, and traditional agencies across cost, control, expertise, execution, and scalability to choose the right B2B sales model."
          canonical="/resources/model-comparison"
          jsonLd={modelSchema}
          fullTitle
        />

        <section className="relative pt-28 pb-16 px-6 border-b border-border overflow-hidden" style={{ background: "#0e0e0e" }}>
          <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 55% 65% at 0% 50%, rgba(205,62,45,0.09) 0%, transparent 60%)" }} aria-hidden="true" />
          <div className="relative max-w-[1280px] mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
              <span className="text-eyebrow-white mb-4 block">RESOURCES</span>
              <h1 className="font-sans font-bold text-white text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] mb-5" style={{ letterSpacing: "-0.025em" }}>
                Framework comparisons for B2B sales decisions.
              </h1>
              <p className="text-white/55 text-lg max-w-[54ch]">
                Four comparison frameworks — approach vs approach — to help you choose the right method, partner model, or channel mix for your business situation. No pricing figures. Framework logic only.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 px-6">
          <div className="max-w-[1280px] mx-auto">
            {COMP_TABLES.map((table, idx) => (
              <CompTableBlock key={idx} table={table} idx={idx} />
            ))}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mt-16 rounded-2xl p-10 text-center border border-border" style={{ background: "#f7f6f4" }}>
              <MaskedHeading className="heading-2 mb-4">Ready to discuss which approach fits your situation?</MaskedHeading>
              <p className="text-[#3a3a3a] text-base mb-8 max-w-[44ch] mx-auto">Tell us about your business and your pipeline situation. We will be direct about the right approach.</p>
              <MagneticWrapper>
                <button type="button" onClick={() => openContactModal()} className="btn-primary">Book a strategy consultation →</button>
              </MagneticWrapper>
            </motion.div>
          </div>
        </section>
      </>
    );
  }

  // Default: case-studies
  const [openId, setOpenId] = useState<string | null>(null);

  const caseStudiesSchema = {
    "@type": "ItemList",
    name: "MOTSB2B Client Case Studies",
    description: "Real outcomes from MOTSB2B B2B sales execution engagements across Indian industrial sectors.",
    url: `${SITE_URL}/resources/case-studies`,
    numberOfItems: CASE_STUDIES.length,
    itemListElement: CASE_STUDIES.map((cs, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Article",
        headline: cs.headline,
        description: cs.outcomeFull,
        about: { "@type": "Organization", name: cs.sector },
        publisher: { "@type": "Organization", name: "MOTSB2B" },
      },
    })),
  };

  return (
    <>
      <SEO
        title="Case Studies — Real B2B Pipeline Results"
        description="Explore real MOTSB2B case studies showing how businesses generate qualified B2B leads, reach decision-makers, and build stronger sales pipelines."
        canonical="/resources/case-studies"
        jsonLd={caseStudiesSchema}
      />

      <section className="relative pt-28 pb-16 px-6 border-b border-border overflow-hidden" style={{ background: "#0e0e0e" }}>
        <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 55% 65% at 0% 50%, rgba(205,62,45,0.09) 0%, transparent 60%)" }} aria-hidden="true" />
        <div className="relative max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
            <span className="text-eyebrow-white mb-4 block">CASE STUDIES</span>
            <h1 className="font-sans font-bold text-white text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] mb-5" style={{ letterSpacing: "-0.025em" }}>
              Real results from real engagements.
            </h1>
            <p className="text-white/55 text-lg max-w-[54ch]">
              Five B2B pipeline engagements across Indian industrial sectors — with exact metrics, no invented numbers, and the full context of what was done and why it worked.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="border-b border-border py-4 px-6 bg-white overflow-x-auto">
        <div className="max-w-[1280px] mx-auto flex items-center gap-6 md:gap-10 flex-nowrap justify-start md:justify-center">
          {["EPC & Environmental", "Precision Manufacturing MNC", "Industrial Automation", "Industrial Belt Export", "Steel & Alloy Trading"].map((b, i) => (
            <div key={i} className="flex items-center gap-2 shrink-0">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: "linear-gradient(135deg,#cd3e2d,#e26c49)" }} />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3a3a3a] whitespace-nowrap">{b}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="py-24 px-6">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-6">
          {CASE_STUDIES.map((cs) => (
            <CaseCard
              key={cs.id}
              cs={cs}
              open={openId === cs.id}
              onToggle={() => setOpenId(openId === cs.id ? null : cs.id)}
            />
          ))}
        </div>
      </section>

      <section className="py-20 px-6 border-t border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[720px] mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}>
            <MaskedHeading className="heading-2 mb-5">Ready to build your own case study?</MaskedHeading>
            <p className="text-[#3a3a3a] text-base leading-relaxed mb-8 max-w-[44ch] mx-auto">Tell us about your business and the buyers you need to reach. We will be direct about how we can help.</p>
            <MagneticWrapper>
              <button type="button" onClick={() => openContactModal()} className="btn-primary">Discuss your growth situation →</button>
            </MagneticWrapper>
          </motion.div>
        </div>
      </section>
    </>
  );
}
