import { Fragment, useState } from "react";
import { useParams } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, ArrowRight, ChevronDown } from "lucide-react";
import { SEO } from "@/components/SEO";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import { ImagePanel } from "@/components/ImagePanel";
import { images } from "@/data/images";
import { useContactModal } from "@/hooks/useContactModal";
import NotFound from "@/pages/not-found";

// Regional pages — copy from MOTSB2B_Regional_Pages_India.pdf (Archetype 4 format).
// Layout mirrors the industry Type 4 template so these read as native MOTSB2B pages.

// ─── Shared sub-components ────────────────────────────────────────────────────

function TrustBadgeStrip() {
  const badges = ["B2B Industrial Specialists", "140+ Businesses Supported", "Multi-Channel Outreach", "Transparent Weekly Reporting", "Scalable Without Fixed Headcount"];
  return (
    <div className="border-y border-border py-4 px-6 bg-white overflow-x-auto">
      <div className="max-w-[1280px] mx-auto flex items-center gap-6 md:gap-10 flex-nowrap justify-start md:justify-center">
        {badges.map((b, i) => (
          <div key={i} className="flex items-center gap-2 shrink-0">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "linear-gradient(135deg,#cd3e2d,#e26c49)" }} />
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[#3a3a3a] whitespace-nowrap">{b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RegionFAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col gap-0">
      {items.map((item, idx) => (
        <div key={idx} className="relative border-b border-border last:border-b-0 pl-5">
          <motion.div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full origin-top" style={{ background: "linear-gradient(180deg,#cd3e2d 30%,#e26c49 100%)" }} initial={false} animate={{ scaleY: open === idx ? 1 : 0 }} transition={{ duration: 0.25 }} />
          <button onClick={() => setOpen(open === idx ? null : idx)} className="w-full flex items-center justify-between gap-6 py-5 text-left" aria-expanded={open === idx}>
            <span className="font-semibold text-foreground text-base">{item.q}</span>
            <ChevronDown className={`w-5 h-5 text-primary shrink-0 transition-transform duration-200 ${open === idx ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence initial={false}>
            {open === idx && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.26, ease: "easeInOut" }} className="overflow-hidden">
                <p className="pb-5 text-[#3a3a3a] text-sm leading-relaxed max-w-3xl">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

function RegionFinalCTA({ cta }: { cta: string }) {
  const { openContactModal } = useContactModal();
  return (
    <section className="py-20 px-6 border-t border-border" style={{ background: "#f7f6f4" }}>
      <div className="max-w-[720px] mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}>
          <MaskedHeading className="heading-2 mb-5">{cta}</MaskedHeading>
          <p className="text-[#3a3a3a] text-base leading-relaxed mb-8 max-w-[44ch] mx-auto">Tell us about your business and the buyers you need to reach. We will be direct about how we can help.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <MagneticWrapper>
              <button type="button" onClick={() => openContactModal()} className="btn-primary">Discuss Your Growth Opportunities With Our Experts</button>
            </MagneticWrapper>
            <button type="button" onClick={() => openContactModal({ source: "strategy" })} className="btn-secondary">Book a Strategy Call <ArrowRight className="w-4 h-4 inline ml-1" /></button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function RegionHero({ eyebrow, h1, h2, intro, cta, imageId }: {
  eyebrow: string; h1: string; h2: string; intro: string; cta: string; imageId: string;
}) {
  const { openContactModal } = useContactModal();
  return (
    <section className="relative overflow-hidden pt-28 pb-20 lg:pb-24 px-6 border-b border-border" style={{ background: "#0e0e0e" }}>
      <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 65% at 0% 50%, rgba(205,62,45,0.09) 0%, transparent 60%)" }} aria-hidden="true" />
      <div className="relative max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
            <span className="text-eyebrow-white mb-4 block">{eyebrow}</span>
            <h1 className="font-sans font-bold text-white text-[clamp(1.7rem,3.2vw,2.8rem)] leading-[1.1] mb-3" style={{ letterSpacing: "-0.025em" }}>
              {h1}
            </h1>
            <h2 className="text-white/50 text-base font-medium mb-5">{h2}</h2>
            <p className="text-white/65 text-base leading-relaxed max-w-[52ch] mb-10">{intro}</p>
            <MagneticWrapper>
              <button type="button" onClick={() => openContactModal()} className="btn-primary">{cta} →</button>
            </MagneticWrapper>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="h-[220px] sm:h-[300px] lg:h-[380px] rounded-2xl overflow-hidden shadow-2xl">
            <ImagePanel entry={images[imageId]} aspectClass="h-full w-full" className="rounded-2xl" loading="eager" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Page data ────────────────────────────────────────────────────────────────

type RegionSection = "comparison" | "howWeHelp" | "outcomes" | "cases" | "faqs";

type RegionPageData = {
  seo: { title: string; description: string };
  hero: { eyebrow: string; h1: string; h2: string; intro: string; cta: string; imageId: string };
  /** Places named for Service.areaServed in the JSON-LD. */
  areaServed: string[];
  /** Section order between hero and final CTA ("Page flow" in the PDF). */
  sectionOrder: RegionSection[];
  comparisonTitle: string;
  comparisonRows: { traditional: string; motsb2b: string }[];
  howWeHelpTitle: string;
  howWeHelp: { title: string; desc: string }[];
  outcomes: { label: string; desc: string }[];
  /** Empty = section hidden until verified, region-relevant case studies are supplied. */
  cases: never[];
  faqs: { q: string; a: string }[];
  finalCta: string;
};

const COMPARISON_HEADERS = { traditional: "Traditional B2B Agency", motsb2b: "MOTSB2B for This Region" };

export const REGION_PAGES: Record<string, RegionPageData> = {
  "north-india": {
    seo: {
      title: "B2B Lead Generation in North India (Delhi NCR, Punjab & Haryana) | MOTSB2B",
      description: "Generate qualified B2B leads and sales meetings for companies based in Delhi NCR, Gurugram, Noida, Punjab, and Haryana with outreach built around the region's buyer base.",
    },
    hero: {
      eyebrow: "REGION · NORTH INDIA",
      h1: "B2B Lead Generation for Companies in Delhi NCR, Punjab & Haryana",
      h2: "Fill Your Pipeline With North India's Corporate, Manufacturing & Export Buyers",
      intro: "North India's B2B landscape runs on two very different engines at once: the corporate and IT/ITES density of Gurugram and Noida, and the manufacturing, auto-component, and export clusters spread across Punjab and Haryana. A single generic outreach script rarely works for both. We help North India-based B2B companies build ICPs that reflect this split — head-office decision-makers in Delhi NCR and plant/procurement decision-makers in the industrial belt — and turn both into a steady flow of qualified sales meetings.",
      cta: "Accelerate My Pipeline",
      imageId: "region-north-india",
    },
    areaServed: ["Delhi NCR", "Gurugram", "Noida", "Punjab", "Haryana"],
    sectionOrder: ["comparison", "howWeHelp", "outcomes", "faqs", "cases"],
    comparisonTitle: "Built for North India, Not Generic Outreach",
    comparisonRows: [
      { traditional: "Generic contact lists", motsb2b: "ICP built around Delhi NCR corporate HQs and Punjab/Haryana manufacturing and export clusters" },
      { traditional: "Spray-and-pray email blasts", motsb2b: "Outreach sequenced around Indian fiscal-year budget cycles and regional trade-fair calendars" },
      { traditional: "Leads handed off with no context", motsb2b: "Qualified meetings booked directly with HQ and plant-level decision-makers, with context notes" },
      { traditional: "Monthly volume reports", motsb2b: "Pipeline and win-rate reporting tied to your CRM" },
    ],
    howWeHelpTitle: "How We Help North India Companies Grow",
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "Identify companies across Delhi NCR's corporate corridor and Punjab/Haryana's manufacturing and export belt that match your ICP." },
      { title: "Appointment Setting", desc: "Book qualified discovery calls with HQ decision-makers in Gurugram and Noida and with plant-level procurement leaders in Ludhiana, Panipat, and Faridabad." },
      { title: "Account-Based Marketing", desc: "Target named accounts across corporate, manufacturing, and export-house segments in the region." },
      { title: "Sales Outsourcing", desc: "Extend your North India BD coverage without adding regional headcount." },
    ],
    outcomes: [
      { label: "A Predictable Pipeline", desc: "Consistent qualified meetings across both the corporate HQ and industrial-belt segments of North India, instead of relying on referrals alone." },
      { label: "Shorter Sales Cycles", desc: "Conversations that start with the right decision-maker, whether that's a head-office buyer or a plant-level procurement lead." },
      { label: "Scalable Outreach", desc: "Capacity that flexes as you expand from Delhi NCR into Punjab, Haryana, or neighboring states." },
    ],
    cases: [],
    faqs: [
      { q: "Do you target both Delhi NCR corporate buyers and Punjab/Haryana manufacturers, or just one?", a: "Both — ICPs are built separately for HQ-based corporate buyers in Gurugram/Noida and for plant or export-house decision-makers in the Punjab and Haryana industrial belt, with messaging tailored to each." },
      { q: "Can outreach be timed around North India's trade fairs and fiscal-year budget cycles?", a: "Yes, where relevant event and budget-cycle data is available, outreach is sequenced to reach buyers when they're actively planning spend or attending regional trade shows." },
    ],
    finalCta: "Talk to a North India Growth Specialist",
  },

  "south-india": {
    seo: {
      title: "B2B Lead Generation in South India (Bengaluru, Chennai, Hyderabad) | MOTSB2B",
      description: "Generate qualified B2B leads and sales meetings for SaaS, IT, pharma, and manufacturing companies based in Bengaluru, Chennai, Hyderabad, and Coimbatore.",
    },
    hero: {
      eyebrow: "REGION · SOUTH INDIA",
      h1: "B2B Lead Generation for Companies in Bengaluru, Chennai & Hyderabad",
      h2: "Fill Your Pipeline With South India's Tech, Pharma & Engineering Buyers",
      intro: "South India covers some of the country's most technically sophisticated buyers — SaaS and deep-tech teams in Bengaluru, pharma and life-sciences leaders in Hyderabad, auto and healthtech decision-makers in Chennai, and precision-engineering buyers in Coimbatore. These conversations move fast and expect outreach that already understands the product category. We help South India-based B2B companies reach the right technical and procurement stakeholders in each of these hubs and convert them into qualified sales meetings.",
      cta: "Accelerate My Pipeline",
      imageId: "region-south-india",
    },
    areaServed: ["Bengaluru", "Chennai", "Hyderabad", "Coimbatore"],
    sectionOrder: ["howWeHelp", "outcomes", "comparison", "cases", "faqs"],
    comparisonTitle: "Built for South India, Not Generic Outreach",
    comparisonRows: [
      { traditional: "Generic contact lists", motsb2b: "ICP built around Bengaluru SaaS/IT, Hyderabad pharma/biotech, Chennai auto/healthtech, and Coimbatore engineering clusters" },
      { traditional: "Spray-and-pray email blasts", motsb2b: "Outreach that references the buyer's product category, tech stack, or regulatory context" },
      { traditional: "Leads handed off with no context", motsb2b: "Qualified meetings booked with technical evaluators and procurement leaders, with context notes" },
      { traditional: "Monthly volume reports", motsb2b: "Pipeline and conversion reporting tied to your CRM" },
    ],
    howWeHelpTitle: "How We Help South India Companies Grow",
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "Identify companies across Bengaluru's SaaS and IT ecosystem, Hyderabad's pharma and biotech corridor, Chennai's auto and healthtech base, and Coimbatore's engineering cluster that match your ICP." },
      { title: "Appointment Setting", desc: "Book qualified discovery calls with CTOs, technical evaluators, and procurement leaders across these hubs." },
      { title: "Account-Based Marketing", desc: "Target named accounts in the specific South India vertical and city cluster you serve best." },
      { title: "Sales Outsourcing", desc: "Extend your South India BD capacity without adding regional headcount." },
    ],
    outcomes: [
      { label: "A Predictable Pipeline", desc: "Consistent qualified meetings across South India's tech, pharma, and manufacturing hubs, instead of relying on inbound alone." },
      { label: "Faster Sales Cycles", desc: "Conversations that open with category and technical fit rather than a cold introduction." },
      { label: "Scalable Outreach", desc: "Capacity that flexes as you expand coverage from one South Indian city into others." },
    ],
    cases: [],
    faqs: [
      { q: "Do you tailor outreach differently for Bengaluru SaaS buyers versus Hyderabad pharma buyers?", a: "Yes — ICPs and messaging are built separately for each vertical and city cluster, so a SaaS buyer in Bengaluru and a life-sciences buyer in Hyderabad each get outreach relevant to their category." },
      { q: "Can you target technical evaluators specifically, not just procurement contacts?", a: "Yes, ICPs can be built to reach CTOs, engineering leads, and other technical evaluators alongside procurement, since South India buying committees often include both." },
    ],
    finalCta: "Talk to a South India Growth Specialist",
  },

  "east-india": {
    seo: {
      title: "B2B Lead Generation in East India (Kolkata, Bhubaneswar & Jamshedpur) | MOTSB2B",
      description: "Generate qualified B2B leads and sales meetings for trading houses, steel and engineering companies, and emerging IT firms across Kolkata, Bhubaneswar, and the eastern industrial belt.",
    },
    hero: {
      eyebrow: "REGION · EAST INDIA",
      h1: "B2B Lead Generation for Companies in Kolkata, Bhubaneswar & the Eastern Belt",
      h2: "Fill Your Pipeline With East India's Trading, Steel & Emerging Tech Buyers",
      intro: "East India's B2B economy is anchored by Kolkata's long-established trading houses and jute, engineering, and export businesses, the steel and mining-driven industrial belt around Jamshedpur and Ranchi, and a fast-growing IT and startup base in Bhubaneswar. Buyers here often value long-term relationships and clear, relevant introductions over aggressive volume outreach. We help East India-based B2B companies reach the right decision-makers across these segments and build a steady pipeline of qualified meetings.",
      cta: "Accelerate My Pipeline",
      imageId: "region-east-india",
    },
    areaServed: ["Kolkata", "Bhubaneswar", "Jamshedpur", "Ranchi"],
    sectionOrder: ["comparison", "faqs", "howWeHelp", "outcomes", "cases"],
    comparisonTitle: "Built for East India, Not Generic Outreach",
    comparisonRows: [
      { traditional: "Generic contact lists", motsb2b: "ICP built around Kolkata trading and export houses, the Jamshedpur/Ranchi steel and mining belt, and Bhubaneswar's IT and startup base" },
      { traditional: "Spray-and-pray email blasts", motsb2b: "Relationship-led, multi-touch outreach paced to fit longer East India decision cycles" },
      { traditional: "Leads handed off with no context", motsb2b: "Qualified meetings booked directly with owners, procurement heads, and technical leads, with context notes" },
      { traditional: "Monthly volume reports", motsb2b: "Pipeline and win-rate reporting tied to your CRM" },
    ],
    howWeHelpTitle: "How We Help East India Companies Grow",
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "Identify companies across Kolkata's trading and manufacturing base, the eastern steel and mining belt, and Bhubaneswar's growing IT sector that match your ICP." },
      { title: "Appointment Setting", desc: "Book qualified discovery calls with owner-operators, procurement heads, and technical decision-makers across the region." },
      { title: "Account-Based Marketing", desc: "Target named accounts in the East India verticals and clusters you serve best." },
      { title: "Sales Outsourcing", desc: "Extend your East India BD capacity without adding regional headcount." },
    ],
    outcomes: [
      { label: "A Predictable Pipeline", desc: "Consistent qualified meetings across East India's trading, industrial, and emerging tech segments, instead of relying on referrals and legacy networks alone." },
      { label: "Better-Fit Conversations", desc: "Outreach paced and framed to match the region's relationship-first buying culture." },
      { label: "Scalable Outreach", desc: "Capacity that flexes as you expand coverage from Kolkata into Bhubaneswar, Jamshedpur, or Ranchi." },
    ],
    cases: [],
    faqs: [
      { q: "Do you understand the difference between Kolkata's trading-house buyers and Bhubaneswar's newer tech companies?", a: "Yes — ICPs and messaging are built separately for established trading and manufacturing businesses in Kolkata and for the newer IT and startup base in Bhubaneswar, since their buying processes differ significantly." },
      { q: "Can outreach be paced for East India's typically longer, relationship-driven decision cycles?", a: "Yes, cadence and follow-up are adjusted to fit longer evaluation timelines rather than forcing a fast-close approach that doesn't fit the region's buying culture." },
    ],
    finalCta: "Talk to an East India Growth Specialist",
  },

  "west-india": {
    seo: {
      title: "B2B Lead Generation in West India (Mumbai, Pune & Gujarat) | MOTSB2B",
      description: "Generate qualified B2B leads and sales meetings for BFSI, manufacturing, and export companies based in Mumbai, Pune, Ahmedabad, and Surat.",
    },
    hero: {
      eyebrow: "REGION · WEST INDIA",
      h1: "B2B Lead Generation for Companies in Mumbai, Pune & Gujarat",
      h2: "Fill Your Pipeline With West India's Finance, Manufacturing & Export Buyers",
      intro: "West India spans Mumbai's dense BFSI and corporate-HQ base, Pune's manufacturing, auto, and IT hubs, and Gujarat's chemicals, pharma, textile, and export-driven MSME economy centered on Ahmedabad and Surat. These buyers move at different speeds and respond to different proof points — a Mumbai finance buyer and a Gujarat export manufacturer are rarely won over by the same pitch. We help West India-based B2B companies build outreach that fits each segment and turn it into a steady pipeline of qualified sales meetings.",
      cta: "Accelerate My Pipeline",
      imageId: "region-west-india",
    },
    areaServed: ["Mumbai", "Pune", "Ahmedabad", "Surat", "Gujarat"],
    sectionOrder: ["howWeHelp", "comparison", "outcomes", "cases", "faqs"],
    comparisonTitle: "Built for West India, Not Generic Outreach",
    comparisonRows: [
      { traditional: "Generic contact lists", motsb2b: "ICP built around Mumbai BFSI/corporate HQs, Pune manufacturing and IT, and Gujarat's chemicals, pharma, and export-MSME base" },
      { traditional: "Spray-and-pray email blasts", motsb2b: "Outreach that reflects each segment's buying cycle, from Mumbai's corporate approvals to Gujarat's owner-led decisions" },
      { traditional: "Leads handed off with no context", motsb2b: "Qualified meetings booked directly with finance, procurement, and owner-level decision-makers, with context notes" },
      { traditional: "Monthly volume reports", motsb2b: "Pipeline and win-rate reporting tied to your CRM" },
    ],
    howWeHelpTitle: "How We Help West India Companies Grow",
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "Identify companies across Mumbai's BFSI and corporate sector, Pune's manufacturing and IT base, and Gujarat's chemicals, pharma, and export-MSME cluster that match your ICP." },
      { title: "Appointment Setting", desc: "Book qualified discovery calls with finance and procurement leaders in Mumbai, operations and IT decision-makers in Pune, and owner-operators across Gujarat's export hubs." },
      { title: "Account-Based Marketing", desc: "Target named accounts in the West India vertical and city cluster you serve best." },
      { title: "Sales Outsourcing", desc: "Extend your West India BD capacity without adding regional headcount." },
    ],
    outcomes: [
      { label: "A Predictable Pipeline", desc: "Consistent qualified meetings across West India's finance, manufacturing, and export segments, instead of relying on referrals alone." },
      { label: "Shorter Sales Cycles", desc: "Conversations that open with the right stakeholder, whether that's a Mumbai finance approver or a Gujarat business owner." },
      { label: "Scalable Outreach", desc: "Capacity that flexes as you expand from one West India city or state into others." },
    ],
    cases: [],
    faqs: [
      { q: "Do you approach Mumbai BFSI buyers differently from Gujarat export manufacturers?", a: "Yes — ICPs and messaging are built separately for Mumbai's finance and corporate-HQ buyers and for Gujarat's owner-led export and manufacturing businesses, since their decision processes and pace differ." },
      { q: "Can you target Pune's manufacturing and IT companies as a distinct segment?", a: "Yes, Pune is treated as its own cluster with ICPs built around its mix of auto, manufacturing, and IT companies rather than folded into either Mumbai or Gujarat targeting." },
    ],
    finalCta: "Talk to a West India Growth Specialist",
  },
};

// ─── Layout ───────────────────────────────────────────────────────────────────

function RegionLayout({ slug, data }: { slug: string; data: RegionPageData }) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": data.hero.h1,
    "serviceType": "B2B Lead Generation",
    "description": data.seo.description,
    "provider": { "@type": "Organization", "name": "MOTSB2B" },
    "areaServed": data.areaServed.map((name) => ({ "@type": "Place", "name": `${name}, India` })),
  };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": data.faqs.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })) };

  const order = data.sectionOrder.filter((s) => s !== "cases" || data.cases.length > 0);

  // Light sections alternate white → grey in page order; the dark outcomes band sits outside the rhythm.
  let lightIndex = 0;
  const tones = order.map((s) => (s === "outcomes" ? "dark" : lightIndex++ % 2 === 0 ? "white" : "grey"));
  const lightSection = (tone: string) =>
    tone === "grey"
      ? { className: "py-24 px-6 border-y border-border", style: { background: "#f7f6f4" } }
      : { className: "py-24 px-6", style: { background: "#ffffff" } };

  const renderSection = (section: RegionSection, tone: string) => {
    switch (section) {
      case "comparison":
        return (
          <section {...lightSection(tone)}>
            <div className="max-w-[1280px] mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-10">
                <span className="text-eyebrow mb-4 block">THE DIFFERENCE</span>
                <MaskedHeading className="heading-2 max-w-2xl">{data.comparisonTitle}</MaskedHeading>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45 }} className="rounded-2xl border border-border overflow-hidden">
                <div className="grid grid-cols-2 bg-[#0e0e0e]">
                  <div className="px-4 sm:px-7 py-4 border-r border-white/10"><span className="text-white/40 text-xs font-semibold uppercase tracking-wider">{COMPARISON_HEADERS.traditional}</span></div>
                  <div className="px-4 sm:px-7 py-4"><span className="text-[11px] font-semibold uppercase tracking-wider" style={{ background: "linear-gradient(90deg,#cd3e2d,#e26c49)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{COMPARISON_HEADERS.motsb2b}</span></div>
                </div>
                {data.comparisonRows.map((row, i) => (
                  <div key={i} className={`grid grid-cols-2 border-t border-border ${i % 2 === 0 ? "bg-white" : "bg-[#f7f6f4]"}`}>
                    <div className="px-4 sm:px-7 py-5 border-r border-border flex items-start gap-3">
                      <div className="w-4 h-4 rounded-full border-2 border-[#d0d0d0] shrink-0 mt-0.5" />
                      <span className="text-[#5a5a5a] text-sm leading-relaxed">{row.traditional}</span>
                    </div>
                    <div className="px-4 sm:px-7 py-5 flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground text-sm leading-relaxed font-medium">{row.motsb2b}</span>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </section>
        );

      case "howWeHelp":
        return (
          <section {...lightSection(tone)}>
            <div className="max-w-[1280px] mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12">
                <span className="text-eyebrow mb-4 block">HOW WE HELP</span>
                <MaskedHeading className="heading-2 max-w-xl">{data.howWeHelpTitle}</MaskedHeading>
              </motion.div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {data.howWeHelp.map((h, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45, delay: i * 0.07 }} className="rounded-2xl p-7 border border-border bg-white card-premium flex flex-col gap-3">
                    <span className="font-mono text-[11px] text-primary uppercase tracking-wider opacity-70">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="font-semibold text-foreground text-base">{h.title}</h3>
                    <p className="text-[#3a3a3a] text-sm leading-relaxed">{h.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        );

      case "outcomes":
        return (
          <section className="py-24 px-6 relative overflow-hidden" style={{ background: "#0e0e0e" }}>
            <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
            <div className="relative z-10 max-w-[1280px] mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12">
                <span className="text-eyebrow-white mb-4 block">GROWTH OUTCOMES</span>
                <MaskedHeading className="font-sans font-bold text-white text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.1]" style={{ letterSpacing: "-0.02em" }}>What You Get</MaskedHeading>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {data.outcomes.map((o, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45, delay: i * 0.08 }} className="rounded-2xl p-7 flex flex-col gap-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}>
                    <div className="w-8 h-[3px] rounded-full" style={{ background: "linear-gradient(90deg,#cd3e2d,#e26c49)" }} />
                    <h3 className="font-semibold text-white text-base">{o.label}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{o.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        );

      case "cases":
        // Hidden until verified case studies are supplied (filtered out of `order`).
        return null;

      case "faqs":
        return (
          <section {...lightSection(tone)}>
            <div className="max-w-[1280px] mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}>
                  <span className="text-eyebrow mb-4 block">FAQs</span>
                  <MaskedHeading className="heading-2 mb-6">Questions we get from this region.</MaskedHeading>
                  <p className="text-[#3a3a3a] text-base leading-relaxed max-w-[38ch]">Direct answers to what businesses in this region ask before engaging.</p>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: 0.1 }}>
                  <RegionFAQ items={data.faqs} />
                </motion.div>
              </div>
            </div>
          </section>
        );
    }
  };

  return (
    <>
      <SEO title={data.seo.title} description={data.seo.description} canonical={`/regions/${slug}`} jsonLd={[serviceSchema, faqSchema]} fullTitle />
      <RegionHero {...data.hero} />
      <TrustBadgeStrip />

      {order.map((section, i) => <Fragment key={section}>{renderSection(section, tones[i])}</Fragment>)}

      <RegionFinalCTA cta={data.finalCta} />
    </>
  );
}

// ─── Dispatcher ───────────────────────────────────────────────────────────────

export function RegionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const data = slug ? REGION_PAGES[slug] : undefined;
  if (!slug || !data) return <NotFound />;
  return <RegionLayout slug={slug} data={data} />;
}
