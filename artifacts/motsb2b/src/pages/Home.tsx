import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useMotionValue, useTransform, useScroll } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Building2, Network, User, Target as TargetIcon, Globe2, Factory, Settings, Gauge, Zap, Cpu, Briefcase, Monitor, Package, Wrench, Truck, Server, ShieldCheck, Users, HeartPulse, Landmark, RadioTower } from "lucide-react";
import { ImagePanel } from "@/components/ImagePanel";
import { images, type ImageEntry } from "@/data/images";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import { useLeadCapture } from "@/hooks/useLeadCapture";
import { useContactModal } from "@/hooks/useContactModal";
import { SEO } from "@/components/SEO";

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
    title: "Understand",
    desc: "We immerse in your product, market, competitive position, and current sales motion — before any outreach is planned or any list is built.",
  },
  {
    n: "02",
    title: "Identify ICP",
    desc: "Define the precise Ideal Customer Profile — industry, company size, geography, decision-maker roles, and buying signals that identify the right accounts.",
  },
  {
    n: "03",
    title: "Build Prospects",
    desc: "Research and build a qualified account list with verified decision-maker contacts across your target market. Quality-checked, not bulk-exported.",
  },
  {
    n: "04",
    title: "Outreach",
    desc: "Execute structured multi-channel outreach via calling, email, LinkedIn, and WhatsApp — with consistent, disciplined cadences across every account.",
  },
  {
    n: "05",
    title: "Qualify",
    desc: "Screen every conversation against your ICP criteria — only sales-ready, genuinely interested prospects reach your team. No noise.",
  },
  {
    n: "06",
    title: "Report",
    desc: "Weekly dashboards and pipeline reviews. Clear visibility into what is active, what is stalling, and what actions are next.",
  },
];

const services = [
  { n: "01", title: "B2B Lead Generation",                sub: "Find and qualify your ideal buyers at scale",              href: "/services/b2b-lead-generation" },
  { n: "02", title: "B2B Appointment Setting",            sub: "Sales-ready meetings, consistently delivered",             href: "/services/b2b-appointment-setting" },
  { n: "03", title: "Account-Based Marketing",            sub: "Named-account precision, multi-stakeholder reach",         href: "/services/account-based-marketing" },
  { n: "04", title: "Sales Outsourcing",                  sub: "A full outbound engine, embedded as your team",            href: "/services/sales-outsourcing" },
  { n: "05", title: "Market Research & Account Mapping",  sub: "Know your market before you enter it",                    href: "/services/market-research-account-mapping" },
  { n: "06", title: "Digital Visibility & Authority",     sub: "Build presence where your buyers look",                   href: "/services/digital-visibility-authority" },
];

const industryItems = [
  { label: "Manufacturing & Industrial Machinery",  slug: "manufacturing-industrial-machinery",  icon: Factory },
  { label: "Precision Manufacturing & Engineering", slug: "precision-manufacturing-engineering", icon: Settings },
  { label: "Pumps, Valves & Compressors",           slug: "pumps-valves-compressors",            icon: Gauge },
  { label: "Energy & Renewables",                   slug: "energy-renewables",                   icon: Zap },
  { label: "Electronics & Electricals",             slug: "electronics-electricals",             icon: Cpu },
  { label: "Industrial & Professional Services",    slug: "industrial-professional-services",    icon: Briefcase },
  { label: "B2B Technology & SaaS",                 slug: "b2b-technology-saas",                 icon: Monitor },
  { label: "Packaging Equipment",                   slug: "packaging-equipment",                 icon: Package },
  { label: "Engineering Products",                  slug: "engineering-products",                icon: Wrench },
  { label: "Logistics, 3PL, Freight & Warehousing", slug: "logistics-3pl-freight-warehousing",   icon: Truck },
  { label: "IT Services, Software Development & MSP", slug: "it-services-software-development-msp", icon: Server },
  { label: "Cybersecurity, Cloud & AI",             slug: "cybersecurity-cloud-ai",              icon: ShieldCheck },
  { label: "HR, Recruitment & Staffing",            slug: "hr-recruitment-staffing",             icon: Users },
  { label: "Healthtech & Medtech",                  slug: "healthtech-medtech",                  icon: HeartPulse },
  { label: "Fintech & B2B Finance",                 slug: "fintech-b2b-finance",                 icon: Landmark },
  { label: "Telecom & Managed Services",            slug: "telecom-managed-services",            icon: RadioTower },
];

const testimonials = [
  {
    quote: "We went from 100% referral dependency to a consistent pipeline — qualified meetings booked with decision-makers at companies we had never reached before. The follow-up discipline is what changed everything.",
    attribution: "B2B Manufacturing Client",
    category: "Industrial Manufacturer · Pune",
  },
  {
    quote: "The approach is methodical. They didn't just send emails — they researched every account, mapped the right contacts, and made sure our message reached the right person at the right time.",
    attribution: "Industrial Exporter",
    category: "Export Business · Maharashtra",
  },
  {
    quote: "In the first quarter, we had qualified conversations with three plant-level decision-makers we had been unable to reach for two years. Structured, disciplined, and effective.",
    attribution: "Engineering Company",
    category: "Engineering Products · Mumbai",
  },
  {
    quote: "My time in sales dropped significantly once the team took over pipeline development. I now focus entirely on closing. That shift alone justified the entire engagement.",
    attribution: "MSME Business Owner",
    category: "Industrial Trading · Gujarat",
  },
];

const faqs = [
  { q: "What types of businesses do you work with?", a: "We work exclusively with B2B companies in engineering, manufacturing, and industrial sectors across India — from precision component manufacturers and EPC contractors to automation companies, industrial equipment suppliers, and B2B technology firms targeting industrial buyers." },
  { q: "How is MOTSB2B different from a marketing agency?", a: "We are a sales execution partner, not a marketing agency. We build pipeline through research, targeted outreach, and disciplined follow-up — not campaigns or content. We are measured by qualified conversations and meetings delivered, not impressions or engagement metrics." },
  { q: "How long does it take to see results?", a: "The first qualified meetings typically occur within 4–6 weeks of engagement start. A mature, compounding pipeline takes 3–6 months to build — industrial sales cycles are long, and our system is designed accordingly. We are transparent about this from day one." },
  { q: "Do you work on a short-term or project basis?", a: "Our core engagements are structured quarterly or annually to allow the pipeline development cycle to complete properly. Short-term outreach rarely produces qualified industrial pipeline. We align our work to the realistic sales cycle of your industry." },
  { q: "What is included in an engagement?", a: "Every engagement includes ICP and account universe definition, prospect research and list building, multi-channel outreach (calling, email, LinkedIn, WhatsApp), disciplined follow-up, lead qualification, appointment setting, CRM setup, and weekly reporting. We run the full pipeline development function." },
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

// ─── Homepage-optimised images ───────────────────────────────────────────────
// Compressed, resized copies of the homepage's heaviest images, kept in
// public/images/home/ so the originals (and every other page using them via
// the shared registry) stay untouched. Both hero <img>s share the same
// srcset/sizes so the browser resolves — and downloads — a single candidate.

const HERO_WIDTHS = [640, 960, 1280, 1600];
const HERO_AVIF_SRCSET = HERO_WIDTHS.map((w) => `/images/home/hero-poster-${w}.avif ${w}w`).join(", ");
const HERO_WEBP_SRCSET = HERO_WIDTHS.map((w) => `/images/home/hero-poster-${w}.webp ${w}w`).join(", ");
// object-cover in a fixed-height hero (660px lg / 720px xl, 16:9 source) renders
// the image wider than its box, so sizes tracks the height-driven width too.
const HERO_SIZES = "(min-width: 1280px) max(57vw, 1280px), (min-width: 1024px) max(54vw, 1174px), 100vw";

const HOME_OPTIMIZED_PATHS: Record<string, string> = {
  "case-epc": "/images/home/case-epc-1200.webp",
  "case-precision-mfg": "/images/home/case-precision-mfg-1200.webp",
  "case-automation": "/images/home/case-automation-1200.webp",
  "post-referral-pipelines": "/images/home/post-referral-pipelines-1200.webp",
  "post-icp-problem": "/images/home/post-icp-problem-1200.webp",
};

function homeImage(id: string): ImageEntry {
  const entry = images[id];
  const path = HOME_OPTIMIZED_PATHS[id];
  return path && entry ? { ...entry, path } : entry;
}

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
                entry={homeImage(features[active].imageId)}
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
            entry={homeImage(step.imageId)}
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
  const { openContactModal } = useContactModal();
  const [wordIdx, setWordIdx] = useState(0);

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
        title="MOTSB2B | B2B Growth & Sales for Indian Industrial Businesses"
        description="MOTSB2B helps Indian engineering, manufacturing, and industrial companies build qualified B2B sales pipelines through targeted prospecting and lead generation"
        canonical="/"
        fullTitle
      />

      {/* ════════════════════════════════════════════════════
          1. HERO — text/copy UNCHANGED per constraint.
             Left content / large immersive right image. The photo is
             a full-bleed layer (no card border/shadow) reaching the
             section's top and right edges, with a soft white gradient
             scrim blending its left and bottom edges into the page
             background instead of a hard rectangular cut — content
             and image sit in clearly separate zones with no overlap.
          ════════════════════════════════════════════════════ */}
      <section
        className="relative w-full overflow-hidden -mt-20 lg:h-[660px] xl:h-[720px]"
      >
        {/* Clean white → light-gray gradient surface */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-white via-white to-[#f4f4f4]"
          aria-hidden="true"
        />
        {/* Faint technical grid — premium, engineering-grade texture */}
        <div className="absolute inset-0 blueprint-grid opacity-70" aria-hidden="true" />
        {/* Soft ambient brand-color glow — sits behind the text side */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute orb-drift-1"
            style={{
              width: "clamp(340px,40vw,600px)",
              height: "clamp(340px,40vw,600px)",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(205,62,45,0.12) 0%, transparent 68%)",
              filter: "blur(100px)",
              top: "-14%",
              left: "-6%",
            }}
          />
        </div>

        {/* Immersive image — full-bleed on the right, reaching the
            section's top/right/bottom edges. Hidden below lg; mobile
            gets a simple contained image further down instead. */}
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[54%] xl:w-[57%]" aria-hidden="false">
          <picture>
            <source type="image/avif" srcSet={HERO_AVIF_SRCSET} sizes={HERO_SIZES} />
            <source type="image/webp" srcSet={HERO_WEBP_SRCSET} sizes={HERO_SIZES} />
            <img
              src="/images/hero-poster.jpeg"
              alt="MOTSB2B team reviewing B2B pipeline data on an industrial manufacturing floor"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: "62% center" }}
              width={1600}
              height={900}
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          {/* Soft blend into the page background — left edge */}
          <div
            className="absolute inset-y-0 left-0 w-[45%]"
            style={{ background: "linear-gradient(to right, #ffffff 0%, rgba(255,255,255,0.75) 25%, rgba(255,255,255,0) 100%)" }}
            aria-hidden="true"
          />
          {/* Soft blend into the page background — bottom edge */}
          <div
            className="absolute inset-x-0 bottom-0 h-[30%]"
            style={{ background: "linear-gradient(to top, rgba(244,244,244,0.9) 0%, rgba(244,244,244,0) 100%)" }}
            aria-hidden="true"
          />
          {/* Thin brand-gradient accent along the top edge */}
          <div
            className="absolute inset-x-0 top-0 h-[3px]"
            style={{ background: "linear-gradient(90deg, #CD3E2D 0%, #e26c49 45%, #ff8c38 100%)" }}
            aria-hidden="true"
          />
        </div>

        {/* Content — left-aligned, contained to roughly the hero's
            left half so it never overlaps the immersive image */}
        <div className="relative z-10 lg:h-full flex items-center w-full px-6 md:px-8 pt-28 pb-16 lg:py-0">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[1280px] mx-auto lg:mx-0 lg:pl-[max(1.5rem,calc((100vw-1280px)/2+1.5rem))]"
          >
            <div className="max-w-[560px]">
              <span className="text-eyebrow mb-6 block">
                B2B GROWTH &amp; SALES EXECUTION
              </span>

              {/* ── Hero heading: vitiv.ai pattern ── */}
              <h1 className="mb-7">
                <span className="block text-xl md:text-2xl font-normal text-[#3a3a3a] mb-2 leading-snug">
                  We build B2B pipelines that are
                </span>
                {/* Rotating word — fixed-height container; word is absolute so nothing shifts */}
                <span
                  className="block relative"
                  style={{ height: "clamp(3.2rem, 6.4vw, 5.6rem)" }}
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_WORDS[wordIdx]}
                      initial={{ opacity: 0, y: "0.35em" }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: "-0.2em" }}
                      transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 flex items-center justify-start font-bold leading-none"
                      style={{
                        fontSize: "clamp(2.6rem, 5.6vw, 4.6rem)",
                        letterSpacing: "-0.02em",
                        backgroundImage: "linear-gradient(135deg, #e8341c 10%, #ff5e2e 55%, #ff8c38 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        filter: "drop-shadow(0 6px 24px rgba(232,52,28,0.16))",
                      }}
                    >
                      {ROTATING_WORDS[wordIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>

              <p className="text-base md:text-lg text-[#3a3a3a] leading-relaxed mb-9 max-w-[500px]">
                Build a predictable sales pipeline with targeted B2B lead generation, appointment setting, and sales execution — designed exclusively for engineering, manufacturing, and industrial B2B companies across India.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <MagneticWrapper>
                  <button type="button" onClick={() => openContactModal()} className="btn-primary !px-8 !py-4">
                    Get a B2B Pipeline
                  </button>
                </MagneticWrapper>
                <button
                  type="button"
                  onClick={() => openContactModal({ source: "strategy" })}
                  className="btn-secondary !px-8 !py-4"
                >
                  Book a Strategy Call →
                </button>
              </div>
            </div>

            {/* Mobile/tablet — the same existing image, simply contained
                beneath the content instead of the desktop full-bleed
                treatment (which needs the section's fixed height). */}
            <div className="lg:hidden mt-12 relative rounded-2xl overflow-hidden shadow-[0_20px_48px_rgba(0,0,0,0.14),0_4px_14px_rgba(0,0,0,0.06)] border border-black/5 h-[240px] sm:h-[320px]">
              <div
                className="absolute inset-x-0 top-0 h-[3px] z-10"
                style={{ background: "linear-gradient(90deg, #CD3E2D 20%, #e26c49 55%, #ff8c38 100%)" }}
                aria-hidden="true"
              />
              <picture>
                <source type="image/avif" srcSet={HERO_AVIF_SRCSET} sizes={HERO_SIZES} />
                <source type="image/webp" srcSet={HERO_WEBP_SRCSET} sizes={HERO_SIZES} />
                <img
                  src="/images/hero-poster.jpeg"
                  alt="MOTSB2B team reviewing B2B pipeline data on an industrial manufacturing floor"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: "70% center" }}
                  width={1600}
                  height={900}
                  loading="eager"
                  fetchPriority="high"
                />
              </picture>
            </div>
          </motion.div>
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
                <button type="button" onClick={() => openContactModal()} className="text-primary text-sm font-semibold hover:underline">
                  Start a conversation →
                </button>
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
          5. SERVICES — 6 service cards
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
            <span className="text-eyebrow mb-4 block">OUR SERVICES</span>
            <MaskedHeading className="heading-2 max-w-2xl">
              Six ways we build B2B pipeline for{" "}
              <span className="text-gradient-accent">industrial businesses.</span>
            </MaskedHeading>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={s.href}
                  className="block h-full rounded-2xl border border-border bg-white p-8 card-premium flex flex-col gap-5 group"
                >
                  <div
                    className="text-[clamp(2rem,3.5vw,2.8rem)] font-bold leading-none tabular-nums"
                    style={{
                      backgroundImage: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      opacity: 0.18,
                    }}
                  >
                    {s.n}
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-foreground text-xl mb-2 leading-snug group-hover:text-primary transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-[#3a3a3a] text-sm leading-relaxed">{s.sub}</p>
                  </div>
                  <div className="mt-auto text-primary text-sm font-semibold link-underline">
                    Explore →
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          6. EXECUTION PROCESS — 6-step timeline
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
            <span className="text-eyebrow mb-4 block">HOW IT WORKS</span>
            <MaskedHeading className="heading-2">Our execution process.</MaskedHeading>
          </motion.div>
          <ProcessTimeline />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-14 flex justify-center"
          >
            <MagneticWrapper>
              <button type="button" onClick={() => openContactModal()} className="btn-primary">Get a B2B Pipeline →</button>
            </MagneticWrapper>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          7. INDUSTRIES — icon grid, 9 sectors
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
              <span className="text-eyebrow mb-4 block">INDUSTRIES WE SERVE</span>
              <MaskedHeading className="heading-2 max-w-xl">
                Major sectors we know{" "}
                <span className="text-gradient-accent">deeply.</span>
              </MaskedHeading>
            </div>
            <Link href="/industries" className="text-primary text-sm font-semibold link-underline shrink-0">View all industries →</Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {industryItems.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="block h-full rounded-2xl border border-border bg-white p-7 card-premium flex flex-col gap-4 group"
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: "linear-gradient(135deg, rgba(205,62,45,0.10), rgba(226,108,73,0.06))",
                        border: "1px solid rgba(205,62,45,0.18)",
                      }}
                    >
                      <Icon className="w-5 h-5 text-[#cd3e2d]" />
                    </div>
                    <h3 className="font-sans font-semibold text-foreground text-base leading-snug group-hover:text-primary transition-colors">
                      {ind.label}
                    </h3>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          8. SPECIALIST, ACCOUNTABLE, EMBEDDED — near-black moment block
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
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          CASE STUDIES — editorial cards with imagery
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
                <ParallaxCardImage entry={homeImage(cs.imageId)} aspectClass="aspect-video" />
                <div className="p-7 flex flex-col flex-1">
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
              <MaskedHeading className="heading-2">Latest insights.</MaskedHeading>
            </div>
            <Link href="/insights" className="text-primary text-sm font-semibold hover:underline shrink-0">
              View all articles →
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {blogPreviews.slice(0, 2).map((post, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-border bg-white flex flex-col card-premium overflow-hidden group"
              >
                <Link href={`/insights/${post.slug}`} className="block shrink-0">
                  <ParallaxCardImage entry={homeImage(post.imageId)} aspectClass="aspect-video" />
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
          TESTIMONIALS
          ════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24 px-6" style={{ background: "#0e0e0e" }}>
        <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
        <div className="absolute inset-0 dot-field opacity-20" aria-hidden="true" />
        <div className="relative z-10 max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-14"
          >
            <span className="text-eyebrow-white mb-4 block">CLIENT FEEDBACK</span>
            <MaskedHeading
              className="font-sans font-bold text-white text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.1]"
              style={{ letterSpacing: "-0.02em" }}
            >
              What our clients say.
            </MaskedHeading>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-8 flex flex-col gap-5"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.09)",
                }}
              >
                <div
                  className="text-[56px] leading-none font-serif"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    opacity: 0.45,
                  }}
                >
                  "
                </div>
                <p className="text-white/75 text-base leading-relaxed flex-1">{t.quote}</p>
                <div className="pt-4 border-t border-white/10">
                  <div className="text-white/70 font-semibold text-sm">{t.attribution}</div>
                  <div className="text-white/30 text-xs uppercase tracking-wider mt-1">{t.category}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FAQs
          ════════════════════════════════════════════════════ */}
      <section className="py-24 px-6 border-y border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-eyebrow mb-4 block">FAQs</span>
              <MaskedHeading className="heading-2 mb-6">Frequently asked questions.</MaskedHeading>
              <p className="text-[#3a3a3a] text-base leading-relaxed max-w-[38ch]">
                Direct answers to what most industrial businesses ask before engaging with us.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Accordion items={faqs} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FINAL CTA — full-width, drifting orbs + blueprint grid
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
  const { openContactModal } = useContactModal();
  const { isLoading, isSuccess, isError, errorMsg, submit } = useLeadCapture();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [companyType, setCompanyType] = useState("");
  const [need, setNeed] = useState("");
  const [challenge, setChallenge] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const phoneFieldRef = useRef<HTMLInputElement>(null);
  const [, navigate] = useLocation();

  // Only redirect once the API has confirmed the lead (genuine 2xx).
  useEffect(() => {
    if (isSuccess) navigate("/thank-you");
  }, [isSuccess, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const honeypot = (e.currentTarget as HTMLFormElement).elements.namedItem("_gotcha") as HTMLInputElement | null;

    // Phone is mandatory — block submission and surface a clear message
    // if it's missing (the form doesn't rely on native validation UI).
    if (!phone.trim()) {
      setPhoneError("Phone number is required.");
      phoneFieldRef.current?.focus();
      return;
    }
    setPhoneError(null);

    const message = [
      challenge,
      companyType ? `Company type: ${companyType}` : "",
      need ? `Need: ${need}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    await submit({
      name, email, phone, company, message,
      ...(honeypot?.value ? { _gotcha: honeypot.value } : {}),
    });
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
          <label htmlFor="qc-phone" className="text-xs font-medium text-foreground">Phone</label>
          <input
            ref={phoneFieldRef}
            type="tel" id="qc-phone" required autoComplete="tel"
            aria-invalid={phoneError ? true : undefined}
            aria-describedby={phoneError ? "qc-phone-error" : undefined}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (phoneError) setPhoneError(null);
            }}
            placeholder="+91 98765 43210"
            className="bg-card border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
          />
          {phoneError && (
            <p id="qc-phone-error" role="alert" className="text-xs text-red-600">
              {phoneError}
            </p>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="qc-company-type" className="text-xs font-medium text-foreground">Company type</label>
          <select
            id="qc-company-type" required
            value={companyType} onChange={(e) => setCompanyType(e.target.value)}
            className="bg-card border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
          >
            <option value="" disabled>Select company type…</option>
            <option value="Manufacturing">Manufacturing</option>
            <option value="Engineering">Engineering</option>
            <option value="Industrial Equipment">Industrial Equipment</option>
            <option value="Automation">Automation</option>
            <option value="EPC">EPC</option>
            <option value="Industrial Services">Industrial Services</option>
            <option value="Technology">Technology</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="qc-need" className="text-xs font-medium text-foreground">What do you need?</label>
          <select
            id="qc-need" required
            value={need} onChange={(e) => setNeed(e.target.value)}
            className="bg-card border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
          >
            <option value="" disabled>Select a service…</option>
            <option value="Lead Generation">Lead Generation</option>
            <option value="Appointment Setting">Appointment Setting</option>
            <option value="Sales Outsourcing">Sales Outsourcing</option>
            <option value="Market Research">Market Research</option>
            <option value="ABM">ABM</option>
            <option value="Other">Other</option>
          </select>
        </div>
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
        <button type="button" onClick={() => openContactModal()} className="text-primary text-xs font-medium hover:underline text-center sm:text-left">
          Full enquiry form →
        </button>
      </div>
      <p className="text-xs text-muted-foreground">No pitch. Direct response within 48 hours.</p>
      {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
    </form>
  );
}
