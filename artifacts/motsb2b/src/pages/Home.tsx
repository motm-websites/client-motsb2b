import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ImagePanel } from "@/components/ImagePanel";
import { images } from "@/data/images";
import { useLeadCapture } from "@/hooks/useLeadCapture";
import { SEO } from "@/components/SEO";
import { DiagnosisEngine } from "@/components/DiagnosisEngine";

// ─── Data ────────────────────────────────────────────────────────────────────

const targetProfiles = [
  {
    title: "Industrial Manufacturers",
    desc: "Engineering, precision manufacturing, and process-industry companies with strong delivery capabilities but no structured business development system.",
  },
  {
    title: "Referral-Dependent Businesses",
    desc: "Companies where 80–100% of new business comes through personal relationships and referrals — with no proactive pipeline development.",
  },
  {
    title: "Founder-Led Sales Organisations",
    desc: "Businesses where the owner spends 4+ hours per day on sales activity — a model that cannot scale without a system to replace the dependency.",
  },
  {
    title: "Companies Losing Deals to Follow-Up Failure",
    desc: "Organisations where opportunities are consistently lost not through poor product fit but through absent or inconsistent follow-up discipline.",
  },
  {
    title: "Exporters Without an International Pipeline",
    desc: "Manufacturers seeking to identify qualified importers, distributors, and OEM buyers internationally — with no current outreach infrastructure.",
  },
];

const problems = [
  {
    q: "No consistent lead generation system",
    a: "Growth depends entirely on referrals, personal networks, and the goodwill of existing clients. When those dry up — through relationship changes, competitor moves, or market shifts — the pipeline empties with no alternative in place.",
  },
  {
    q: "Weak or absent follow-up discipline",
    a: "Industrial buying decisions take months. Most prospects need 7 or more touchpoints before they engage seriously. Without a structured follow-up system, opportunities are lost to competitors who stay visible while you stay silent.",
  },
  {
    q: "Wrong targeting — wrong companies, wrong contacts",
    a: "Outreach is reaching procurement assistants instead of heads of purchase. The account list is based on who is familiar, not who fits. Time and resource are spent on accounts that will never convert.",
  },
  {
    q: "No visibility into pipeline stages or opportunity value",
    a: "There is no reliable view of how many opportunities are active, what stage they are at, what actions are outstanding, or what revenue can be expected next quarter. Forecasting is guesswork.",
  },
  {
    q: "No structured sales approach or process documentation",
    a: "Sales activity is person-dependent: when a key salesperson leaves, the relationship and the pipeline leave with them. There is no repeatable system that survives personnel changes.",
  },
];

const features = [
  {
    id: "targeting",
    imageId: "service-b2b-lead-gen",
    title: "Target Customer Identification",
    desc: "Build a precise ICP, map the account universe, and identify the right companies, industries, and decision-makers — before any outreach begins. Most industrial outreach fails because it starts with the wrong list.",
    link: "/services",
  },
  {
    id: "abm",
    imageId: "service-abm",
    title: "Account-Based Marketing",
    desc: "Named-account outreach with decision-unit mapping, personalised messaging, and multi-stakeholder engagement. For enterprise and premium-segment clients where brand alignment and stakeholder precision matter.",
    link: "/services",
  },
  {
    id: "outreach",
    imageId: "service-inside-sales",
    title: "360° B2B Outreach",
    desc: "Calling, email, LinkedIn, WhatsApp, and field visits — coordinated across channels with consistent cadences. Multi-touch, multi-channel, multi-stakeholder. Not a single email blast.",
    link: "/services",
  },
  {
    id: "followup",
    imageId: "service-outbound-sales",
    title: "Follow-Up & Lead Nurturing",
    desc: "Seven or more touchpoints per prospect, managed across a 6–18 month industrial sales cycle. Disciplined follow-up is where most industrial deals are won or lost — we run the system so you do not have to.",
    link: "/services",
  },
  {
    id: "visibility",
    imageId: "service-pipeline-mgmt",
    title: "Pipeline Management & Visibility",
    desc: "CRM setup, opportunity-stage tracking, and weekly dashboards — so leadership always knows what is in the pipeline, what is stalling, and what actions are outstanding. Growth requires measurement.",
    link: "/services",
  },
];

const abmSteps = [
  {
    n: "01",
    title: "Ideal Customer Identification",
    desc: "Define the precise account profile — industry, size, geography, buyer maturity, and technical fit — that makes a target worth pursuing.",
  },
  {
    n: "02",
    title: "Target Decision-Makers",
    desc: "Map the decision-making unit: procurement heads, plant managers, engineering leads, C-suite, and finance — whoever controls the purchase.",
  },
  {
    n: "03",
    title: "Stakeholder Engagement",
    desc: "Reach each stakeholder with account-specific, role-relevant messaging — not generic outreach. Premium brands require premium positioning.",
  },
  {
    n: "04",
    title: "Multi-Channel Communication",
    desc: "Coordinate engagement across calling, email, LinkedIn, WhatsApp, and field visits — sustained over the full decision cycle.",
  },
];

const howItWorks = [
  {
    n: "01",
    title: "Understanding Your Business",
    desc: "We map your product, your market, your competitive position, and your current sales motion. The plan starts with understanding what is actually happening — not with a generic template.",
  },
  {
    n: "02",
    title: "Defining the Right Direction",
    desc: "ICP definition, account universe build, channel strategy, and KPI framework. We align on what qualified pipeline looks like for your business before we start any outreach.",
  },
  {
    n: "03",
    title: "Executing Across the Market",
    desc: "Research, outreach, follow-up, qualification, and appointment setting — executed by a cross-functional team across all relevant channels. We run the pipeline development function.",
  },
  {
    n: "04",
    title: "Continuous Improvement",
    desc: "Weekly dashboards, pipeline reviews, and feedback loops. What is working gets doubled down. What is not gets changed. We are accountable to outcomes, not activity.",
  },
];

const teamRoles = [
  {
    role: "Market Research",
    desc: "Account universe building, ICP validation, importer identification, decision-maker research, and market intelligence.",
  },
  {
    role: "Outreach & Tele-Sales",
    desc: "Disciplined calling and follow-up execution — 7+ touchpoints per prospect, managed across the full sales cycle.",
  },
  {
    role: "Email & LinkedIn",
    desc: "Personalised, domain-credible messaging at scale — coordinated with calling and CRM for a unified multi-channel engagement.",
  },
  {
    role: "ABM Specialists",
    desc: "Named-account strategy, decision-unit mapping, and enterprise-level outreach for premium and high-value segments.",
  },
  {
    role: "Coordinators & Supervisors",
    desc: "Campaign coordination, reporting systems, KPI tracking, and management oversight — the infrastructure behind every engagement.",
  },
];

const whyUs = [
  {
    stat: "140+",
    label: "Businesses Supported",
    detail: "Across EPC, precision manufacturing, automation, export, trading, and industrial services.",
  },
  {
    stat: "100+",
    label: "Team Members",
    detail: "A cross-functional team — not a single freelancer. Researchers, tele-sales, email, LinkedIn, and coordinators.",
  },
  {
    stat: "B2B Only",
    label: "Industrial Specialist",
    detail: "We operate exclusively in engineering, manufacturing, and industrial B2B. Domain depth is not optional.",
  },
  {
    stat: "Full Cycle",
    label: "Strategy + Execution",
    detail: "Research, targeting, outreach, follow-up, qualification, and pipeline management — in one engagement.",
  },
];

const caseStudyPreviews = [
  {
    imageId: "case-epc",
    sector: "EPC & Environmental Services",
    tag: "ETP/STP Turnkey Projects",
    headline: "Moved from 100% referral dependency to a systematic pipeline with 127 new decision-maker conversations and 92% follow-up rate.",
  },
  {
    imageId: "case-precision-mfg",
    sector: "Precision Component Manufacturing",
    tag: "OEM Supply · MNC",
    headline: "2×–3× revenue growth, 80% increase in decision-maker access, and 60% wider OEM reach over the engagement period.",
  },
  {
    imageId: "case-automation",
    sector: "Industrial Automation",
    tag: "Enterprise ABM",
    headline: "150+ sales-ready leads, 85% C-suite engagement, 95% qualification rate, and $2.5M+ pipeline value built.",
  },
];

const clientOutcomes = [
  {
    sector: "Steel & Alloy Trading",
    outcome:
      "Owner involvement in day-to-day sales reduced by 75%. Revenue became predictable. 70+ new customers onboarded and repeat orders increased by 45% — through process and discipline, not additional headcount.",
  },
  {
    sector: "Industrial Belt Manufacturing & Export",
    outcome:
      "Built an international pipeline from zero — 120+ qualified importers identified, 60+ conversations initiated, and 20–30% annual growth sustained over three years of engagement. MOTM operated as an extension of the internal export team.",
  },
  {
    sector: "EPC & Environmental Services",
    outcome:
      "Pipeline visibility went from none to 100%. Follow-up rate of 92% across all open opportunities. Leadership could, for the first time, see opportunity value, stage, and next actions across the entire pipeline.",
  },
];

const blogPreviews = [
  {
    imageId: "post-referral-pipelines",
    slug: "why-referral-only-pipelines-are-a-silent-liability",
    tag: "PIPELINE",
    time: "6 min",
    title: "Why Referral-Only Pipelines Are a Silent Liability",
    excerpt: "Most industrial companies do not know they have a pipeline problem until they need growth.",
  },
  {
    imageId: "post-icp-problem",
    slug: "the-icp-problem-in-industrial-sales",
    tag: "STRATEGY",
    time: "5 min",
    title: "The ICP Problem in Industrial Sales",
    excerpt: "A precise ICP is the difference between a 30% and a 70% conversion rate on proposals.",
  },
  {
    imageId: "post-sales-team-structure",
    slug: "how-to-structure-a-b2b-sales-team-for-an-engineering-company",
    tag: "SALES ORGANISATION",
    time: "8 min",
    title: "How to Structure a B2B Sales Team for an Engineering Company",
    excerpt: "When to hire your first salesperson and how to set targets that produce pipeline, not just activity.",
  },
];

// ─── Accordion ───────────────────────────────────────────────────────────────

function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col gap-0">
      {items.map((item, idx) => (
        <div key={idx} className="border-b border-border last:border-b-0">
          <button
            onClick={() => setOpen(open === idx ? null : idx)}
            className="w-full flex items-center justify-between gap-6 py-6 text-left"
          >
            <span className="font-sans font-semibold text-foreground text-lg md:text-xl">{item.q}</span>
            <span
              className={`shrink-0 w-6 h-6 rounded-full border border-border flex items-center justify-center text-primary transition-transform duration-200 ${open === idx ? "rotate-45" : ""}`}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === idx && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="pb-6 text-sm text-muted-foreground leading-relaxed max-w-3xl">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

// ─── Feature Tabs ─────────────────────────────────────────────────────────────

function FeatureTabs() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex flex-col md:flex-row gap-0 border border-border rounded-[var(--radius)] overflow-hidden">
      {/* Tab list */}
      <div className="flex flex-row md:flex-col md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-border overflow-x-auto md:overflow-x-visible">
        {features.map((f, idx) => (
          <button
            key={f.id}
            onClick={() => setActive(idx)}
            className={`px-5 py-4 text-left text-sm font-medium transition-colors shrink-0 border-r md:border-r-0 md:border-b border-border last:border-0 ${
              active === idx
                ? "bg-[rgba(205,62,45,0.10)] text-primary border-r-2 md:border-r-0 md:border-l-2 border-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-[rgba(0,0,0,0.04)]"
            }`}
          >
            <span className="font-mono text-xs text-primary block mb-1">{String(idx + 1).padStart(2, "0")}</span>
            {f.title}
          </button>
        ))}
      </div>
      {/* Content */}
      <div className="flex-1 bg-card overflow-hidden flex flex-col lg:flex-row">
        <div className="flex-1 p-8 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <span className="font-mono text-xs text-primary mb-4 block">
                {String(active + 1).padStart(2, "0")} — {features[active].id.toUpperCase()}
              </span>
              <h3 className="text-2xl md:text-3xl font-sans font-semibold text-foreground mb-5">
                {features[active].title}
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed mb-8 max-w-[50ch]">
                {features[active].desc}
              </p>
              <Link href={features[active].link} className="btn-secondary !px-5 !py-2.5 !text-sm">
                Explore this service →
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
        {/* Service image — desktop only */}
        <div className="hidden lg:block lg:w-72 xl:w-80 shrink-0 border-l border-border">
          <AnimatePresence mode="wait">
            <motion.div
              key={`img-${active}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <ImagePanel
                entry={images[features[active].imageId]}
                aspectClass="h-full w-full"
                className="rounded-none"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

// Each word and how long it stays on screen before advancing (ms)
const ROTATING_WORDS = ["predictable", "qualified", "measurable", "engineered", "compounding", "MOTSB2B"];
const WORD_HOLD_MS =   [2000,          2000,        2000,          2000,          2000,           3800];

export function Home() {
  const [wordIdx, setWordIdx] = useState(0);

  // setTimeout-chain so the brand-name landing holds longer before the loop restarts
  useEffect(() => {
    const t = setTimeout(
      () => setWordIdx((i) => (i + 1) % ROTATING_WORDS.length),
      WORD_HOLD_MS[wordIdx],
    );
    return () => clearTimeout(t);
  }, [wordIdx]);

  return (
    <div className="flex flex-col w-full">
      <SEO
        title="MOTSB2B — B2B Growth & Sales Execution for Indian Industrial Businesses"
        description="MOTSB2B helps Indian engineering, manufacturing, and industrial B2B businesses build qualified pipelines beyond referrals — strategy, ICP targeting, and sales execution in one engagement."
        canonical="/"
        fullTitle
      />

      {/* ── 1. HERO ── */}
      <section className="relative w-full overflow-hidden -mt-20 min-h-screen flex flex-col">
        {/* Full-bleed background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-poster.webp')" }}
          aria-hidden="true"
        />
        {/* Dark gradient scrim — uniform centre-weighted for centered hero */}
        <div className="absolute inset-0 bg-black/58" aria-hidden="true" />
        {/* Bottom fade into page background */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/60 to-transparent" aria-hidden="true" />

        {/* Content — flex-1 + flex col justify-center keeps hero content vertically centred within the viewport */}
        <div className="relative z-10 flex-1 flex flex-col justify-center w-full px-6 pt-24 pb-16">
          <div className="max-w-5xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* All hero content centered */}
              <div className="text-center">
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/60 mb-6 block">
                  B2B GROWTH &amp; SALES EXECUTION
                </span>

                {/* ── Hero heading: vitiv.ai pattern ── */}
                <h1 className="mb-7">
                  {/* Lead-in — secondary, sets up the big word */}
                  <span className="block text-xl md:text-2xl font-normal text-white/65 mb-2 leading-snug">
                    We build B2B pipelines that are
                  </span>

                  {/* Rotating word — fixed-height container; word is absolute so nothing shifts */}
                  <span
                    className="block relative"
                    style={{ height: "clamp(3.2rem, 6.9vw, 6.3rem)" }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={ROTATING_WORDS[wordIdx]}
                        initial={{ opacity: 0, y: "0.35em" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "-0.2em" }}
                        transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 flex items-center justify-center font-bold leading-none"
                        style={{
                          fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
                          backgroundImage: "linear-gradient(135deg, #e8341c 10%, #ff5e2e 55%, #ff8c38 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                          filter: "drop-shadow(0 0 32px rgba(232,52,28,0.35))",
                        }}
                      >
                        {ROTATING_WORDS[wordIdx]}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </h1>

                <p className="text-base md:text-lg text-white/72 leading-relaxed mb-9 max-w-[540px] mx-auto">
                  MOTSB2B combines market research, decision-maker targeting, multi-channel outreach, and disciplined pipeline management into one embedded growth system — built exclusively for engineering and industrial B2B companies in India.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link href="/contact" className="btn-primary">
                    Get Your B2B Growth Plan
                  </Link>
                  <Link
                    href="/contact?source=strategy"
                    className="inline-flex items-center justify-center px-6 py-[13px] rounded-xl font-medium text-white/90 border border-white/30 hover:bg-white/10 hover:border-white/55 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Book a Strategy Call →
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. SOCIAL PROOF BAR ── */}
      <section
        className="w-full border-y border-border"
        style={{ background: "linear-gradient(135deg, #f9f8f5 0%, #f4f2ed 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
          {[
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-primary">
                  <path d="M10 2L12.4 7.6H18L13.5 11.2L15.1 17L10 13.6L4.9 17L6.5 11.2L2 7.6H7.6L10 2Z" fill="currentColor"/>
                </svg>
              ),
              label: "Strategy + Execution Partner",
              detail: "Research, outreach, follow-up, and pipeline — in one engagement",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-primary">
                  <rect x="2" y="2" width="7" height="7" rx="1.5" fill="currentColor"/>
                  <rect x="11" y="2" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.5"/>
                  <rect x="2" y="11" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.5"/>
                  <rect x="11" y="11" width="7" height="7" rx="1.5" fill="currentColor"/>
                </svg>
              ),
              label: "140+ Businesses Supported",
              detail: "Across EPC, manufacturing, automation, export, and trading",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-primary">
                  <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M6 10h8M10 6v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              ),
              label: "Omnichannel Growth Support",
              detail: "Calling · Email · LinkedIn · WhatsApp · Field visits",
            },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-4 px-6 py-4 sm:py-2">
              <div className="shrink-0 mt-0.5">{item.icon}</div>
              <div>
                <p className="font-sans font-semibold text-foreground text-sm">{item.label}</p>
                <p className="text-muted-foreground text-xs mt-0.5 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. TARGET AUDIENCE ── */}
      <section
        className="py-16 md:py-24 px-6"
        style={{ background: "radial-gradient(ellipse 60% 55% at 98% 8%, rgba(205,62,45,0.055) 0%, transparent 62%), #ffffff" }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">WHO THIS IS FOR</span>
            <h2 className="heading-2 max-w-xl">Built for industrial businesses that need more than leads.</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {targetProfiles.map((p, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="rounded-2xl border border-border bg-card p-8 shadow-[0_2px_8px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.04)] hover:border-primary/40 hover:shadow-[0_14px_36px_rgba(0,0,0,0.11),0_4px_10px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow]"
              >
                <span className="font-mono text-xs font-bold text-primary mb-4 block">{String(idx + 1).padStart(2, "0")}</span>
                <h3 className="font-sans font-semibold text-2xl text-foreground mb-4">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. PROBLEM ── */}
      <section
        className="py-16 md:py-24 px-6 border-y border-border"
        style={{ background: "linear-gradient(150deg, #f8f7f4 0%, #f3f1eb 100%)" }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">THE PROBLEM</span>
            <h2 className="heading-2">Why most industrial businesses struggle to grow.</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Accordion items={problems} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-12"
          >
            <Link href="/contact" className="btn-primary">
              Get Your B2B Growth Plan
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── 5. FEATURES / SERVICES ── */}
      <section
        className="py-16 md:py-24 px-6"
        style={{ background: "linear-gradient(175deg, #ffffff 0%, #faf8f5 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">WHAT WE DO</span>
            <h2 className="heading-2">A growth partner that understands and executes.</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <FeatureTabs />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-8"
          >
            <Link href="/services" className="text-primary text-sm font-medium hover:underline">
              View all 10 services →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── 6. ABM ── */}
      <section
        className="py-16 md:py-24 px-6 border-y border-border"
        style={{ background: "radial-gradient(ellipse 60% 55% at 98% 50%, rgba(6,106,171,0.055) 0%, transparent 62%), linear-gradient(145deg, #f8f7f3 0%, #f4f2ed 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">ACCOUNT-BASED MARKETING</span>
            <h2 className="heading-2 max-w-xl">Reaching the customers that actually matter.</h2>
            <p className="mt-4 text-muted-foreground text-base leading-relaxed max-w-[55ch]">
              Volume outreach does not work for premium industrial products. ABM targets the right accounts with the right message at the right stakeholder — before your competitor does.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {abmSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-2xl border border-border bg-background p-7 shadow-[0_2px_8px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.04)] hover:border-primary/40 hover:shadow-[0_14px_36px_rgba(0,0,0,0.11),0_4px_10px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow]"
              >
                <span className="font-mono text-2xl font-bold text-gradient-accent block mb-4">{step.n}</span>
                <h3 className="font-sans font-semibold text-foreground text-xl mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. HOW IT WORKS ── */}
      <section
        className="py-16 md:py-24 px-6"
        style={{ background: "linear-gradient(145deg, #ffffff 0%, #faf7f4 55%, #fdf9f7 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">THE PROCESS</span>
            <h2 className="heading-2">How we work with you.</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {howItWorks.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-2xl border border-border bg-card p-8 shadow-[0_2px_8px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.04)] hover:border-primary/40 hover:shadow-[0_14px_36px_rgba(0,0,0,0.11),0_4px_10px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow]"
              >
                <span className="font-mono text-3xl font-bold text-gradient-accent block mb-5">{step.n}</span>
                <h3 className="font-sans font-semibold text-foreground text-2xl mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. TEAM OVERVIEW ── */}
      <section
        className="py-16 md:py-24 px-6 border-y border-border"
        style={{ background: "radial-gradient(ellipse 55% 50% at 4% 95%, rgba(205,62,45,0.05) 0%, transparent 58%), linear-gradient(135deg, #f9f8f5 0%, #f4f2ed 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <span className="text-eyebrow mb-4 block">THE TEAM</span>
            <h2 className="heading-2 mb-6">A team that works like your internal growth engine.</h2>
            <p className="text-muted-foreground text-base leading-relaxed max-w-[60ch] mb-16">
              100+ team members embedded as a cross-functional growth function — not a single freelancer, not an agency account manager. Researchers, tele-sales, email marketers, LinkedIn specialists, campaign coordinators, and supervisors, working as an extension of your team.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamRoles.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="rounded-2xl border border-border bg-background p-7 shadow-[0_2px_8px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.04)] hover:border-primary/40 hover:shadow-[0_14px_36px_rgba(0,0,0,0.11),0_4px_10px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow]"
              >
                <h3 className="font-sans font-semibold text-foreground text-xl mb-3">{t.role}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. WHY US ── */}
      <section
        className="py-16 md:py-24 px-6"
        style={{ background: "radial-gradient(ellipse 65% 60% at 0% 50%, rgba(205,62,45,0.065) 0%, transparent 64%), #ffffff" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">WHY MOTSB2B</span>
            <h2 className="heading-2">Specialist, accountable, embedded.</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {whyUs.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-2xl border border-border bg-card p-8 shadow-[0_2px_8px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.04)] hover:border-primary/40 hover:shadow-[0_14px_36px_rgba(0,0,0,0.11),0_4px_10px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow]"
              >
                <span className="font-sans font-bold text-3xl text-gradient-accent block mb-2">{item.stat}</span>
                <span className="font-sans font-semibold text-foreground text-base block mb-3">{item.label}</span>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </div>
          <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="border-l-2 border-primary pl-8 py-2"
          >
            <p className="text-foreground text-lg md:text-xl font-medium leading-relaxed max-w-3xl">
              "Precision over volume. Qualified opportunities, decision-maker access, and account fit — prioritised over raw lead counts. We measure our work by what progresses, not what we send."
            </p>
            <cite className="not-italic text-muted-foreground text-sm mt-4 block">— MOTSB2B operating principle</cite>
          </motion.blockquote>
        </div>
      </section>

      {/* ── 10. TEAM DETAIL ── */}
      <section
        className="py-16 md:py-24 px-6 border-y border-border"
        style={{ background: "linear-gradient(140deg, #f9f8f5 0%, #f3f1eb 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">EMBEDDED TEAM MODEL</span>
            <h2 className="heading-2">An embedded team focused on sustainable growth.</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {[
              { name: "Engineering", sub: "Domain knowledge & technical credibility" },
              { name: "Market Research", sub: "Account intelligence & ICP validation" },
              { name: "Digital & Email", sub: "Multi-channel campaign execution" },
              { name: "Outreach", sub: "Calling, WhatsApp & follow-up cadences" },
              { name: "ABM", sub: "Named-account strategy & enterprise outreach" },
            ].map((team, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                whileHover={{ y: -3, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="rounded-xl border border-border bg-background p-6 text-center shadow-[0_1px_5px_rgba(0,0,0,0.04)] hover:border-primary/40 hover:shadow-[0_12px_28px_rgba(0,0,0,0.10),0_3px_8px_rgba(0,0,0,0.05)] transition-[border-color,box-shadow]"
              >
                <div className="w-10 h-10 rounded-full bg-[rgba(205,62,45,0.12)] border border-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="font-mono text-primary text-xs font-bold">{String(idx + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-sans font-semibold text-foreground text-base mb-2">{team.name}</h3>
                <p className="text-muted-foreground text-xs leading-snug">{team.sub}</p>
              </motion.div>
            ))}
          </div>
          <Link href="/about" className="btn-secondary inline-flex">
            About our team →
          </Link>
        </div>
      </section>

      {/* ── 11. CLIENT OUTCOMES ── */}
      <section
        className="py-16 md:py-24 px-6"
        style={{ background: "radial-gradient(ellipse 60% 55% at 100% 50%, rgba(6,106,171,0.05) 0%, transparent 60%), #fefefe" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">CLIENT OUTCOMES</span>
            <h2 className="heading-2">What businesses report after working with MOTSB2B.</h2>
          </motion.div>
          <div className="flex flex-col gap-6">
            {clientOutcomes.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-2xl border border-border bg-card p-8 md:p-10 shadow-[0_2px_8px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.04)] hover:border-primary/40 hover:shadow-[0_14px_36px_rgba(0,0,0,0.11),0_4px_10px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow]"
              >
                <span className="text-eyebrow text-primary mb-4 block">{item.sector}</span>
                <p className="text-foreground text-base md:text-lg leading-relaxed">{item.outcome}</p>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-10"
          >
            <Link href="/work" className="text-primary text-sm font-medium hover:underline">
              Read the full case studies →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── 11b. PIPELINE DIAGNOSIS ── */}
      <section
        className="border-t border-border"
        style={{ background: "linear-gradient(180deg, #faf9f7 0%, #f6f4f0 100%)" }}
      >
        <DiagnosisEngine />
      </section>

      {/* ── 12. CASE STUDIES ── */}
      <section
        className="py-16 md:py-24 px-6 border-y border-border"
        style={{ background: "linear-gradient(155deg, #f8f7f4 0%, #f3f0ea 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">CASE STUDIES</span>
            <h2 className="heading-2">How we help engineering &amp; industrial businesses grow.</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {caseStudyPreviews.map((cs, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-2xl border border-border bg-background flex flex-col shadow-[0_2px_8px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.04)] hover:border-primary/40 hover:shadow-[0_14px_36px_rgba(0,0,0,0.11),0_4px_10px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow] overflow-hidden"
              >
                <ImagePanel
                  entry={images[cs.imageId]}
                  aspectClass="aspect-video"
                  className="rounded-none shrink-0"
                />
                <div className="p-8 flex flex-col flex-1">
                  <span className="font-mono text-xs font-bold text-primary mb-2">{String(idx + 1).padStart(2, "0")}</span>
                  <h3 className="font-sans font-semibold text-foreground text-2xl mb-1">{cs.sector}</h3>
                  <span className="font-mono text-xs text-muted-foreground mb-5">{cs.tag}</span>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">{cs.headline}</p>
                  <Link href="/work" className="text-primary text-sm font-medium hover:underline inline-flex items-center gap-1">
                    View case study →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <Link href="/work" className="btn-secondary inline-flex">
            View all case studies →
          </Link>
        </div>
      </section>

      {/* ── 13. BLOG PREVIEW ── */}
      <section
        className="py-16 md:py-24 px-6"
        style={{ background: "radial-gradient(ellipse 50% 45% at 4% 100%, rgba(205,62,45,0.045) 0%, transparent 58%), linear-gradient(165deg, #ffffff 0%, #faf8f5 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
          >
            <div>
              <span className="text-eyebrow mb-4 block">INSIGHTS</span>
              <h2 className="heading-2">Industrial insights &amp; innovations.</h2>
            </div>
            <Link href="/insights" className="text-primary text-sm font-medium hover:underline shrink-0">
              View all →
            </Link>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPreviews.map((post, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-2xl border border-border bg-card flex flex-col shadow-[0_2px_8px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.04)] hover:border-primary/40 hover:shadow-[0_14px_36px_rgba(0,0,0,0.11),0_4px_10px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow] overflow-hidden group"
              >
                <Link href={`/insights/${post.slug}`} className="block shrink-0">
                  <ImagePanel
                    entry={images[post.imageId]}
                    aspectClass="aspect-video"
                    className="rounded-none"
                  />
                </Link>
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs text-primary">{post.tag}</span>
                    <span className="font-mono text-xs text-muted-foreground">{post.time} read</span>
                  </div>
                  <Link href={`/insights/${post.slug}`}>
                    <h3 className="font-sans font-semibold text-foreground text-xl mb-3 leading-snug group-hover:text-primary transition-colors">{post.title}</h3>
                  </Link>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{post.excerpt}</p>
                  <Link href={`/insights/${post.slug}`} className="text-primary text-sm font-medium hover:underline inline-flex items-center gap-1">
                    Read more →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 14. CONTACT WIDGET ── */}
      <section
        className="pt-16 md:pt-20 pb-12 md:pb-16 px-6 border-t border-border"
        style={{ background: "radial-gradient(ellipse 55% 65% at 0% 50%, rgba(205,62,45,0.07) 0%, transparent 58%), linear-gradient(145deg, #fefefe 0%, #fdf8f5 50%, #fef5f2 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-eyebrow mb-4 block">REACH OUT & CONNECT</span>
              <h2 className="heading-2 mb-6">Ready to build a real pipeline?</h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-10 max-w-[50ch]">
                Tell us about your business. We will be direct about whether and how we can help — no pitch, no generic proposal.
              </p>
              <div className="flex flex-col gap-5 text-sm">
                <div>
                  <span className="text-eyebrow mb-1.5 block">OFFICE</span>
                  <address className="not-italic text-foreground leading-relaxed">
                    Beside Mahindra Showroom, First Floor<br />
                    Reality Warehousing Pvt Ltd<br />
                    Gat No.-1337/1, Pune-Nagar Road<br />
                    Wagholi, Pune – 412207
                  </address>
                </div>
                <div>
                  <span className="text-eyebrow mb-1.5 block">PARENT ENTITY</span>
                  <a href="https://motm.tech" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors font-medium">
                    MOTM Technologies (motm.tech)
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right — quick contact form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <QuickContactForm />
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}

// ─── Quick Contact Form ───────────────────────────────────────────────────────

function QuickContactForm() {
  const { isLoading, isSuccess, isError, errorMsg, submit } = useLeadCapture();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [challenge, setChallenge] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submit({ name, email, company, message: challenge });
  };

  if (isSuccess) {
    return (
      <div className="rounded-2xl border border-border bg-background p-10 text-center flex flex-col items-center justify-center h-full">
        <div className="w-14 h-14 bg-[rgba(205,62,45,0.12)] rounded-full flex items-center justify-center mb-6">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="font-sans font-semibold text-xl mb-3">Message received.</h3>
        <p className="text-muted-foreground text-sm max-w-[32ch] text-center leading-relaxed">
          We will review your submission and respond within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-background p-8 flex flex-col gap-5"
    >
      {isError && (
        <div role="alert" className="p-3 bg-red-50 border border-red-200 rounded-md text-xs text-red-700">
          {errorMsg}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="qc-name" className="text-xs font-medium text-foreground">Name</label>
          <input
            type="text" id="qc-name" required autoComplete="name"
            value={name} onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="bg-card border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="qc-company" className="text-xs font-medium text-foreground">Company</label>
          <input
            type="text" id="qc-company" required autoComplete="organization"
            value={company} onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className="bg-card border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="qc-email" className="text-xs font-medium text-foreground">Work email</label>
        <input
          type="email" id="qc-email" required autoComplete="email"
          value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="bg-card border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="qc-challenge" className="text-xs font-medium text-foreground">Primary challenge</label>
        <textarea
          id="qc-challenge" required rows={4}
          value={challenge} onChange={(e) => setChallenge(e.target.value)}
          placeholder="Where is your pipeline stalling?"
          className="bg-card border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all resize-y"
        />
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? "Sending…" : "Submit"}
        </button>
        <Link href="/contact" className="text-primary text-xs font-medium hover:underline text-center sm:text-left">
          Full enquiry form →
        </Link>
      </div>
      <p className="text-xs text-muted-foreground">No pitch. Direct response within 48 hours.</p>
    </form>
  );
}
