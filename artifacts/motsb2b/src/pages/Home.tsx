import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useInView, useMotionValue, useTransform, useScroll } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { Link } from "wouter";
import { Building2, Network, User, Target as TargetIcon, Globe2 } from "lucide-react";
import { ImagePanel } from "@/components/ImagePanel";
import { images } from "@/data/images";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import { useLeadCapture } from "@/hooks/useLeadCapture";
import { SEO } from "@/components/SEO";
import { DiagnosisEngine } from "@/components/DiagnosisEngine";

// ─── Data ────────────────────────────────────────────────────────────────────

const targetProfiles = [
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "Industrial Manufacturers",
    desc: "Engineering, precision manufacturing, and process-industry companies with strong delivery capabilities but no structured business development system.",
  },
  {
    icon: <Network className="w-6 h-6" />,
    title: "Referral-Dependent Businesses",
    desc: "Companies where 80–100% of new business comes through personal relationships and referrals — with no proactive pipeline development.",
  },
  {
    icon: <User className="w-6 h-6" />,
    title: "Founder-Led Sales Organisations",
    desc: "Businesses where the owner spends 4+ hours per day on sales activity — a model that cannot scale without a system to replace the dependency.",
  },
  {
    icon: <TargetIcon className="w-6 h-6" />,
    title: "Companies Losing Deals to Follow-Up Failure",
    desc: "Organisations where opportunities are consistently lost not through poor product fit but through absent or inconsistent follow-up discipline.",
  },
  {
    icon: <Globe2 className="w-6 h-6" />,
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
    imageId: "service-market-research",
    title: "Ideal Customer Identification",
    desc: "Define the precise account profile — industry, size, geography, buyer maturity, and technical fit — that makes a target worth pursuing.",
  },
  {
    n: "02",
    imageId: "service-abm",
    title: "Target Decision-Makers",
    desc: "Map the decision-making unit: procurement heads, plant managers, engineering leads, C-suite, and finance — whoever controls the purchase.",
  },
  {
    n: "03",
    imageId: "service-inside-sales",
    title: "Stakeholder Engagement",
    desc: "Reach each stakeholder with account-specific, role-relevant messaging — not generic outreach. Premium brands require premium positioning.",
  },
  {
    n: "04",
    imageId: "service-outbound-sales",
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

const caseMetrics = [
  {
    imageId: "case-epc",
    sector: "EPC & Environmental Services",
    chip: "ETP / STP Turnkey",
    keyMetric: "127",
    metricLabel: "new decision-maker conversations",
    support: "92% follow-up rate maintained. Pipeline visibility from zero to 100%.",
  },
  {
    imageId: "case-precision-mfg",
    sector: "Precision Component Manufacturing",
    chip: "OEM Supply · MNC",
    keyMetric: "2×–3×",
    metricLabel: "revenue growth over the engagement",
    support: "80% increase in decision-maker access. 60% wider OEM reach.",
  },
  {
    imageId: "case-automation",
    sector: "Industrial Automation",
    chip: "Enterprise ABM",
    keyMetric: "$2.5M+",
    metricLabel: "qualified pipeline value built",
    support: "150+ sales-ready leads. 85% C-suite engagement. 95% qualification rate.",
  },
  {
    imageId: "case-belts",
    sector: "Industrial Belt Manufacturing & Export",
    chip: "International Expansion",
    keyMetric: "120+",
    metricLabel: "qualified importers identified",
    support: "300+ accounts researched. 60+ conversations initiated. 20–30% annual growth sustained over 3 years.",
  },
  {
    imageId: "case-steel",
    sector: "Steel & Alloy Trading",
    chip: "MSME B2B",
    keyMetric: "70+",
    metricLabel: "new customers onboarded",
    support: "Owner sales time reduced by 75%. Repeat orders increased by 45%.",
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

const INDUSTRY_TAGS = [
  "EPC & Environmental Services",
  "Precision Manufacturing",
  "Industrial Automation",
  "Belt Manufacturing & Export",
  "Steel & Alloy Trading",
  "Engineering Products",
  "Machinery & Capital Equipment",
  "B2B Technology",
  "Professional Services",
  "Process Industry",
  "Industrial IoT",
  "Chemical & Specialty",
];

// ─── Rotating word data ───────────────────────────────────────────────────────

const ROTATING_WORDS = ["predictable", "qualified", "measurable", "engineered", "compounding", "MOTSB2B"];
const WORD_HOLD_MS =   [2000,          2000,        2000,          2000,          2000,           3800];

// ─── CountUp ─────────────────────────────────────────────────────────────────

function CountUp({ end, suffix = "", className = "" }: { end: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let startTs: number;
    const duration = 1800;
    function step(ts: number) {
      if (!startTs) startTs = ts;
      const p = Math.min((ts - startTs) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * end));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [isInView, end]);

  return (
    <span ref={ref} className={className}>
      {value}{suffix}
    </span>
  );
}

// ─── GradientOrbs ────────────────────────────────────────────────────────────

function GradientOrbs({ variant = "warm" }: { variant?: "warm" | "cool" }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        className="absolute orb-drift-1"
        style={{
          width: "clamp(320px,50vw,680px)",
          height: "clamp(320px,50vw,680px)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(205,62,45,0.17) 0%, transparent 65%)",
          filter: "blur(90px)",
          top: "-15%",
          left: variant === "warm" ? "20%" : "-10%",
        }}
      />
      <div
        className="absolute orb-drift-2"
        style={{
          width: "clamp(240px,38vw,520px)",
          height: "clamp(240px,38vw,520px)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(226,108,73,0.13) 0%, transparent 70%)",
          filter: "blur(110px)",
          bottom: "0%",
          right: variant === "warm" ? "5%" : "20%",
        }}
      />
      <div
        className="absolute orb-drift-3"
        style={{
          width: "clamp(180px,28vw,380px)",
          height: "clamp(180px,28vw,380px)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,94,46,0.09) 0%, transparent 70%)",
          filter: "blur(80px)",
          top: "40%",
          left: variant === "warm" ? "-5%" : "60%",
        }}
      />
    </div>
  );
}

// ─── IndustryMarquees ─────────────────────────────────────────────────────────

function IndustryMarquees() {
  const doubled = [...INDUSTRY_TAGS, ...INDUSTRY_TAGS];
  const reversed = [...INDUSTRY_TAGS.slice(6), ...INDUSTRY_TAGS.slice(0, 6), ...INDUSTRY_TAGS.slice(6), ...INDUSTRY_TAGS.slice(0, 6)];
  return (
    <div className="overflow-hidden select-none pointer-events-none py-5" aria-hidden="true">
      <div className="flex gap-10 marquee-l w-max mb-3">
        {doubled.map((tag, i) => (
          <span key={i} className="text-white/28 text-sm font-medium whitespace-nowrap">
            {tag}
            <span className="text-white/12 mx-4">·</span>
          </span>
        ))}
      </div>
      <div className="flex gap-10 marquee-r w-max">
        {reversed.map((tag, i) => (
          <span key={i} className="text-white/18 text-xs font-medium whitespace-nowrap">
            {tag}
            <span className="text-white/10 mx-3">—</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── PipelineTelemetry ────────────────────────────────────────────────────────

function PipelineTelemetry({ mouseX, mouseY }: { mouseX: MotionValue<number>; mouseY: MotionValue<number> }) {
  const [activeStage, setActiveStage] = useState(0);
  const panelX = useTransform(mouseX, [-800, 800], [-10, 10]);
  const panelY = useTransform(mouseY, [-600, 600], [-8, 8]);

  useEffect(() => {
    const t = setInterval(() => setActiveStage((i) => (i + 1) % 4), 2400);
    return () => clearInterval(t);
  }, []);

  const stages = [
    { label: "Accounts Researched", value: "300+", color: "#ff8c38" },
    { label: "Qualified Conversations", value: "120+", color: "#ff5e2e" },
    { label: "Meetings Delivered", value: "127", color: "#e8341c" },
    { label: "Pipeline Built", value: "$2.5M+", color: "#cd3e2d" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="w-[260px] shrink-0 rounded-2xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.12)",
        x: panelX,
        y: panelY,
      }}
    >
      {/* Header */}
      <div className="px-5 pt-4 pb-3 border-b border-white/10">
        <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-white/45 mb-0.5">
          Pipeline Telemetry
        </div>
        <div className="text-[11px] text-white/28">B2B growth outcomes · verified</div>
      </div>

      {/* Funnel stages */}
      <div className="px-5 py-3">
        {stages.map((stage, idx) => {
          const isActive = idx === activeStage;
          return (
            <div key={idx} className="flex items-center justify-between py-2.5 border-b border-white/[0.07] last:border-0">
              <div className="flex items-center gap-3">
                <span
                  className="shrink-0 rounded-full transition-all duration-500"
                  style={{
                    width: isActive ? "8px" : "6px",
                    height: isActive ? "8px" : "6px",
                    background: isActive ? stage.color : "rgba(255,255,255,0.18)",
                    boxShadow: isActive ? `0 0 10px ${stage.color}80` : "none",
                  }}
                />
                <span className="text-white/55 text-[11px] leading-snug">{stage.label}</span>
              </div>
              <span
                className="font-semibold text-[12px] tabular-nums transition-colors duration-500"
                style={{ color: isActive ? stage.color : "rgba(255,255,255,0.7)" }}
              >
                {stage.value}
              </span>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-5 py-3 flex items-center gap-2 border-t border-white/[0.07]">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
        <span className="text-white/30 text-[10px]">LIVE · Updated monthly</span>
      </div>
    </motion.div>
  );
}

// ─── Accordion ───────────────────────────────────────────────────────────────

function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col gap-0">
      {items.map((item, idx) => (
        <div key={idx} className="relative border-b border-border last:border-b-0 pl-5">
          {/* Red gradient left rule — appears when open */}
          <motion.div
            className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full origin-top"
            style={{ background: "linear-gradient(180deg, #cd3e2d 30%, #e26c49 100%)" }}
            initial={false}
            animate={{ scaleY: open === idx ? 1 : 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          />
          <button
            onClick={() => setOpen(open === idx ? null : idx)}
            className="w-full flex items-center justify-between gap-6 py-6 text-left"
          >
            <span className="font-sans font-semibold text-foreground text-lg md:text-xl">{item.q}</span>
            <span
              className={`shrink-0 w-6 h-6 rounded-full border border-border flex items-center justify-center text-primary transition-transform duration-200 ${open === idx ? "rotate-45 border-primary/40 bg-[rgba(205,62,45,0.06)]" : ""}`}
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
                transition={{ duration: 0.28, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="pb-6 text-[#3a3a3a] text-base leading-relaxed max-w-3xl">{item.a}</p>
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
    <div className="flex flex-col md:flex-row gap-0 border border-border rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
      {/* Tab list */}
      <div className="flex flex-row md:flex-col md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-border overflow-x-auto md:overflow-x-visible">
        {features.map((f, idx) => (
          <button
            key={f.id}
            onClick={() => setActive(idx)}
            className={`relative px-5 py-4 text-left text-sm font-medium transition-colors shrink-0 border-r md:border-r-0 md:border-b border-border last:border-0 ${
              active === idx
                ? "text-[#cd3e2d] bg-[rgba(205,62,45,0.06)]"
                : "text-muted-foreground hover:text-foreground hover:bg-[rgba(0,0,0,0.03)]"
            }`}
          >
            {/* Active indicator */}
            {active === idx && (
              <span
                className="absolute left-0 top-0 bottom-0 w-[3px] md:right-0 md:left-auto md:top-0 md:bottom-0 md:w-[3px] rounded-full hidden md:block"
                style={{ background: "linear-gradient(180deg, #cd3e2d 30%, #e26c49 100%)" }}
              />
            )}
            <span className="font-mono text-[10px] text-primary block mb-1 opacity-70">
              {String(idx + 1).padStart(2, "0")}
            </span>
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
              <span className="font-mono text-[10px] text-primary mb-4 block uppercase tracking-widest opacity-70">
                {String(active + 1).padStart(2, "0")} — {features[active].id.toUpperCase()}
              </span>
              <h3 className="text-2xl md:text-3xl font-sans font-semibold text-foreground mb-5 leading-snug">
                {features[active].title}
              </h3>
              <p className="text-[#3a3a3a] text-base leading-relaxed mb-8 max-w-[50ch]">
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

// ─── ProcessTimeline ──────────────────────────────────────────────────────────

function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: "-80px" });

  return (
    <div ref={ref}>
      {/* Desktop horizontal */}
      <div className="hidden md:flex items-start relative pt-2">
        {/* Gradient connector line — sits behind nodes */}
        <div className="absolute top-[20px] left-[calc(100%/8)] right-[calc(100%/8)] h-[2px]">
          <motion.div
            className="h-full w-full origin-left"
            style={{ background: "linear-gradient(90deg, #cd3e2d 0%, #e26c49 55%, #ff8c38 100%)" }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.4, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        {howItWorks.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 + idx * 0.14 }}
            className="flex-1 flex flex-col items-center text-center px-4"
          >
            {/* Node with pulse */}
            <motion.div
              className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center mb-6 shrink-0"
              style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 80%)" }}
              animate={
                isInView
                  ? {
                      boxShadow: [
                        "0 0 0 0 rgba(205,62,45,0.45)",
                        "0 0 0 12px rgba(205,62,45,0)",
                        "0 0 0 0 rgba(205,62,45,0)",
                      ],
                    }
                  : {}
              }
              transition={{
                duration: 2.2,
                delay: 1.2 + idx * 0.45,
                repeat: Infinity,
                repeatDelay: 2.5,
              }}
            >
              <span className="text-white font-bold text-xs">{step.n}</span>
            </motion.div>
            <h3 className="font-sans font-semibold text-foreground text-lg mb-3 leading-snug">
              {step.title}
            </h3>
            <p className="text-[#3a3a3a] text-sm leading-relaxed max-w-[22ch]">{step.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Mobile vertical */}
      <div className="flex md:hidden flex-col gap-0">
        {howItWorks.map((step, idx) => (
          <div key={idx} className="flex gap-5">
            <div className="flex flex-col items-center">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 80%)" }}
              >
                <span className="text-white font-bold text-xs">{step.n}</span>
              </div>
              {idx < howItWorks.length - 1 && (
                <div
                  className="w-[2px] flex-1 min-h-[32px] my-1"
                  style={{
                    background: "linear-gradient(to bottom, #e26c49 0%, rgba(226,108,73,0.08) 100%)",
                  }}
                />
              )}
            </div>
            <div className="pb-8 pt-1.5 flex-1">
              <h3 className="font-sans font-semibold text-foreground text-lg mb-2">{step.title}</h3>
              <p className="text-[#3a3a3a] text-sm leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ABM Parallax Row ─────────────────────────────────────────────────────────

function ABMParallaxRow({ step, idx, isEven }: { step: typeof abmSteps[0]; idx: number; isEven: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.4], [1.12, 1]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className={`relative py-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center group ${isEven ? "" : "lg:[&>*:first-child]:order-2"}`}
    >
      {/* Hover accent line */}
      <div
        className="absolute top-0 left-0 w-full h-[1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "linear-gradient(90deg, #cd3e2d 0%, #e26c49 60%, transparent 100%)" }}
      />

      {/* Parallax image */}
      <div className="rounded-2xl overflow-hidden shadow-[0_8px_36px_rgba(0,0,0,0.12)] aspect-[4/3]">
        <motion.div style={{ y: imgY, scale: imgScale }} className="w-full h-[120%] -mt-[10%]">
          <ImagePanel
            entry={images[step.imageId]}
            aspectClass="aspect-[4/3]"
            className="rounded-none h-full w-full"
          />
        </motion.div>
      </div>

      {/* Content */}
      <div>
        <div
          className="text-[clamp(3.5rem,6vw,5.5rem)] font-bold leading-none mb-5 tabular-nums"
          style={{
            backgroundImage: "linear-gradient(135deg, #cd3e2d 20%, #e26c49 70%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            opacity: 0.22,
          }}
        >
          {step.n}
        </div>
        <h3 className="font-sans font-bold text-foreground text-2xl md:text-3xl mb-4 leading-snug">
          {step.title}
        </h3>
        <p className="text-[#3a3a3a] text-base leading-relaxed">{step.desc}</p>
      </div>
    </motion.div>
  );
}

// ─── Parallax Card Image ──────────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ParallaxCardImage({ entry, aspectClass }: { entry: any; aspectClass: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.4], [1.08, 1]);

  return (
    <div ref={ref} className={`overflow-hidden ${aspectClass} shrink-0`}>
      <motion.div style={{ y, scale: imgScale }} className="w-full h-[116%] -mt-[8%]">
        <ImagePanel
          entry={entry}
          aspectClass={aspectClass}
          className="rounded-none h-full w-full group-hover:scale-[1.03] transition-transform duration-500"
        />
      </motion.div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export function Home() {
  const [wordIdx, setWordIdx] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const t = setTimeout(
      () => setWordIdx((i) => (i + 1) % ROTATING_WORDS.length),
      WORD_HOLD_MS[wordIdx],
    );
    return () => clearTimeout(t);
  }, [wordIdx]);

  const handleHeroMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left - rect.width / 2);
      mouseY.set(e.clientY - rect.top - rect.height / 2);
    },
    [mouseX, mouseY],
  );

  return (
    <div className="flex flex-col w-full">
      <SEO
        title="MOTSB2B — B2B Growth & Sales Execution for Indian Industrial Businesses"
        description="MOTSB2B helps Indian engineering, manufacturing, and industrial B2B businesses build qualified pipelines beyond referrals — strategy, ICP targeting, and sales execution in one engagement."
        canonical="/"
        fullTitle
      />

      {/* ════════════════════════════════════════════════════
          1. HERO — layout / copy UNCHANGED per constraint
             ADD: ambient orbs behind + desktop telemetry panel
          ════════════════════════════════════════════════════ */}
      <section
        className="relative w-full overflow-hidden -mt-20 min-h-screen flex flex-col"
        onMouseMove={handleHeroMouseMove}
      >
        {/* Full-bleed background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-poster.webp')" }}
          aria-hidden="true"
        />
        {/* Dark scrim */}
        <div className="absolute inset-0 bg-black/58" aria-hidden="true" />
        {/* Ambient gradient orbs — behind everything */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute orb-drift-1"
            style={{
              width: "clamp(300px,40vw,580px)",
              height: "clamp(300px,40vw,580px)",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(205,62,45,0.20) 0%, transparent 65%)",
              filter: "blur(80px)",
              top: "-10%",
              left: "25%",
            }}
          />
          <div
            className="absolute orb-drift-2"
            style={{
              width: "clamp(200px,30vw,440px)",
              height: "clamp(200px,30vw,440px)",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(226,108,73,0.15) 0%, transparent 70%)",
              filter: "blur(100px)",
              bottom: "5%",
              right: "10%",
            }}
          />
        </div>
        {/* Bottom fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/60 to-transparent"
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center w-full px-6 pt-24 pb-16">
          <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row items-center lg:items-center gap-12 lg:gap-16">

            {/* Left — hero copy (centered on mobile, left on desktop) */}
            <div className="flex-1 w-full">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* All hero content centered */}
                <div className="text-center lg:text-left">
                  <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/60 mb-6 block">
                    B2B GROWTH &amp; SALES EXECUTION
                  </span>

                  {/* ── Hero heading: vitiv.ai pattern ── */}
                  <h1 className="mb-7">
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
                          className="absolute inset-0 flex items-center lg:justify-start justify-center font-bold leading-none"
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

                  <p className="text-base md:text-lg text-white/72 leading-relaxed mb-9 max-w-[540px] mx-auto lg:mx-0">
                    MOTSB2B combines market research, decision-maker targeting, multi-channel outreach, and disciplined pipeline management into one embedded growth system — built exclusively for engineering and industrial B2B companies in India.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                    <MagneticWrapper>
                      <Link href="/contact" className="btn-primary">
                        Get Your B2B Growth Plan
                      </Link>
                    </MagneticWrapper>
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

            {/* Right — Desktop-only pipeline telemetry panel */}
            <div className="hidden lg:flex shrink-0">
              <PipelineTelemetry mouseX={mouseX} mouseY={mouseY} />
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          2. STAT BAND — near-black moment block
          ════════════════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden" style={{ background: "#0e0e0e" }}>
        {/* Blueprint grid + dot field */}
        <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
        <div className="absolute inset-0 dot-field opacity-35" aria-hidden="true" />
        {/* Faint red wash */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 0% 100%, rgba(205,62,45,0.07) 0%, transparent 60%), radial-gradient(ellipse 40% 50% at 100% 0%, rgba(226,108,73,0.05) 0%, transparent 55%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 pt-16 pb-8">
          {/* 4 large stats — overflow-visible so nothing clips at any breakpoint */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/[0.07] rounded-2xl overflow-hidden mb-0">
            {([
              { kind: "num", value: 140, suffix: "+", label: "Businesses Supported", detail: "EPC, manufacturing, automation, export, trading" },
              { kind: "num", value: 100, suffix: "+", label: "Team Members", detail: "Researchers, outreach, email, LinkedIn, coordinators" },
              { kind: "text", top: "B2B", bottom: "Only", label: "Industrial Specialist", detail: "Exclusively engineering & industrial B2B" },
              { kind: "text", top: "Full", bottom: "Cycle", label: "Strategy + Execution", detail: "Research through pipeline management" },
            ] as Array<
              | { kind: "num"; value: number; suffix: string; label: string; detail: string }
              | { kind: "text"; top: string; bottom: string; label: string; detail: string }
            >).map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-[#0e0e0e] px-5 py-7 sm:px-7 sm:py-9 border-r border-b border-white/[0.06] [&:nth-child(2)]:border-r lg:[&:nth-child(2)]:border-r [&:nth-child(3)]:border-b-0 [&:nth-child(4)]:border-r-0 [&:nth-child(4)]:border-b-0 lg:[&:nth-child(3)]:border-r lg:[&:nth-child(4)]:border-r-0"
              >
                {stat.kind === "num" ? (
                  <div
                    className="font-bold leading-none mb-2 tabular-nums"
                    style={{
                      fontSize: "clamp(2.1rem, 4vw, 3.8rem)",
                      backgroundImage: "linear-gradient(135deg, #e8341c 10%, #ff5e2e 55%, #ff8c38 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                ) : (
                  <div className="leading-none mb-2">
                    <div
                      className="font-bold"
                      style={{
                        fontSize: "clamp(2rem, 3.8vw, 3.6rem)",
                        backgroundImage: "linear-gradient(135deg, #e8341c 10%, #ff5e2e 55%, #ff8c38 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {stat.top}
                    </div>
                    <div
                      className="font-semibold"
                      style={{
                        fontSize: "clamp(1.1rem, 2.2vw, 2rem)",
                        backgroundImage: "linear-gradient(135deg, #e8341c 10%, #ff5e2e 55%, #ff8c38 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        opacity: 0.8,
                      }}
                    >
                      {stat.bottom}
                    </div>
                  </div>
                )}
                <div className="text-white font-semibold text-base sm:text-lg mb-1 leading-snug">{stat.label}</div>
                <div className="text-white/38 text-xs sm:text-sm leading-snug">{stat.detail}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Industry marquees */}
        <div className="relative z-10 border-t border-white/[0.06]">
          <IndustryMarquees />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          3. WHO THIS IS FOR — editorial asymmetric
          ════════════════════════════════════════════════════ */}
      <section
        className="py-24 px-6"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 100% 8%, rgba(205,62,45,0.05) 0%, transparent 60%), #ffffff",
        }}
      >
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-14"
          >
            <span className="text-eyebrow mb-4 block">WHO THIS IS FOR</span>
            <MaskedHeading className="heading-2 max-w-xl">
              Built for industrial businesses that need{" "}
              <span className="text-gradient-accent">more than leads.</span>
            </MaskedHeading>
          </motion.div>

          {/* Asymmetric editorial grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Large lead card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:row-span-2 rounded-2xl border border-border bg-white p-9 card-premium flex flex-col gap-6"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, rgba(205,62,45,0.12), rgba(226,108,73,0.08))", border: "1px solid rgba(205,62,45,0.20)" }}
              >
                <span className="text-[#cd3e2d]">{targetProfiles[0].icon}</span>
              </div>
              <div>
                <div
                  className="text-[clamp(2rem,3.5vw,3rem)] font-bold leading-none mb-3 tabular-nums"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  01
                </div>
                <h3 className="font-sans font-bold text-foreground text-2xl mb-4 leading-snug">
                  {targetProfiles[0].title}
                </h3>
                <p className="text-[#3a3a3a] text-base leading-relaxed">{targetProfiles[0].desc}</p>
              </div>
              <div className="mt-auto pt-4 border-t border-border">
                <Link href="/contact" className="text-primary text-sm font-semibold hover:underline">
                  Start a conversation →
                </Link>
              </div>
            </motion.div>

            {/* 4 smaller cards fill cols 2-3, rows 1-2 */}
            {targetProfiles.slice(1).map((p, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.08 + idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-border bg-white p-7 card-premium flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "rgba(205,62,45,0.08)", border: "1px solid rgba(205,62,45,0.14)" }}
                  >
                    <span className="text-[#cd3e2d]">{p.icon}</span>
                  </div>
                  <span className="font-mono text-xs text-primary/70 font-bold">
                    {String(idx + 2).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-sans font-semibold text-foreground text-xl leading-snug">{p.title}</h3>
                <p className="text-[#3a3a3a] text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          4. THE PROBLEM — accordion with red left rules
          ════════════════════════════════════════════════════ */}
      <section
        className="py-24 px-6 border-y border-border"
        style={{ background: "#f7f6f4" }}
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-eyebrow mb-4 block">THE PROBLEM</span>
              <MaskedHeading className="heading-2 mb-6">
                Why most industrial businesses{" "}
                <span className="text-gradient-accent">struggle to grow.</span>
              </MaskedHeading>
              <p className="text-[#3a3a3a] text-base leading-relaxed mb-10 max-w-[42ch]">
                The root cause is almost always the same — no system, no structure, no visibility. Just effort without infrastructure.
              </p>
              <MagneticWrapper>
                <Link href="/contact" className="btn-primary">
                  Get Your B2B Growth Plan
                </Link>
              </MagneticWrapper>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Accordion items={problems} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          5. WHAT WE DO — tabbed service preview
          ════════════════════════════════════════════════════ */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-14"
          >
            <span className="text-eyebrow mb-4 block">WHAT WE DO</span>
            <MaskedHeading className="heading-2">
              A growth partner that{" "}
              <span className="text-gradient-accent">understands and executes.</span>
            </MaskedHeading>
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
            <Link href="/services" className="text-primary text-sm font-semibold hover:underline">
              View all 10 services →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          6. ABM — alternating image-left/right editorial
          ════════════════════════════════════════════════════ */}
      <section
        className="py-24 px-6 border-y border-border"
        style={{ background: "#f7f6f4" }}
      >
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">ACCOUNT-BASED MARKETING</span>
            <MaskedHeading className="heading-2 max-w-2xl">
              Reaching the customers{" "}
              <span className="text-gradient-accent">that actually matter.</span>
            </MaskedHeading>
            <p className="mt-5 text-[#3a3a3a] text-base leading-relaxed max-w-[55ch]">
              Volume outreach does not work for premium industrial products. ABM targets the right accounts with the right message at the right stakeholder — before your competitor does.
            </p>
          </motion.div>

          {/* Alternating editorial rows */}
          <div className="flex flex-col divide-y divide-border">
            {abmSteps.map((step, idx) => (
            <ABMParallaxRow key={idx} step={step} idx={idx} isEven={idx % 2 === 0} />
          ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          7. PROCESS — timeline with gradient connector
          ════════════════════════════════════════════════════ */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">THE PROCESS</span>
            <MaskedHeading className="heading-2">How we work with you.</MaskedHeading>
          </motion.div>
          <ProcessTimeline />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-14 flex justify-center"
          >
            <Link href="/contact" className="btn-secondary">
              Start the conversation →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          8. THE TEAM — mixed-size feature layout
          ════════════════════════════════════════════════════ */}
      <section
        className="py-24 px-6 border-y border-border"
        style={{ background: "#f7f6f4" }}
      >
        <div className="max-w-[1280px] mx-auto">
          {/* Top row — large feature + supporting */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-5">
            {/* Large dark feature card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-3 rounded-2xl p-10 flex flex-col gap-8"
              style={{ background: "#0e0e0e" }}
            >
              <div>
                <span className="text-eyebrow-white mb-5 block">THE TEAM</span>
                <h2 className="font-sans font-bold text-white text-3xl md:text-4xl leading-snug mb-5">
                  A team that works like your internal growth engine.
                </h2>
                <p className="text-white/55 text-base leading-relaxed max-w-[52ch]">
                  100+ team members embedded as a cross-functional growth function — not a single freelancer, not an agency account manager. Researchers, tele-sales, email marketers, LinkedIn specialists, and supervisors working as an extension of your team.
                </p>
              </div>
              <div className="flex gap-10 pt-2 border-t border-white/10">
                {[
                  { v: "100+", l: "Team Members" },
                  { v: "5", l: "Specialisations" },
                  { v: "Full", l: "Cycle Coverage" },
                ].map((s, i) => (
                  <div key={i}>
                    <div
                      className="text-2xl font-bold leading-none mb-1"
                      style={{
                        backgroundImage: "linear-gradient(135deg, #e8341c 10%, #ff5e2e 55%, #ff8c38 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {s.v}
                    </div>
                    <div className="text-white/38 text-xs">{s.l}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Supporting pair */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              {[
                {
                  label: "EMBEDDED MODEL",
                  title: "We operate as part of your team, not outside it.",
                  body: "Every engagement is account-managed with weekly check-ins, shared dashboards, and direct access to the execution team — not a report delivered monthly.",
                },
                {
                  label: "ACCOUNTABILITY",
                  title: "Measured by outcomes, not activity.",
                  body: "Pipeline visibility, qualified opportunities, and decision-maker access are the metrics. Not emails sent or calls made.",
                },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className="flex-1 rounded-2xl border border-border bg-white p-7 card-premium"
                >
                  <span className="text-eyebrow mb-3 block">{card.label}</span>
                  <h3 className="font-sans font-semibold text-foreground text-lg mb-3 leading-snug">{card.title}</h3>
                  <p className="text-[#3a3a3a] text-sm leading-relaxed">{card.body}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 5 role cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {teamRoles.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-border bg-white p-6 card-premium"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: "rgba(205,62,45,0.08)", border: "1px solid rgba(205,62,45,0.14)" }}
                >
                  <span className="font-mono text-[10px] font-bold text-primary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-sans font-semibold text-foreground text-base mb-2">{t.role}</h3>
                <p className="text-[#3a3a3a] text-xs leading-relaxed">{t.desc}</p>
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
            <Link href="/about" className="btn-secondary inline-flex">
              About our team →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          9. SPECIALIST, ACCOUNTABLE, EMBEDDED — near-black moment block
          ════════════════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden py-24 px-6" style={{ background: "#0e0e0e" }}>
        {/* Blueprint grid + dots */}
        <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
        <div className="absolute inset-0 dot-field opacity-30" aria-hidden="true" />
        {/* Radial washes */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 65% at 0% 50%, rgba(205,62,45,0.08) 0%, transparent 60%), radial-gradient(ellipse 40% 45% at 100% 50%, rgba(226,108,73,0.05) 0%, transparent 55%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-eyebrow-white mb-6 block">WHY MOTSB2B</span>
            <MaskedHeading
              className="font-sans font-bold text-white text-[clamp(2rem,4.5vw,4rem)] leading-[1.1] mb-0"
              style={{ letterSpacing: "-0.025em" }}
            >
              We are{" "}
              <span
                style={{
                  backgroundImage: "linear-gradient(135deg, #e8341c 10%, #ff5e2e 55%, #ff8c38 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Specialist.
              </span>{" "}
              <span
                style={{
                  backgroundImage: "linear-gradient(135deg, #e8341c 10%, #ff5e2e 55%, #ff8c38 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Accountable.
              </span>{" "}
              <span
                style={{
                  backgroundImage: "linear-gradient(135deg, #e8341c 10%, #ff5e2e 55%, #ff8c38 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Embedded.
              </span>
            </MaskedHeading>
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <div
              className="text-white text-[clamp(1.2rem,2.2vw,1.75rem)] font-medium leading-relaxed mb-6"
              style={{ letterSpacing: "-0.01em" }}
            >
              "Precision over volume. Qualified opportunities, decision-maker access, and account fit —{" "}
              <span
                style={{
                  backgroundImage: "linear-gradient(135deg, #e8341c 10%, #ff8c38 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                prioritised over raw lead counts.
              </span>{" "}
              We measure our work by what progresses, not what we send."
            </div>
            <cite className="not-italic text-white/35 text-sm block">
              — MOTSB2B operating principle
            </cite>
          </motion.div>

          {/* 4 stat cards — glass-style on dark */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { stat: "140+", label: "Businesses Supported", detail: "Across EPC, manufacturing, automation, export, and trading." },
              { stat: "100+", label: "Team Members", detail: "A cross-functional team — researchers, outreach, email, LinkedIn, and coordinators." },
              { stat: "B2B Only", label: "Industrial Specialist", detail: "We operate exclusively in engineering, manufacturing, and industrial B2B." },
              { stat: "Full Cycle", label: "Strategy + Execution", detail: "Research, targeting, outreach, follow-up, qualification, and pipeline management — in one engagement." },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-xl p-7"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div
                  className="text-2xl font-bold mb-2"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #e8341c 10%, #ff5e2e 55%, #ff8c38 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {item.stat}
                </div>
                <div className="text-white font-semibold text-base mb-2">{item.label}</div>
                <p className="text-white/40 text-sm leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          10. CLIENT OUTCOMES — editorial cards, exact metrics
          ════════════════════════════════════════════════════ */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          >
            <div>
              <span className="text-eyebrow mb-4 block">CLIENT OUTCOMES</span>
              <MaskedHeading className="heading-2 max-w-xl">
                What businesses report after working with{" "}
                <span className="text-gradient-accent">MOTSB2B.</span>
              </MaskedHeading>
            </div>
            <Link href="/work" className="text-primary text-sm font-semibold hover:underline shrink-0">
              All case studies →
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {caseMetrics.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-border bg-white overflow-hidden card-premium flex flex-col group"
              >
                {/* Image */}
                <ParallaxCardImage entry={images[item.imageId]} aspectClass="aspect-video" />
                {/* Content */}
                <div className="p-7 flex flex-col flex-1">
                  {/* Sector chip */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary bg-[rgba(205,62,45,0.08)] border border-primary/15 px-2.5 py-1 rounded-md">
                      {item.chip}
                    </span>
                  </div>
                  {/* Key metric */}
                  <div
                    className="text-[clamp(2.2rem,4vw,3.2rem)] font-bold leading-none mb-2 tabular-nums"
                    style={{
                      backgroundImage: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {item.keyMetric}
                  </div>
                  <p className="text-foreground font-semibold text-base mb-2">{item.metricLabel}</p>
                  <p className="text-[#3a3a3a] text-sm leading-relaxed mb-4 flex-1">{item.support}</p>
                  <div className="pt-4 border-t border-border">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9a9a9a]">
                      {item.sector}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          11. PIPELINE DIAGNOSIS
          ════════════════════════════════════════════════════ */}
      <section
        className="border-y border-border"
        style={{ background: "#f7f6f4" }}
      >
        <DiagnosisEngine />
      </section>

      {/* ════════════════════════════════════════════════════
          12. CASE STUDIES — editorial cards with imagery
          ════════════════════════════════════════════════════ */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          >
            <div>
              <span className="text-eyebrow mb-4 block">CASE STUDIES</span>
              <MaskedHeading className="heading-2 max-w-xl">
                How we help engineering &amp; industrial{" "}
                <span className="text-gradient-accent">businesses grow.</span>
              </MaskedHeading>
            </div>
            <Link href="/work" className="btn-secondary shrink-0">
              View all →
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {caseStudyPreviews.map((cs, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-border bg-white flex flex-col card-premium overflow-hidden group"
              >
                <ParallaxCardImage entry={images[cs.imageId]} aspectClass="aspect-video" />
                <div className="p-7 flex flex-col flex-1">
                  <div
                    className="text-[clamp(2rem,3.5vw,2.8rem)] font-bold leading-none mb-3 tabular-nums"
                    style={{
                      backgroundImage: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      opacity: 0.9,
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-sans font-bold text-foreground text-xl mb-1 leading-snug">{cs.sector}</h3>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9a9a9a] mb-5 block">{cs.tag}</span>
                  <p className="text-[#3a3a3a] text-sm leading-relaxed flex-1 mb-6">{cs.headline}</p>
                  <Link href="/work" className="text-primary text-sm font-semibold link-underline">
                    View case study →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          13. INSIGHTS — richer article cards
          ════════════════════════════════════════════════════ */}
      <section
        className="py-24 px-6 border-y border-border"
        style={{ background: "#f7f6f4" }}
      >
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
          >
            <div>
              <span className="text-eyebrow mb-4 block">INSIGHTS</span>
              <MaskedHeading className="heading-2">Industrial insights &amp; innovations.</MaskedHeading>
            </div>
            <Link href="/insights" className="text-primary text-sm font-semibold hover:underline shrink-0">
              View all articles →
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {blogPreviews.map((post, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-border bg-white flex flex-col card-premium overflow-hidden group"
              >
                <Link href={`/insights/${post.slug}`} className="block shrink-0">
                  <ParallaxCardImage entry={images[post.imageId]} aspectClass="aspect-video" />
                </Link>
                <div className="p-7 flex flex-col flex-1">
                  {/* Category + read time */}
                  <div className="flex items-center gap-2 mb-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary bg-[rgba(205,62,45,0.08)] border border-primary/15 px-2.5 py-1 rounded-md">
                      {post.tag}
                    </span>
                    <span className="text-[11px] text-[#9a9a9a]">{post.time} read</span>
                  </div>
                  <Link href={`/insights/${post.slug}`}>
                    <h3 className="font-sans font-semibold text-foreground text-xl mb-3 leading-snug group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-[#3a3a3a] text-sm leading-relaxed mb-6 flex-1">{post.excerpt}</p>
                  <Link
                    href={`/insights/${post.slug}`}
                    className="text-primary text-sm font-semibold link-underline"
                  >
                    Read more →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          14. FINAL CTA — full-width, drifting orbs + blueprint grid
          ════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden pt-24 pb-16 px-6">
        {/* Blueprint grid */}
        <div className="absolute inset-0 blueprint-grid opacity-60" aria-hidden="true" />
        {/* Ambient orbs */}
        <GradientOrbs variant="warm" />

        <div className="relative z-10 max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-eyebrow mb-5 block">REACH OUT &amp; CONNECT</span>
              <MaskedHeading className="heading-2 mb-6">
                Ready to build a{" "}
                <span className="text-gradient-accent">real pipeline?</span>
              </MaskedHeading>
              <p className="text-[#3a3a3a] text-base leading-relaxed mb-10 max-w-[48ch]">
                Tell us about your business. We will be direct about whether and how we can help — no pitch, no generic proposal.
              </p>
              <div className="flex flex-col gap-5 text-sm">
                <div>
                  <span className="text-eyebrow mb-2 block">OFFICE</span>
                  <address className="not-italic text-foreground leading-relaxed">
                    Beside Mahindra Showroom, First Floor<br />
                    Reality Warehousing Pvt Ltd<br />
                    Gat No.-1337/1, Pune-Nagar Road<br />
                    Wagholi, Pune – 412207
                  </address>
                </div>
                <div>
                  <span className="text-eyebrow mb-2 block">PARENT ENTITY</span>
                  <a
                    href="https://motm.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors font-medium"
                  >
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
      className="rounded-2xl border border-border bg-background p-8 flex flex-col gap-5 shadow-[0_4px_24px_rgba(0,0,0,0.07)]"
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
