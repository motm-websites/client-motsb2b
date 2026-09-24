import { Fragment, useState, useRef } from "react";
import { Link, useParams } from "wouter";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { CheckCircle, ArrowRight, ChevronDown } from "lucide-react";
import { SEO } from "@/components/SEO";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import { ImagePanel } from "@/components/ImagePanel";
import { images } from "@/data/images";
import { useContactModal } from "@/hooks/useContactModal";

// ─── Shared case study data (real numbers only) ───────────────────────────────

type CaseStudy = {
  imageId: string; sector: string; headline: string;
  metric: string; metricLabel: string; body: string;
};

const CASES: Record<string, CaseStudy> = {
  epc: {
    imageId: "case-epc", sector: "EPC & Environmental Services",
    headline: "From referral dependency to a structured pipeline",
    metric: "127", metricLabel: "EPC conversations initiated",
    body: "An EPC and environmental services company had no structured pipeline. MOTSB2B built the prospect universe and ran multi-channel outreach with disciplined follow-up — initiating 127 qualified conversations at a 92% follow-up rate across the sales cycle.",
  },
  precision: {
    imageId: "case-precision-mfg", sector: "Precision Component Manufacturing (MNC)",
    headline: "OEM decision-maker access at scale",
    metric: "$2.5M+", metricLabel: "pipeline value built",
    body: "A precision component MNC needed access to OEM buyers and production procurement heads. MOTSB2B identified the right accounts, mapped decision-making units, and delivered 150+ qualified leads resulting in a $2.5M+ pipeline.",
  },
  automation: {
    imageId: "case-automation", sector: "Industrial Automation",
    headline: "Enterprise ABM for long-cycle industrial accounts",
    metric: "Enterprise", metricLabel: "ABM programme delivered",
    body: "An industrial automation company targeting large enterprises required a structured ABM approach. MOTSB2B built named-account lists, mapped C-suite and engineering decision-makers, and executed sustained multi-stakeholder engagement.",
  },
  belts: {
    imageId: "case-belts", sector: "Industrial Belt Manufacturing — Export",
    headline: "International buyer identification for an export programme",
    metric: "300+", metricLabel: "accounts researched",
    body: "An industrial belt manufacturer expanding internationally needed a qualified importer and distributor list. MOTSB2B researched 300+ accounts across target geographies and identified 120+ qualified international buyers ready for direct outreach.",
  },
  steel: {
    imageId: "case-steel", sector: "Steel & Alloy Trading",
    headline: "MSME sales transformation through structured outreach",
    metric: "70+", metricLabel: "new customers added",
    body: "A steel and alloy trading business relied entirely on walk-ins and referrals. MOTSB2B built a structured outbound programme targeting MSMEs — resulting in 70+ new customers and approximately 30% business growth.",
  },
};

const ALL_TESTIMONIALS = [
  { quote: "Our sales team was spending too much time prospecting and not enough closing. MOTSB2B took over the full front-end of the pipeline and the quality of conversations we were having changed immediately.", attribution: "B2B Manufacturing Client", category: "Industrial Manufacturer" },
  { quote: "We had always relied on referrals. MOTSB2B gave us the first structured outbound programme we had ever run — and within 90 days we had meetings with companies we had been trying to access for years.", attribution: "Engineering Products Client", category: "Engineering & Components" },
  { quote: "The account research was the part that surprised us most. The level of detail — verified contacts, decision-maker roles, buying cycle stage — meant our team walked into every meeting informed.", attribution: "Capital Equipment Client", category: "Machinery & Equipment" },
  { quote: "We are in a long-cycle industry. MOTSB2B understood that from day one and built a nurture programme that kept us visible without being intrusive. The pipeline they built is real and trackable.", attribution: "Industrial Services Client", category: "Industrial Services" },
];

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

function CaseStudyCard({ cs, delay = 0 }: { cs: CaseStudy; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-white overflow-hidden flex flex-col card-premium"
    >
      <div className="aspect-video w-full shrink-0">
        <ImagePanel entry={images[cs.imageId]} aspectClass="aspect-video" />
      </div>
      <div className="p-7 flex flex-col flex-1">
        <div className="mb-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary bg-[rgba(205,62,45,0.08)] border border-primary/15 px-2.5 py-1 rounded-md">{cs.sector}</span>
        </div>
        <div className="text-[clamp(2rem,3.5vw,2.8rem)] font-bold leading-none mb-2 tabular-nums" style={{ backgroundImage: "linear-gradient(135deg,#cd3e2d 30%,#e26c49 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
          {cs.metric}
        </div>
        <p className="font-semibold text-foreground text-base mb-1">{cs.metricLabel}</p>
        <p className="text-[#5a5a5a] text-sm leading-relaxed mb-4 flex-1">{cs.body}</p>
        <div className="pt-4 border-t border-border">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9a9a9a]">{cs.headline}</span>
        </div>
      </div>
    </motion.div>
  );
}

function TestimonialCard({ t, delay = 0 }: { t: typeof ALL_TESTIMONIALS[0]; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl p-7 flex flex-col gap-4"
      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}
    >
      <div className="text-[48px] leading-none" style={{ backgroundImage: "linear-gradient(135deg,#cd3e2d,#e26c49)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", opacity: 0.5 }}>"</div>
      <p className="text-white/70 text-base leading-relaxed flex-1">{t.quote}</p>
      <div className="pt-4 border-t border-white/10">
        <div className="text-white/65 font-semibold text-sm">{t.attribution}</div>
        <div className="text-white/30 text-[11px] uppercase tracking-wider mt-1">{t.category}</div>
      </div>
    </motion.div>
  );
}

function IndustryFAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col gap-0">
      {items.map((item, idx) => (
        <div key={idx} className="relative border-b border-border last:border-b-0 pl-5">
          <motion.div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full origin-top" style={{ background: "linear-gradient(180deg,#cd3e2d 30%,#e26c49 100%)" }} initial={false} animate={{ scaleY: open === idx ? 1 : 0 }} transition={{ duration: 0.25 }} />
          <button onClick={() => setOpen(open === idx ? null : idx)} className="w-full flex items-center justify-between gap-6 py-5 text-left">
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

function IndustryFinalCTA({ cta }: { cta: string }) {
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

// ─── Shared hero block ────────────────────────────────────────────────────────

function IndustryHero({ eyebrow, h1, h2, intro, cta, imageId, short = false }: {
  eyebrow: string; h1: string; h2?: string; intro: string; cta: string; imageId: string; short?: boolean;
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
            <h1 className={`font-sans font-bold text-white ${short ? "text-[clamp(1.7rem,3.2vw,2.8rem)]" : "text-[clamp(1.9rem,3.8vw,3.2rem)]"} leading-[1.1] mb-3`} style={{ letterSpacing: "-0.025em" }}>
              {h1}
            </h1>
            {h2 && <p className="text-white/50 text-base font-medium mb-5">{h2}</p>}
            <p className={`text-white/65 text-base leading-relaxed max-w-[52ch] ${h2 ? "mb-10" : "mb-8"}`}>{intro}</p>
            <MagneticWrapper>
              <button type="button" onClick={() => openContactModal()} className="btn-primary">{cta} →</button>
            </MagneticWrapper>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="hidden lg:block h-[380px] rounded-2xl overflow-hidden shadow-2xl">
            <ImagePanel entry={images[imageId]} aspectClass="h-full w-full" className="rounded-2xl" loading="eager" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Page data registry ───────────────────────────────────────────────────────

type PageMeta = {
  seo: { title: string; description: string; fullTitle?: boolean };
  hero: { eyebrow: string; h1: string; h2?: string; intro: string; cta: string; imageId: string; short?: boolean };
  template: 1 | 2 | 3 | 4;
};

const PAGES: Record<string, PageMeta> = {
  "manufacturing-industrial-machinery": {
    seo: { title: "B2B Lead Generation Services for Manufacturing and Industrial Machinery", description: "MOTSB2B helps manufacturing and industrial machinery companies generate qualified B2B leads, reach decision-makers, and build a consistent sales pipeline.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "India's Leading B2B Lead Generation Agency for Manufacturing and Industrial Machinery Companies", h2: "Transform Your Manufacturing & Industrial Machinery Business With Data-Driven Sales Growth", intro: "Manufacturing and industrial machinery companies have strong delivery capability but often lack a structured system to reach the right buyers. We build that system — identifying decision-makers, running targeted outreach, and delivering qualified conversations that your sales team can convert.", cta: "Get More B2B Manufacturing Opportunities", imageId: "industry-machinery" },
    template: 1,
  },
  "precision-manufacturing-engineering": {
    seo: { title: "B2B Lead Generation Services for Precision Manufacturing & Engineering", description: "MOTSB2B helps Precision Manufacturing & Engineering Companies generate qualified B2B leads, reach industrial buyers and decision-makers, and build a stronger sales pipeline.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Growth Solutions for Precision Manufacturing & Engineering Companies", h2: "Reach Technical Decision-Makers and Build a Predictable Pipeline", intro: "Precision manufacturers need to reach OEM buyers, Tier-1 suppliers, and MNC procurement teams — not just purchasing, but engineering and quality heads who influence sourcing. We identify those contacts, map the decision-making unit, and build a qualified pipeline.", cta: "Build Your Precision Mfg Pipeline", imageId: "industry-precision-mfg" },
    template: 2,
  },
  "pumps-valves-compressors": {
    seo: { title: "B2B Lead Generation Services for Pumps, Valves & Compressors", description: "MOTSB2B helps pumps, valves, and compressor companies generate qualified B2B leads, reach industrial buyers and decision-makers, and build a stronger sales pipeline.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Growth Solutions for Pumps, Valves & Compressors Companies", intro: "Pump, valve, and compressor manufacturers operate in sectors with long procurement cycles, project-specific buying, and multiple technical stakeholders. We navigate that complexity — mapping the right contacts across EPC, process, and plant environments and building pipeline that your team can work.", cta: "Build Your PVC Pipeline", imageId: "industry-belts" },
    template: 3,
  },
  "energy-renewables": {
    seo: { title: "B2B Lead Generation Services for Energy & Renewables Companies", description: "MOTSB2B helps Energy & Renewables Companies generate qualified B2B leads, reach industrial buyers and decision-makers, and build a stronger sales pipeline.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Growth for Energy & Renewables Companies", intro: "Energy and renewables companies need to reach project developers, EPC contractors, utilities, and procurement teams — often against a short project window. We identify, qualify, and engage the right stakeholders before opportunities close.", cta: "Build Your Energy Sector Pipeline", imageId: "industry-epc", short: true },
    template: 4,
  },
  "electronics-electricals": {
    seo: { title: "B2B Lead Generation Services for Electronics and Electricals", description: "MOTSB2B helps Electronics and Electricals companies generate qualified B2B leads, reach industrial buyers and decision-makers, and build a stronger sales pipeline.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "India's B2B Lead Generation Agency for Electronics & Electricals Companies", h2: "Reach OEM, Industrial and Procurement Buyers Across India", intro: "Electronics and electrical equipment suppliers face a fragmented buyer landscape — OEMs, panel builders, system integrators, EPCs, and industrial end-users each with different requirements. We segment, target, and engage the right buyer type for your product.", cta: "Get More B2B Electrical Opportunities", imageId: "industry-automation" },
    template: 1,
  },
  "industrial-professional-services": {
    seo: { title: "B2B Lead Generation Services for Industrial & Professional Services Firms", description: "MOTSB2B helps Industrial & Professional Services Firms generate qualified B2B leads, reach industrial buyers and decision-makers, and build a stronger sales pipeline.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Growth Solutions for Industrial & Professional Services Firms", h2: "Reach Decision-Makers Who Buy Testing, Inspection, and Industrial Expertise", intro: "Industrial consulting, testing, inspection, and professional services firms depend on relationships — but relationships alone cannot build a scalable pipeline. We build the systematic outreach that puts your firm in front of the right buyers at the right time.", cta: "Build Your Services Pipeline", imageId: "industry-professional-services" },
    template: 2,
  },
  "b2b-technology-saas": {
    seo: { title: "B2B Lead Generation Services for B2B Technology and Saas Companies", description: "MOTSB2B helps B2B Technology and Saas Companies generate qualified B2B leads, reach industrial buyers and decision-makers, and build a stronger sales pipeline.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Growth Solutions for Technology & SaaS Companies", intro: "B2B technology and SaaS companies targeting industrial, manufacturing, and engineering buyers face long evaluation cycles, buying committees, and a need to educate before they can sell. We build the pipeline engine that keeps your solution visible and qualified — from first contact to sales-ready handoff.", cta: "Build Your B2B Tech Pipeline", imageId: "industry-b2b-tech" },
    template: 3,
  },
  "packaging-equipment": {
    seo: { title: "B2B Lead Generation Services for Packaging Equipment Companies", description: "MOTSB2B helps Packaging Equipment Companies generate qualified B2B leads, reach industrial buyers and decision-makers, and build a stronger sales pipeline.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Growth for Packaging Equipment Companies", intro: "Packaging equipment manufacturers need to reach production heads, plant managers, and procurement in FMCG, pharma, food, and industrial sectors — buyers with long approval cycles and multiple stakeholders. We identify those buyers and build qualified pipeline.", cta: "Build Your Packaging Equipment Pipeline", imageId: "industry-packaging", short: true },
    template: 4,
  },
  "engineering-products": {
    seo: { title: "B2B Lead Generation Services for Engineering Products", description: "MOTSB2B helps Engineering Products generate qualified B2B leads, reach industrial buyers and decision-makers, and build a stronger sales pipeline." },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Growth Solutions for Engineering Products Companies", h2: "Drive Qualified B2B Leads & Accelerate Sales for Your Engineering Products Business", intro: "Engineering products businesses — manufacturers of components, tools, fasteners, abrasives, and accessories — face a wide buyer universe with varied purchasing patterns. We segment, target, and engage the right accounts across OEM, MRO, and project-supply segments.", cta: "Build Your Engineering Products Pipeline", imageId: "industry-engineering-products" },
    template: 2,
  },
  "machinery-capital-equipment": {
    seo: { title: "B2B Lead Generation Services for Machinery & Capital Equipment Companies", description: "MOTSB2B helps Machinery & Capital Equipment Companies generate qualified B2B leads, reach industrial buyers and decision-makers, and build a stronger sales pipeline.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "India's B2B Lead Generation Agency for Machinery & Capital Equipment Companies", h2: "Navigate Long Buying Cycles and Reach the Decision-Makers Who Control Purchases", intro: "Machinery and capital equipment buyers take time — evaluation, approval committees, budget cycles, and competitive comparisons all slow the path to a purchase order. We build and maintain a qualified pipeline across that full cycle, keeping your business visible at every stage.", cta: "Get More Capital Equipment Opportunities", imageId: "industry-machinery" },
    template: 1,
  },
  "logistics-3pl-freight-warehousing": {
    seo: { title: "B2B Lead Generation for Logistics, 3PL & Freight Companies | MOTSB2B", description: "Generate qualified B2B leads and sales meetings for your logistics, 3PL, freight, or warehousing company with data-driven outreach and account-based marketing.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Lead Generation for Logistics, 3PL, Freight & Warehousing Companies", h2: "Fill Your Pipeline With Shippers Who Are Ready to Switch Providers", intro: "Long procurement cycles, multiple decision-makers, and RFP-driven buying make logistics sales slow and unpredictable. We help 3PL, freight, and warehousing providers identify in-market shippers, reach the right operations and procurement contacts, and build a steady pipeline of qualified meetings.", cta: "Accelerate My Pipeline", imageId: "industry-logistics-3pl-freight-warehousing", short: true },
    template: 4,
  },
  "it-services-software-development-msp": {
    seo: { title: "B2B Lead Generation for IT Services, Software Development & MSPs | MOTSB2B", description: "Generate qualified B2B leads and sales meetings for your IT services, software development, or managed services company with targeted outreach and ABM.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Lead Generation for IT Services, Software Development & MSPs", h2: "Fill Your Pipeline With Businesses Ready to Outsource or Upgrade IT", intro: "Buyers of IT services and managed support rarely respond to cold, generic pitches — they want proof of expertise and relevant context. We help IT services firms, software development shops, and MSPs find businesses actively looking to outsource development, migrate infrastructure, or replace an underperforming provider, and turn them into qualified sales conversations.", cta: "Accelerate My Pipeline", imageId: "industry-it-services-software-development-msp", short: true },
    template: 4,
  },
  "cybersecurity-cloud-ai": {
    seo: { title: "B2B Lead Generation for Cybersecurity, Cloud & AI Companies | MOTSB2B", description: "Generate qualified B2B leads and sales meetings for your cybersecurity, cloud, or AI company with data-driven outreach built for technical buying committees.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Lead Generation for Cybersecurity, Cloud & AI Companies", h2: "Fill Your Pipeline With Buyers Evaluating Security, Cloud & AI Solutions", intro: "Cybersecurity, cloud, and AI deals often involve technical evaluators, compliance stakeholders, and budget owners who all need convincing. We help these companies identify organizations with active risk, compliance, or transformation drivers, and build a pipeline of qualified meetings with the people who actually greenlight the purchase.", cta: "Accelerate My Pipeline", imageId: "industry-cybersecurity-cloud-ai", short: true },
    template: 4,
  },
  "hr-recruitment-staffing": {
    seo: { title: "B2B Lead Generation for HR, Recruitment & Staffing Firms | MOTSB2B", description: "Generate qualified B2B leads and sales meetings for your HR tech, recruitment, or staffing company with targeted outreach and account-based marketing.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Lead Generation for HR, Recruitment & Staffing Firms", h2: "Fill Your Pipeline With Companies Ready to Hire or Switch Providers", intro: "Hiring managers and HR leaders only respond when timing and message fit their current need. We help HR tech, recruitment, and staffing firms find companies with active hiring demand or provider dissatisfaction, and turn that timing into a steady flow of qualified sales meetings.", cta: "Accelerate My Pipeline", imageId: "industry-hr-recruitment-staffing", short: true },
    template: 4,
  },
  "healthtech-medtech": {
    seo: { title: "B2B Lead Generation for Healthtech & Medtech Companies | MOTSB2B", description: "Generate qualified B2B leads and sales meetings for your healthtech or medtech company with compliant, data-driven outreach to clinical and procurement buyers.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Lead Generation for Healthtech & Medtech Companies", h2: "Fill Your Pipeline With Healthcare Buyers Ready to Evaluate New Solutions", intro: "Selling into healthcare means navigating clinical stakeholders, procurement committees, and compliance requirements before a deal moves forward. We help healthtech and medtech companies identify providers, payers, and health systems with a genuine need, and build a pipeline of qualified meetings with the people who influence the buying decision.", cta: "Accelerate My Pipeline", imageId: "industry-healthtech-medtech", short: true },
    template: 4,
  },
  "fintech-b2b-finance": {
    seo: { title: "B2B Lead Generation for Fintech & B2B Finance Companies | MOTSB2B", description: "Generate qualified B2B leads and sales meetings for your fintech or B2B finance company with data-driven outreach built for risk-aware buyers.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Lead Generation for Fintech & B2B Finance Companies", h2: "Fill Your Pipeline With Financial Decision-Makers Ready to Buy", intro: "Fintech and B2B finance deals hinge on trust, compliance, and timing — buyers need to believe in your security and ROI before they'll take a call. We help fintech and finance companies identify organizations with active budget, compliance, or process-automation triggers, and convert that timing into qualified sales meetings.", cta: "Accelerate My Pipeline", imageId: "industry-fintech-b2b-finance", short: true },
    template: 4,
  },
  "telecom-managed-services": {
    seo: { title: "B2B Lead Generation for Telecom & Managed Services Providers | MOTSB2B", description: "Generate qualified B2B leads and sales meetings for your telecom or managed services company with targeted outreach and account-based marketing.", fullTitle: true },
    hero: { eyebrow: "INDUSTRY", h1: "B2B Lead Generation for Telecom & Managed Services Providers", h2: "Fill Your Pipeline With Businesses Ready to Switch or Upgrade Providers", intro: "Telecom and managed services deals are often won or lost at contract-renewal time, when buyers are actively comparing providers. We help telecom carriers and managed services providers identify businesses nearing renewal or experiencing service gaps, and turn that timing into a steady pipeline of qualified sales meetings.", cta: "Accelerate My Pipeline", imageId: "industry-telecom-managed-services", short: true },
    template: 4,
  },
};

// ─── TYPE 1 data ──────────────────────────────────────────────────────────────

type Type1Data = {
  challenges: { title: string; desc: string }[];
  subVerticals: { segment: string; buyerTypes: string; outreachNote: string }[];
  howWeHelp: { title: string; desc: string }[];
  outcomes: { label: string; desc: string }[];
  cases: CaseStudy[];
  faqs: { q: string; a: string }[];
};

const TYPE1_DATA: Record<string, Type1Data> = {
  "manufacturing-industrial-machinery": {
    challenges: [
      { title: "Long, multi-stakeholder buying cycles", desc: "Capital equipment decisions involve plant managers, procurement heads, engineering leads, and finance — each with different concerns and timelines. Outreach that only reaches one function rarely advances." },
      { title: "Credibility required before contact", desc: "Technical buyers expect suppliers to understand their process before they will engage. Generic outreach is dismissed immediately; industry-specific messaging takes significant effort to produce at scale." },
      { title: "Geographic spread of industrial clusters", desc: "Target accounts are concentrated in specific industrial clusters — Pune, Coimbatore, Rajkot, Faridabad — that require local knowledge and sector-specific segmentation to target effectively." },
      { title: "Referral dependency with no outbound system", desc: "Most manufacturers rely entirely on network referrals, exhibitions, and existing relationships. When those channels dry up, there is no alternative pipeline in place." },
      { title: "Limited visibility into pipeline quality", desc: "Without a structured system, it is impossible to know how many qualified opportunities are active, what stage they are at, and which require follow-up. Forecasting is guesswork." },
    ],
    subVerticals: [
      { segment: "Machine Tools & CNC", buyerTypes: "Plant managers, production heads, toolroom supervisors", outreachNote: "Technical credibility first; capability and lead time matter most" },
      { segment: "Material Handling Equipment", buyerTypes: "Warehouse heads, logistics managers, operations directors", outreachNote: "Multi-site buyers; segment by project vs. recurring supply" },
      { segment: "Process Machinery", buyerTypes: "Plant engineers, project managers, procurement", outreachNote: "Often project-specific; align outreach to capital approval cycles" },
      { segment: "Heavy Engineering & Fabrication", buyerTypes: "Project managers, EPC procurement, plant heads", outreachNote: "Relationship-heavy; persistence and follow-up volume are critical" },
      { segment: "SPM & Custom Automation", buyerTypes: "Industrial engineers, production heads, R&D leads", outreachNote: "Long evaluation cycle; multi-stakeholder from first meeting" },
    ],
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "We identify your ideal accounts across manufacturing verticals, map decision-makers by name and role, and run multi-channel outreach to generate qualified conversations." },
      { title: "B2B Appointment Setting", desc: "Pre-qualified meetings with plant managers, production heads, and procurement — so your team spends time on conversations that can convert, not cold screening." },
      { title: "Account-Based Marketing", desc: "Named-account programmes for high-value OEM and enterprise targets — with decision-unit mapping and multi-stakeholder engagement across the full buying cycle." },
      { title: "Market Research & Account Mapping", desc: "Build your total addressable account universe with verified contact data — segmented by sub-vertical, geography, and company size before any outreach begins." },
      { title: "Sales Outsourcing", desc: "A full embedded outbound function — researchers, outreach specialists, and coordinators — managing your pipeline development end to end without the headcount risk." },
    ],
    outcomes: [
      { label: "More Qualified Conversations", desc: "Every lead that reaches your team has been pre-qualified against your ICP — right company, right role, right buying context." },
      { label: "Reduced Dependence on Referrals", desc: "A structured outbound programme running in parallel with your existing network — so pipeline no longer stops when referrals slow down." },
      { label: "Visibility Into Your Pipeline", desc: "Weekly reporting on active opportunities, stage progression, and next actions — so leadership always knows what is in the funnel and what is stalling." },
      { label: "Access to New Account Segments", desc: "Systematic penetration of sub-verticals and geographies that your team has never been able to reach through conventional channels." },
    ],
    cases: [CASES.precision, CASES.automation],
    faqs: [
      { q: "How do you identify the right decision-makers in manufacturing companies?", a: "We research each target company individually — identifying the plant manager, production head, purchase manager, and relevant engineering contacts by name, role, and direct contact details. We do not rely on purchased lists. Every contact is verified before outreach begins." },
      { q: "Can you reach buyers in specific industrial clusters like Pune, Coimbatore, or Rajkot?", a: "Yes. Our outreach is geographically targeted by default. We can segment the account list by state, industrial cluster, or city and build outreach sequences calibrated to those specific markets." },
      { q: "How long before we see qualified meetings?", a: "Most engagements begin producing qualified conversations within 30 to 60 days. The first month is typically spent on ICP definition, account list build, and outreach setup. Meetings follow in the second month and pipeline builds progressively from there." },
      { q: "Do you work with manufacturers at any scale?", a: "We work with manufacturers from established SMEs through to large-scale MNCs. The outreach approach is adapted to the average deal size, sales cycle length, and account complexity that characterise your market. There is no minimum company size." },
      { q: "What makes your outreach different from a standard tele-calling service?", a: "A tele-calling service makes calls from a script. We build a full research-led outreach programme — ICP definition, account universe build, decision-maker mapping, personalised multi-channel sequences, and structured follow-up across 7+ touchpoints. The output is qualified pipeline, not a call log." },
    ],
  },

  "electronics-electricals": {
    challenges: [
      { title: "Fragmented buyer landscape", desc: "The electronics and electricals market includes OEMs, panel builders, system integrators, contractors, and industrial end-users — each segment buying differently and requiring distinct messaging and targeting logic." },
      { title: "Product specification influence at design stage", desc: "Many procurement decisions are influenced months before a purchase order is raised — at the design or specification stage by engineers and technical teams rather than purchasing. Missing that window means missing the deal." },
      { title: "Price sensitivity balanced with quality demand", desc: "Buyers demand competitive pricing but are often switching suppliers due to quality or reliability failures. Outreach must lead with credibility and capability before price conversations begin." },
      { title: "Short product cycles requiring constant pipeline activity", desc: "Shorter product lifecycles mean buyers are regularly evaluating new suppliers. The pipeline must stay active continuously — not only when existing relationships come up for renewal." },
      { title: "Reaching the right buyer type within a single company", desc: "A single target company may have an electrical engineer who specifies, a procurement manager who buys, and a plant head who approves. Reaching only one of these rarely progresses a deal." },
    ],
    subVerticals: [
      { segment: "Electronic Components & PCBs", buyerTypes: "Electronics engineers, R&D leads, procurement managers", outreachNote: "Spec-led; target design and engineering before procurement" },
      { segment: "Industrial Electricals & Switchgear", buyerTypes: "Electrical contractors, panel builders, site engineers", outreachNote: "Project-driven; align to project pipeline and site schedules" },
      { segment: "Control & Automation Systems", buyerTypes: "Automation engineers, system integrators, plant heads", outreachNote: "Technical evaluation required; multi-stakeholder from the start" },
      { segment: "OEM Component Supply", buyerTypes: "OEM procurement heads, production engineers, quality teams", outreachNote: "Long approval cycle; vendor qualification process is key barrier" },
    ],
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "We map your buyer segments — OEM, panel builder, system integrator, industrial end-user — and build verified contact data for the right person at each account type." },
      { title: "B2B Appointment Setting", desc: "Pre-qualified meetings with electronics engineers, procurement heads, and plant managers — conversations your team can convert without wading through unqualified interest." },
      { title: "Account-Based Marketing", desc: "Named-account programmes for high-value OEM and MNC targets — mapping engineering, quality, and procurement stakeholders and running coordinated multi-touch campaigns." },
      { title: "Market Research & Account Mapping", desc: "Full account universe builds by sub-vertical, geography, and buyer type — with verified decision-maker data ready for immediate outreach." },
      { title: "Digital Visibility & Authority Support", desc: "LinkedIn presence, thought leadership content, and search visibility improvements that reinforce your outreach with credibility signals when buyers research your brand." },
    ],
    outcomes: [
      { label: "Segment-Specific Pipeline", desc: "Separate pipelines by buyer type — OEM, panel builder, industrial — so your team engages each segment with the right context and proposition." },
      { label: "Earlier Specification Influence", desc: "Outreach to engineering and design contacts before procurement decisions are made — giving you a chance to be specified before competitive evaluation begins." },
      { label: "Reduced Buyer Acquisition Cost", desc: "A structured outbound system replaces expensive exhibitions and word-of-mouth as the primary source of new buyer relationships." },
      { label: "Geographic Reach Without Physical Presence", desc: "Systematic outreach to industrial clusters across India without requiring a regional sales force in every location." },
    ],
    cases: [CASES.precision, CASES.automation],
    faqs: [
      { q: "How do you segment buyers in the electronics and electricals market?", a: "We segment by buyer type — OEM, panel builder, system integrator, industrial end-user, contractor — and by product fit. Each segment receives different messaging and is handled through outreach sequences calibrated to how that buyer type evaluates and purchases." },
      { q: "Can you reach engineering decision-makers, not just procurement?", a: "Yes. We specifically identify and engage the technical influencers — electronics engineers, automation specialists, R&D leads — who specify products before procurement is involved. Reaching only purchasing misses the point of influence." },
      { q: "Do you have experience in the industrial electricals and switchgear segment?", a: "We have worked with industrial electrical equipment suppliers and understand the project-driven nature of that market — panel builders, site contractors, and electrical consultants are all buyer types we can reach systematically." },
      { q: "How quickly can a targeted account list be built for this sector?", a: "A verified account universe with decision-maker contacts for a defined sub-segment and geography can typically be completed within two to three weeks of engagement start." },
    ],
  },

  "machinery-capital-equipment": {
    challenges: [
      { title: "Multi-month buying cycles with approval committees", desc: "Capital equipment purchases require budget approval, technical evaluation, multiple supplier quotes, and sign-off from plant, finance, and management — a process that routinely takes 6 to 18 months from first contact." },
      { title: "Technical credibility is non-negotiable", desc: "Buyers will not engage with machinery suppliers who cannot demonstrate application knowledge. Outreach must be sector-specific, technically grounded, and credible from the first touchpoint." },
      { title: "Follow-up discipline across the full cycle", desc: "The average capital equipment deal requires 7 or more touchpoints before a serious conversation begins. Most companies have no system to maintain that follow-up discipline over a multi-month timeline." },
      { title: "Reaching the complete buying committee", desc: "Capital decisions involve plant operations, engineering, procurement, and finance. Outreach that only reaches one function — typically purchasing — fails to progress through the internal approval process." },
      { title: "Pipeline visibility in long-cycle sales", desc: "Without structured tracking, it is impossible to know which opportunities are at evaluation stage, which are dormant, and which have been lost to competitors. Planning is impossible without that visibility." },
    ],
    subVerticals: [
      { segment: "CNC Machining & Machine Tools", buyerTypes: "Plant managers, production heads, tool room leads", outreachNote: "Technical capability and lead time are primary qualifiers" },
      { segment: "Material Handling & Logistics Equipment", buyerTypes: "Operations directors, warehouse heads, logistics managers", outreachNote: "Often project-triggered; align to warehouse expansion or upgrade cycles" },
      { segment: "Hydraulics, Pneumatics & Power Transmission", buyerTypes: "Maintenance engineers, plant heads, OEM procurement", outreachNote: "MRO and project supply; segment by account type for targeting" },
      { segment: "Printing & Packaging Machinery", buyerTypes: "Production managers, plant heads, FMCG procurement", outreachNote: "FMCG and pharma buyers; capital approval cycles are long" },
      { segment: "Energy & Utility Equipment", buyerTypes: "Project engineers, facility managers, utility procurement", outreachNote: "Spec-sensitive; align outreach to infrastructure project timelines" },
    ],
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "We identify your ideal-fit accounts, map all key decision-makers across the buying committee, and run structured multi-channel outreach to generate qualified first conversations." },
      { title: "Long-Cycle Lead Nurturing", desc: "Systematic follow-up across the full 6–18 month buying cycle — keeping your business visible with relevant touchpoints while buyers complete their internal evaluation." },
      { title: "Account-Based Marketing", desc: "Named-account programmes for high-value enterprise and OEM targets — tracking stakeholder engagement across the full decision-making unit over time." },
      { title: "Market Research & Account Mapping", desc: "A fully mapped account universe by sub-vertical, geography, and company size — with verified contact data for every decision-making role before outreach begins." },
      { title: "Sales Outsourcing", desc: "An embedded outbound team managing your full pipeline function — research, outreach, qualification, and CRM reporting — without the cost of building it internally." },
    ],
    outcomes: [
      { label: "Qualified Pipeline Across Long Cycles", desc: "A structured pipeline of active opportunities at different stages — so your team always has conversations to advance and forecasts to rely on." },
      { label: "Complete Buying Committee Reach", desc: "Systematic engagement with plant, engineering, procurement, and finance — not just the purchasing contact who cannot approve a capital spend." },
      { label: "Consistent Follow-Up Discipline", desc: "7+ touchpoints per prospect maintained across the full buying timeline — the follow-up consistency that most internal teams cannot sustain." },
      { label: "Faster Time to First Qualified Meeting", desc: "A researched, targeted approach means the first meetings that do happen are with the right people at the right time — not cold calls to the wrong contact." },
    ],
    cases: [CASES.automation, CASES.precision],
    faqs: [
      { q: "How do you maintain follow-up across a 12–18 month capital equipment buying cycle?", a: "We build structured nurture sequences for each prospect — timed touchpoints across calling, email, and LinkedIn — that keep your business visible without being intrusive. The cadence is adjusted based on buyer engagement signals throughout the cycle." },
      { q: "Can you reach all stakeholders in the buying committee, not just procurement?", a: "Yes. We identify and map all relevant stakeholders — plant heads, engineering managers, finance directors, and procurement teams — and build separate outreach tracks for each role. Capital equipment is a committee decision and we engage it as one." },
      { q: "Do you have experience with the Indian machinery market specifically?", a: "We work exclusively with B2B industrial companies across India. Our team understands the geography of Indian manufacturing clusters, the buying patterns in capital equipment, and the decision-making structures specific to Indian industrial organisations." },
      { q: "What is a realistic timeline for seeing pipeline results?", a: "Account research and list build typically takes two to three weeks. Outreach begins in week three or four, and the first qualified conversations usually appear in weeks five to eight. The pipeline builds progressively — capital equipment sales are not fast, and our approach is calibrated to that reality." },
    ],
  },
};

// ─── TYPE 2 data ──────────────────────────────────────────────────────────────

type IcpRole = { role: string; concerns: string; howWeEngage: string };
type Type2Data = {
  icpRoles: IcpRole[];
  howWeHelp: { title: string; desc: string }[];
  complianceTitle: string;
  compliancePoints: string[];
  outcomes: { label: string; desc: string }[];
  cases: CaseStudy[];
  faqs: { q: string; a: string }[];
};

const TYPE2_DATA: Record<string, Type2Data> = {
  "precision-manufacturing-engineering": {
    icpRoles: [
      { role: "Head of Procurement / Purchase Manager", concerns: "Vendor reliability, lead time, price competitiveness, quality certification", howWeEngage: "Direct outreach with capability credentials; positioned as a shortlist evaluation rather than a cold pitch" },
      { role: "Design & Engineering Head", concerns: "Dimensional accuracy, material specification compliance, technical support capability", howWeEngage: "Technical-led messaging; approached before procurement involvement to influence specification" },
      { role: "Quality Manager / QA Lead", concerns: "Tolerance consistency, inspection process, rejection rates, traceability", howWeEngage: "Credibility-first outreach; quality proof points are lead messaging hooks" },
      { role: "Plant Manager / Production Head", concerns: "Delivery reliability, manufacturing flexibility, capacity scalability", howWeEngage: "Operations-focused messaging; outreach aligned to production planning cycles" },
      { role: "MD / CEO / Business Owner", concerns: "Strategic fit, long-term supply partnership, commercial reliability", howWeEngage: "Senior-level ABM outreach for key accounts; relationship-building cadence over time" },
    ],
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "We identify OEM buyers, Tier-1 suppliers, and MNC procurement teams — building verified contact data for every relevant role before outreach begins." },
      { title: "Account-Based Marketing", desc: "Named-account programmes for high-value MNC and OEM targets — mapping the full decision-making unit and engaging each stakeholder with role-specific messaging." },
      { title: "Market Research & Account Mapping", desc: "Full account universe build — company-level data and verified decision-maker contacts across your defined market, segmented by sub-vertical and geography." },
      { title: "Sales Pipeline Development", desc: "A structured pipeline function — from first contact through qualification and handoff — with weekly reporting on opportunity stage, pipeline value, and next actions." },
    ],
    complianceTitle: "Data and research you can trust.",
    compliancePoints: [
      "Powered by MOTM Technologies — the technology platform behind our data and outreach infrastructure",
      "All contact data is manually verified by our research team before it enters any outreach sequence",
      "Prospect records are built from trusted B2B data sources — trade registries, professional networks, and direct verification",
      "Secure data handling protocols applied across all client account data — no sharing across accounts",
    ],
    outcomes: [
      { label: "Access to MNC and OEM Buyers", desc: "Systematic entry into MNC procurement ecosystems and OEM supply chains that are otherwise inaccessible through referrals alone." },
      { label: "Multi-Stakeholder Engagement", desc: "Coordinated outreach to engineering, quality, production, and procurement — covering the full decision-making unit at key accounts." },
      { label: "Qualified Pipeline With Verified Contacts", desc: "A pipeline built from researched, verified data — not purchased lists — with every contact matched to your ICP and validated before outreach." },
      { label: "Predictable Lead Flow", desc: "A repeatable outbound system running continuously — so pipeline does not stop when the exhibition season ends or referrals slow down." },
    ],
    cases: [CASES.precision, CASES.epc],
    faqs: [
      { q: "How do you penetrate closed MNC vendor registration systems?", a: "We identify and engage stakeholders outside the formal vendor registration process — engineering and quality heads who can internally advocate for a new supplier, and C-suite contacts who can create exceptions to preferred vendor lists. Getting in front of the right internal champion is often more effective than registering blind." },
      { q: "Can you reach both technical and commercial decision-makers at the same company?", a: "Yes. We build multi-role outreach tracks for each target account — engineering-focused messaging for technical influencers and commercially-oriented messaging for procurement and management. Both tracks run in parallel and are coordinated to avoid conflicting signals." },
      { q: "Do you work with precision manufacturers outside of automotive OEM supply?", a: "We work with precision manufacturers supplying into aerospace, medical devices, heavy engineering, electronics, and general industrial OEM segments — not exclusively automotive. The outreach is adapted to the specific buyer type and quality framework for each vertical." },
      { q: "How do you verify the quality and accuracy of decision-maker data?", a: "Every contact record is researched individually by our team — cross-referenced across LinkedIn, company websites, and trade sources. We do not use bulk-scraped data. Records are verified before they enter outreach, and we update data when contacts respond to confirm or correct details." },
    ],
  },

  "industrial-professional-services": {
    icpRoles: [
      { role: "Head of Engineering / Project Manager", concerns: "Technical competence, turnaround time, accreditation and sector experience", howWeEngage: "Credibility-first outreach referencing sector-specific delivery capability" },
      { role: "Head of Procurement / Purchase Manager", concerns: "Vendor approval process, commercial terms, scope coverage, reliability", howWeEngage: "Direct outreach with service scope credentials; positioned as a structured evaluation" },
      { role: "Quality / Compliance Manager", concerns: "Regulatory alignment, certification validity, audit-readiness, documentation", howWeEngage: "Compliance-led messaging; addresses risk and liability before commercial discussion" },
      { role: "Plant Manager / Operations Director", concerns: "Operational continuity, service speed, supplier relationships", howWeEngage: "Operational-impact messaging; outreach aligned to plant turnaround cycles" },
      { role: "MD / CEO / Business Owner", concerns: "Strategic value, long-term partnership, commercial reliability", howWeEngage: "Senior ABM outreach for key accounts; relationship-led cadence over time" },
    ],
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "We identify engineering, procurement, and operations decision-makers at your target accounts — built from primary research and verified before outreach begins." },
      { title: "Account-Based Marketing", desc: "Named-account programmes for strategic clients — mapping every relevant stakeholder and running personalised, multi-touch campaigns over the full evaluation timeline." },
      { title: "B2B Appointment Setting", desc: "Pre-qualified meetings with the right decision-maker — so your business development resource is spent on conversations that can convert, not introductory cold calls." },
      { title: "Market Research & Account Mapping", desc: "A full account universe build — segmented by sector, service need, and geography — with verified contact data for every relevant role at every target account." },
    ],
    complianceTitle: "Research and data you can rely on.",
    compliancePoints: [
      "Powered by MOTM Technologies — the platform behind our research and outreach infrastructure",
      "All prospect data is manually verified by our research team before entering outreach sequences",
      "Contact records are built from trusted B2B sources — professional networks, trade directories, and direct verification",
      "Client account data is handled securely — never shared across accounts or used for purposes beyond the active engagement",
    ],
    outcomes: [
      { label: "A Pipeline Beyond Your Current Network", desc: "A structured outbound programme that generates new business conversations outside your existing relationship network." },
      { label: "Faster Time to First Meeting", desc: "Pre-qualified introductions to decision-makers — your team walks into conversations with context, not cold." },
      { label: "Multi-Sector Coverage Without Multi-Sector Teams", desc: "Outreach segmented by sector and service type — reaching engineering, pharma, manufacturing, and infrastructure buyers without building separate internal sales teams for each." },
      { label: "Consistent Follow-Up Across Long Evaluation Cycles", desc: "Professional services engagements are often decided over months. Our follow-up system keeps your firm visible throughout that evaluation without requiring your team to chase." },
    ],
    cases: [CASES.epc, CASES.steel],
    faqs: [
      { q: "Can you generate leads for testing and inspection services specifically?", a: "Yes. Testing, inspection, and certification services are a specific focus area. We identify the quality managers, plant heads, and operations directors at target companies who commission these services, and we run outreach that leads with your accreditation, turnaround time, and sector experience." },
      { q: "How do you target clients who use multiple professional service types?", a: "We segment by primary service type — testing, inspection, consulting, certification, training — and build separate outreach tracks for each service line if required. Accounts that buy multiple service types are flagged for cross-sell engagement after initial qualification." },
      { q: "Professional services rely heavily on relationships. Can outreach actually work?", a: "Outreach does not replace relationships — it opens the door to them. The goal is a qualified first meeting with the right decision-maker. Whether that becomes a long-term relationship depends on the delivery quality and the team's follow-through. We create the opening; you close it." },
      { q: "What does a typical engagement look like for a professional services firm?", a: "We start with ICP definition — which sectors, which service types, which buyer roles. We then build a verified account universe and run outreach across calling, email, and LinkedIn. The first qualified meetings typically appear within 30 to 60 days of outreach start." },
    ],
  },

  "engineering-products": {
    icpRoles: [
      { role: "Head of Purchase / Procurement Manager", concerns: "Price, vendor reliability, lead time, minimum order quantities", howWeEngage: "Commercial outreach positioned around reliability and lead time before price comparison" },
      { role: "Production / Manufacturing Engineer", concerns: "Technical specification fit, material quality, dimensional accuracy", howWeEngage: "Technical-led outreach referencing specific application use cases and quality standards" },
      { role: "Maintenance Manager / MRO Buyer", concerns: "Availability, fast replenishment, cross-compatibility with existing equipment", howWeEngage: "MRO-specific messaging; urgency and availability are primary hooks" },
      { role: "Project Procurement / Site Engineer", concerns: "Project-specific quantities, delivery to site, vendor qualification speed", howWeEngage: "Project-aligned outreach; timed to project award or construction phase" },
      { role: "MD / Plant Head / Business Owner", concerns: "Strategic supplier relationships, consolidated sourcing, commercial value", howWeEngage: "Relationship-level outreach for key accounts; long-term partnership positioning" },
    ],
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "We segment your buyer universe by type — OEM, MRO, project supply — and build targeted prospect lists with verified decision-maker data for each segment." },
      { title: "B2B Appointment Setting", desc: "Pre-qualified meetings with procurement heads, production engineers, and plant managers — so your sales team engages decision-makers, not gatekeepers." },
      { title: "Account-Based Marketing", desc: "Named-account campaigns for high-value OEM and project-supply targets — engaging the full buying committee with coordinated, account-specific messaging." },
      { title: "Market Research & Account Mapping", desc: "Total addressable market analysis and full account universe build — segmented by end-market, geography, and company size with decision-maker data for every target role." },
      { title: "Sales Outsourcing", desc: "An embedded outbound team running your full pipeline development function — from research and outreach through qualification and CRM reporting." },
    ],
    complianceTitle: "Verified data — not purchased lists.",
    compliancePoints: [
      "Powered by MOTM Technologies — the technology infrastructure behind our research and outreach operations",
      "Every contact record is built through manual research — not scraped from directories or purchased from data brokers",
      "Prospect data is cross-verified across professional networks, trade registries, and company websites before outreach begins",
      "Client data is managed securely under strict access controls — never shared across client accounts",
    ],
    outcomes: [
      { label: "More Qualified B2B Leads", desc: "Verified, ICP-matched leads delivered to your team — pre-qualified against buying authority, company fit, and product need." },
      { label: "Faster Sales Cycle Progression", desc: "Pre-qualified introductions replace cold first contact — your team starts conversations with context, cutting the early-stage qualification work." },
      { label: "Increased Market Visibility", desc: "Systematic outreach keeps your business visible across your target market — not just with existing accounts but with prospects you have never previously reached." },
      { label: "Sustainable Revenue Pipeline", desc: "A repeatable outbound system that generates pipeline continuously — so revenue growth is not dependent on exhibitions, referrals, or one-off campaigns." },
    ],
    cases: [CASES.precision, CASES.epc],
    faqs: [
      { q: "How do you differentiate between OEM supply and MRO outreach for engineering products?", a: "OEM supply outreach targets production engineers, R&D leads, and procurement at manufacturers who build products incorporating your components. MRO outreach targets maintenance managers and facility teams who buy for repair and replenishment. The two require completely different messaging and contact strategies — we run them as separate tracks." },
      { q: "Can you reach procurement in specific industrial sectors — automotive, FMCG, pharma?", a: "Yes. We segment the account universe by end-market sector and build separate outreach tracks for each. Automotive OEM buyers receive messaging calibrated to their qualification processes; FMCG procurement receives a different value proposition. Sector-specific targeting is standard practice for us." },
      { q: "What is the minimum engagement period for an engineering products outreach programme?", a: "Most engineering products businesses see the first qualified meetings within 30 to 60 days. We recommend a minimum three-month engagement to allow for full account list build, outreach optimisation, and meaningful pipeline development — single-month campaigns rarely produce enough data to optimise against." },
      { q: "Can you support export market development for engineering products?", a: "Yes. We have specific capability for international buyer identification — mapping importers, distributors, and OEM buyers in target geographies. The Belt Manufacturing export programme (300+ accounts researched, 120+ qualified buyers identified) is an example of this applied to an industrial components business." },
    ],
  },
};

// ─── TYPE 3 data ──────────────────────────────────────────────────────────────

type Type3Data = {
  narrativeTitle: string;
  narrativeBody: string[];
  howWeHelp: { title: string; desc: string }[];
  complianceTitle: string;
  compliancePoints: string[];
  outcomes: { label: string; desc: string }[];
  cases: CaseStudy[];
  faqs: { q: string; a: string }[];
};

const TYPE3_DATA: Record<string, Type3Data> = {
  "pumps-valves-compressors": {
    narrativeTitle: "The project and tender cycle — and why standard lead gen fails here.",
    narrativeBody: [
      "Pumps, valves, and compressors are almost never purchased on impulse. Capital equipment buying in process industries follows a structured cycle: a project is conceived, engineering consultants or in-house engineers produce specifications, a tender is issued (formally or informally), multiple suppliers quote, and a decision is made — often over six to eighteen months.",
      "Most standard lead generation approaches arrive too late in this cycle — reaching procurement after the specification has already been written around a competitor's product, or after the preferred vendor has already been quietly selected. By the time an unsolicited call arrives, the decision is effectively made.",
      "The right approach starts earlier and reaches further into the account. We identify EPC contractors and project managers while projects are at the design phase. We reach plant engineers and maintenance heads who influence the next replacement or upgrade cycle. We engage procurement teams at the shortlisting stage — not after the shortlist is closed.",
      "Sustained, multi-touch outreach across the full project cycle — not a single campaign at tender stage — is the only way to build a real pipeline in this sector. That is what we build.",
    ],
    howWeHelp: [
      { title: "Project & EPC Buyer Identification", desc: "We identify EPC contractors, project consultants, and project procurement teams at the design and specification stage — before specifications are finalised and shortlists are closed." },
      { title: "Plant & Maintenance Outreach", desc: "We reach plant engineers, maintenance managers, and facility heads at process-industry accounts — identifying replacement, upgrade, and MRO buying triggers through structured outreach." },
      { title: "Multi-Stakeholder Engagement", desc: "PVC buying decisions involve plant engineers, projects, procurement, and sometimes engineering consultants. We map the full decision-unit and run coordinated outreach to each stakeholder role." },
      { title: "Long-Cycle Lead Nurturing", desc: "Persistent follow-up across the full 6–18 month project and procurement cycle — keeping your company visible at every stage without requiring your team to maintain that cadence manually." },
      { title: "Market Research & Account Mapping", desc: "Full account universe build across EPC, process industry, chemical, pharma, power, and water — with verified decision-maker contacts segmented by buyer role and sector." },
    ],
    complianceTitle: "Responsible data and outreach practices.",
    compliancePoints: [
      "Powered by MOTM Technologies — the platform behind our research and outreach infrastructure",
      "All prospect data is manually verified by our research team before any outreach sequence begins",
      "Contact information is sourced from trusted B2B data sources — professional networks, trade directories, and direct verification — not bulk-purchased databases",
      "Secure data handling applied to all client account data and contact records throughout the engagement",
    ],
    outcomes: [
      { label: "Earlier Entry Into the Project Cycle", desc: "Systematic identification of projects and accounts at the specification stage — not after the shortlist has already been closed around a competitor." },
      { label: "Qualified Pipeline Across Process Industries", desc: "Active opportunities across EPC, chemical, pharma, power, and water — the full range of sectors that buy pumps, valves, and compressors." },
      { label: "Sustained Visibility Across Long Cycles", desc: "Follow-up systems that keep your company visible across the full procurement cycle without requiring your team to chase each contact individually." },
    ],
    cases: [CASES.automation, CASES.belts],
    faqs: [
      { q: "How do you identify which projects are active and in the specification phase?", a: "We research project pipelines through EPC contractor networks, public tender announcements, and direct engagement with project teams. Where project-specific intelligence is available, we use it to time outreach to the specification phase. Where it is not, we build relationships with the engineering teams who influence specifications across multiple projects." },
      { q: "Can you reach engineering consultants who write specifications for PVC procurement?", a: "Yes. Engineering consultants and PMC firms are often the most valuable contact in the PVC buying chain — they write the specifications that determine who gets shortlisted. We identify and engage relevant consultants as a separate outreach track alongside direct end-customer outreach." },
      { q: "Our sales cycles are 12 to 18 months. Can outreach actually produce results in that timeframe?", a: "Outreach does not shorten the buying cycle — it starts the pipeline earlier and sustains visibility throughout it. The goal is to have more active opportunities at all stages of the cycle simultaneously, so revenue becomes more predictable even though individual deals take time." },
      { q: "We sell to both project buyers and MRO/maintenance buyers. Can you target both?", a: "Yes. We run separate outreach tracks for project procurement and MRO/maintenance buying — with different messaging, different contact targeting, and different follow-up cadences appropriate to each buying pattern." },
    ],
  },

  "b2b-technology-saas": {
    narrativeTitle: "The B2B technology evaluation cycle — and what your pipeline approach needs to account for.",
    narrativeBody: [
      "B2B technology and SaaS companies face a buying process fundamentally different from product sales. A decision to adopt a new software platform, IoT solution, or enterprise technology involves multiple stakeholders — IT, operations, finance, and often legal — each with a different evaluation lens and a different approval threshold.",
      "The process typically includes an initial awareness phase, followed by a structured evaluation (often involving a proof of concept or pilot), an internal business case, procurement involvement, and final senior approval. This sequence routinely takes 6 to 12 months for enterprise-tier deals and 3 to 6 months even for mid-market decisions.",
      "Generic outreach that fails to account for where a buyer is in this process lands at the wrong moment — too early to be taken seriously, or too late after an alternative has already been shortlisted. The right outreach enters the evaluation cycle at the right stage, with messaging calibrated to each stakeholder's specific concern.",
      "We build outreach programmes that map the full buying committee, engage each role with the right message at the right time, and sustain visibility across the evaluation cycle — from first contact through to qualified sales-ready handoff.",
    ],
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "We identify target companies, map the buying committee — IT, operations, finance, C-suite — and build verified contact data for each role before any outreach begins." },
      { title: "Account-Based Marketing", desc: "Named-account programmes for strategic enterprise targets — coordinated multi-stakeholder engagement calibrated to the evaluation cycle and each contact's decision-making role." },
      { title: "B2B Appointment Setting", desc: "Pre-qualified discovery meetings with operations heads, IT directors, and C-suite — where your solution has already been positioned and initial interest established before your team gets on the call." },
      { title: "Sales Pipeline Development", desc: "A full pipeline function — from first contact through evaluation, qualification, and handoff — with weekly reporting on opportunity stage, engagement status, and next actions." },
      { title: "Digital Visibility & Authority Support", desc: "LinkedIn presence, thought leadership content, and search visibility improvements so that when a prospect searches your company after receiving an outreach message, what they find builds trust." },
    ],
    complianceTitle: "Data handling and privacy — what we do.",
    compliancePoints: [
      "Powered by MOTM Technologies — the platform behind our research, data, and outreach infrastructure",
      "All contact data is sourced from professional networks and publicly available B2B sources — no consumer data, no scraped personal information",
      "Prospect records are manually verified by our research team before entry into outreach sequences",
      "Client account data and prospect information is handled under strict access controls — never shared across accounts or used for third-party purposes",
    ],
    outcomes: [
      { label: "Qualified Buying Committee Engagement", desc: "Outreach that reaches IT, operations, and finance at the same account — not just one stakeholder who cannot progress a decision alone." },
      { label: "Shorter Path to Qualified Pipeline", desc: "Pre-qualified introductions replace cold outreach — your sales team enters conversations where the business context and initial interest are already established." },
      { label: "Consistent Visibility Across Long Evaluation Cycles", desc: "A nurture programme that keeps your solution in front of evaluating stakeholders across the 3–12 month B2B technology buying timeline." },
    ],
    cases: [CASES.automation, CASES.precision],
    faqs: [
      { q: "Can you reach industrial and manufacturing companies for B2B technology solutions specifically?", a: "Yes. We work with B2B technology companies targeting industrial, manufacturing, and engineering buyers — a segment we understand well. We know the decision-maker structure, the IT adoption barriers, and the operational stakeholders who influence technology purchases in manufacturing organisations." },
      { q: "How do you handle the education component of tech sales in the outreach?", a: "We do not try to sell in the first message. The outreach goal is to establish relevance and generate a discovery conversation — not to close the deal. Messaging is calibrated to create curiosity and demonstrate sector understanding, not to push for commitment before a buyer has had a chance to evaluate." },
      { q: "Can you support both enterprise and mid-market outreach in the same programme?", a: "Yes. We run separate outreach tracks for enterprise and mid-market targets — different messaging, different contact roles, and different follow-up cadences appropriate to each segment's buying process and timeline." },
      { q: "Do you support POC pipeline development specifically?", a: "We can qualify for POC intent as part of the outreach qualification process — identifying accounts where the evaluation is at a stage where a proof of concept conversation makes sense, and flagging those as high-priority opportunities for your team." },
    ],
  },
};

// ─── TYPE 4 data ──────────────────────────────────────────────────────────────

type Type4Section = "comparison" | "howWeHelp" | "outcomes" | "cases" | "faqs";

const TYPE4_DEFAULT_ORDER: Type4Section[] = ["comparison", "howWeHelp", "outcomes", "cases", "faqs"];

type Type4Data = {
  comparisonTitle: string;
  comparisonHeaders?: { traditional: string; motsb2b: string };
  comparisonRows: { traditional: string; motsb2b: string }[];
  howWeHelpTitle?: string;
  howWeHelp: { title: string; desc: string }[];
  outcomesTitle?: string;
  outcomes: { label: string; desc: string }[];
  /** Empty = section hidden (only verified case studies are ever shown). */
  cases: CaseStudy[];
  faqs: { q: string; a: string }[];
  /** Per-page section order between hero and final CTA; defaults to TYPE4_DEFAULT_ORDER. */
  sectionOrder?: Type4Section[];
  finalCta?: string;
  /** Emit FAQPage JSON-LD alongside the Service schema. */
  faqSchema?: boolean;
};

const NEW_INDUSTRY_COMPARISON_HEADERS = { traditional: "Traditional B2B Agency", motsb2b: "MOTSB2B for This Industry" };

const TYPE4_DATA: Record<string, Type4Data> = {
  "energy-renewables": {
    comparisonTitle: "Traditional agency outreach vs. MOTSB2B for energy and renewables.",
    comparisonRows: [
      { traditional: "Generic outreach lists purchased from directories — not verified for your specific sector", motsb2b: "Researched account universe built from EPC contractors, developers, utilities, and project procurement teams" },
      { traditional: "Single-channel email campaigns that miss decision-makers who do not respond to cold email", motsb2b: "Multi-channel outreach across calling, email, and LinkedIn — coordinated to reach the right stakeholder at the right moment" },
      { traditional: "No sector knowledge — messaging that could apply to any industry", motsb2b: "Energy and renewables-specific messaging calibrated to EPC cycles, project timelines, and procurement structures" },
      { traditional: "Activity metrics only: emails sent, calls made — not pipeline outcomes", motsb2b: "Pipeline metrics: qualified conversations initiated, meetings booked, and handoff quality tracked weekly" },
      { traditional: "Campaign approach — active for a defined period, then stopped", motsb2b: "Continuous outreach programme that builds pipeline throughout the project cycle, not just at peak tender season" },
    ],
    howWeHelp: [
      { title: "EPC & Developer Outreach", desc: "We identify and engage EPC contractors, project developers, and project procurement teams in solar, wind, power distribution, and energy management — at the project planning and specification stage." },
      { title: "Account-Based Marketing", desc: "Named-account programmes for strategic targets — utilities, large EPC firms, and renewable energy developers — with multi-stakeholder engagement across project, procurement, and C-suite contacts." },
      { title: "Market Research & Account Mapping", desc: "Full account universe build across the energy and renewables sector — EPC contractors, IPPs, utilities, energy consultants, and project financiers — with verified contact data for each role." },
      { title: "Sales Outsourcing", desc: "An embedded outbound team managing your full pipeline function in the energy sector — from project identification and account research through outreach, qualification, and reporting." },
    ],
    outcomes: [
      { label: "Earlier Entry Into Project Cycles", desc: "Systematic identification of projects and accounts at the planning phase — before specifications are written and preferred vendors are informally selected." },
      { label: "Pipeline Across the Full Energy Value Chain", desc: "Active opportunities with EPC firms, developers, utilities, equipment buyers, and project procurement — not just one segment of the market." },
      { label: "Sustained Visibility Throughout Long Project Timelines", desc: "Outreach programmes calibrated to energy sector project cycles — keeping your business visible from project announcement through procurement decision." },
    ],
    cases: [CASES.epc, CASES.automation],
    faqs: [
      { q: "Can you identify active energy and renewables projects in the pipeline stage?", a: "We research project pipelines through EPC contractor networks, developer announcements, and direct engagement with project teams. Where project-stage intelligence is available, we use it to time outreach to the specification and procurement phase." },
      { q: "Can you reach both EPC contractors and end-client utilities in the same programme?", a: "Yes. We run separate outreach tracks for EPC procurement and end-client utilities or IPPs — with different messaging, different contact roles, and different follow-up timelines appropriate to each buyer type." },
      { q: "Do you work with both solar/wind companies and conventional energy businesses?", a: "We work across the full energy sector — solar, wind, power distribution, energy management, and conventional power infrastructure. The outreach approach is adapted to the specific buyer type and procurement process for each sub-segment." },
      { q: "How quickly can a qualified pipeline be built in the energy sector?", a: "Account research and list build typically takes two to three weeks. Outreach begins in week three or four. The first qualified conversations typically appear in weeks five to eight. Energy sector deals are often long-cycle — the goal in the first 90 days is to have active, qualified conversations at different pipeline stages." },
    ],
  },

  "packaging-equipment": {
    comparisonTitle: "Traditional agency outreach vs. MOTSB2B for packaging equipment.",
    comparisonRows: [
      { traditional: "Generic contact lists — not segmented by buyer type (FMCG, pharma, food, industrial)", motsb2b: "Account universe segmented by end-market — FMCG, pharma, food processing, and industrial manufacturing buyers identified separately" },
      { traditional: "Outreach that reaches the wrong stakeholder — sales teams, not production or procurement", motsb2b: "Decision-maker mapping: production managers, plant heads, and procurement contacts identified by name and role" },
      { traditional: "No understanding of capital approval cycles — messaging timed incorrectly", motsb2b: "Outreach calibrated to capital budget cycles and plant upgrade timelines — not sent randomly throughout the year" },
      { traditional: "Short follow-up windows — contact abandoned after 2 or 3 attempts", motsb2b: "7+ touchpoints per prospect across calling, email, and LinkedIn — sustained across the full 6–18 month capital decision cycle" },
      { traditional: "No CRM integration — pipeline status invisible between campaigns", motsb2b: "Full CRM logging, pipeline stage tracking, and weekly reporting on active opportunities and next actions" },
    ],
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "We identify production heads, plant managers, and procurement buyers at FMCG, pharma, food, and industrial manufacturers — verified contacts for the right decision-maker at every target account." },
      { title: "Account-Based Marketing", desc: "Named-account programmes for strategic FMCG and pharma targets — multi-stakeholder engagement across production, engineering, procurement, and C-suite over the full capital approval cycle." },
      { title: "B2B Appointment Setting", desc: "Pre-qualified meetings with plant heads and procurement managers — your team engages buyers who have already been identified, approached, and expressed interest." },
      { title: "Market Research & Account Mapping", desc: "Full account universe build across your target end-markets — FMCG, pharma, food processing, industrial packaging — with verified decision-maker data for each segment." },
    ],
    outcomes: [
      { label: "Access to FMCG and Pharma Buyers", desc: "Systematic entry into FMCG and pharma procurement — markets that are high-value but difficult to penetrate without the right contacts and the right approach." },
      { label: "Pipeline Across the Capital Approval Cycle", desc: "Active opportunities at different stages of the 6–18 month capital equipment approval process — so revenue is predictable rather than lumpy." },
      { label: "Qualified Meetings With the Right Stakeholders", desc: "Plant heads, production managers, and procurement teams — the people who actually approve packaging equipment spend — not gatekeepers who cannot progress a deal." },
    ],
    cases: [CASES.precision, CASES.belts],
    faqs: [
      { q: "Can you reach procurement in FMCG companies specifically?", a: "Yes. FMCG procurement and plant engineering are buyer types we target regularly. We identify the production managers, plant heads, and purchase managers at FMCG manufacturers and run outreach calibrated to the capital equipment buying cycle in that sector." },
      { q: "How do you segment between FMCG, pharma, food processing, and industrial packaging?", a: "Each end-market segment is built as a separate account universe with its own contact targeting and outreach messaging. FMCG procurement operates differently from pharma plant engineering — the segmentation is built into how we approach each market." },
      { q: "Our equipment has a 12-month sales cycle. Is outreach viable over that timeline?", a: "Yes — and it is specifically designed for it. We build nurture programmes that maintain contact across the full capital approval timeline, with touchpoints calibrated to the stage of the buyer's decision process. The goal is to be visible and engaged when budget approval happens, not absent for the ten months before it." },
      { q: "Can you support export development for packaging equipment into international markets?", a: "Yes. We have capability to identify importers, distributors, and direct buyers in international markets. The approach for international export development is distinct from domestic outreach — we build the right contact universe for each target geography." },
    ],
  },

  // Pages below: copy from MOTSB2B_Industry_Pages_Reordered.pdf. Case studies stay empty
  // (section hidden) until verified, industry-relevant ones are supplied.

  "logistics-3pl-freight-warehousing": {
    sectionOrder: ["comparison", "howWeHelp", "outcomes", "faqs", "cases"],
    comparisonTitle: "Built for Logistics & 3PL, Not Generic Outreach",
    comparisonHeaders: NEW_INDUSTRY_COMPARISON_HEADERS,
    comparisonRows: [
      { traditional: "Generic contact lists", motsb2b: "ICP built around freight mode, lane, vertical, and shipment volume" },
      { traditional: "Spray-and-pray email blasts", motsb2b: "Multi-touch outreach across email, LinkedIn, and calls timed to RFP and contract-renewal cycles" },
      { traditional: "Leads handed off with no context", motsb2b: "Qualified meetings booked directly with procurement/ops decision-makers, with context notes" },
      { traditional: "Monthly volume reports", motsb2b: "Pipeline and win-rate reporting tied to your CRM/TMS" },
    ],
    howWeHelpTitle: "How We Help Logistics & 3PL Companies Grow",
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "Identify shippers and manufacturers actively evaluating 3PL, freight, or warehousing partners." },
      { title: "Appointment Setting", desc: "Book qualified discovery calls with logistics, procurement, and supply chain decision-makers." },
      { title: "Account-Based Marketing", desc: "Target named accounts in the verticals and lanes you serve best." },
      { title: "Sales Outsourcing", desc: "Extend your BD team's capacity without adding headcount." },
    ],
    outcomesTitle: "What You Get",
    outcomes: [
      { label: "A Predictable Pipeline", desc: "Consistent qualified meetings instead of relying on referrals and RFP luck." },
      { label: "Shorter Sales Cycles", desc: "Better-qualified conversations with the people who actually control freight/warehousing spend." },
      { label: "Scalable Outreach", desc: "Capacity that flexes with peak season and new lane expansion." },
    ],
    cases: [],
    faqs: [
      { q: "Do you understand the difference between asset-based and non-asset-based 3PL sales?", a: "Yes — outreach and messaging are tailored to your service model, whether you're asset-based, non-asset, freight brokerage, or warehousing/fulfillment." },
      { q: "Can you target by freight mode or shipping lane?", a: "Yes, ICPs can be built around specific modes (LTL, FTL, intermodal, ocean, air) and lanes so outreach reaches shippers who actually match your network." },
    ],
    finalCta: "Talk to a Logistics Growth Specialist",
    faqSchema: true,
  },

  "it-services-software-development-msp": {
    sectionOrder: ["howWeHelp", "outcomes", "comparison", "cases", "faqs"],
    comparisonTitle: "Built for IT Services & MSP, Not Generic Outreach",
    comparisonHeaders: NEW_INDUSTRY_COMPARISON_HEADERS,
    comparisonRows: [
      { traditional: "Generic contact lists", motsb2b: "ICP built around company size, tech stack, and current IT/MSP setup" },
      { traditional: "Spray-and-pray email blasts", motsb2b: "Personalized outreach referencing tech stack, pain points, and contract timing" },
      { traditional: "Leads handed off with no context", motsb2b: "Qualified meetings booked with IT decision-makers, with context notes" },
      { traditional: "Monthly volume reports", motsb2b: "Pipeline and conversion reporting tied to your CRM" },
    ],
    howWeHelpTitle: "How We Help IT Services & MSP Companies Grow",
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "Identify companies with the tech stack, size, and signals that match your ICP." },
      { title: "Appointment Setting", desc: "Book qualified discovery calls with IT directors, CTOs, and operations leaders." },
      { title: "Account-Based Marketing", desc: "Run targeted campaigns against named accounts in your best-fit verticals." },
      { title: "Sales Outsourcing", desc: "Add SDR/BDR capacity without the cost of hiring and ramping in-house." },
    ],
    outcomesTitle: "What You Get",
    outcomes: [
      { label: "A Predictable Pipeline", desc: "Consistent qualified meetings instead of relying on referrals alone." },
      { label: "Faster Sales Cycles", desc: "Conversations that start with fit, not cold curiosity." },
      { label: "Scalable Outreach", desc: "Capacity that grows with your service lines and target verticals." },
    ],
    cases: [],
    faqs: [
      { q: "Do you work with both project-based dev shops and recurring-revenue MSPs?", a: "Yes — outreach is tailored to your model, whether you sell fixed-scope development projects, staff augmentation, or recurring managed services contracts." },
      { q: "Can you target companies by tech stack or current provider?", a: "Yes, ICPs can be built using firmographic and technographic signals so outreach reaches companies that fit your service offering." },
    ],
    finalCta: "Talk to an IT Services Growth Specialist",
    faqSchema: true,
  },

  "cybersecurity-cloud-ai": {
    sectionOrder: ["outcomes", "comparison", "howWeHelp", "faqs", "cases"],
    comparisonTitle: "Built for Cybersecurity, Cloud & AI, Not Generic Outreach",
    comparisonHeaders: NEW_INDUSTRY_COMPARISON_HEADERS,
    comparisonRows: [
      { traditional: "Generic contact lists", motsb2b: "ICP built around compliance requirements, infrastructure, and risk profile" },
      { traditional: "Spray-and-pray email blasts", motsb2b: "Multi-touch outreach that speaks to technical and compliance stakeholders" },
      { traditional: "Leads handed off with no context", motsb2b: "Qualified meetings booked with security, IT, and compliance decision-makers" },
      { traditional: "Monthly volume reports", motsb2b: "Pipeline and conversion reporting tied to your CRM" },
    ],
    howWeHelpTitle: "How We Help Cybersecurity, Cloud & AI Companies Grow",
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "Identify organizations with the compliance needs, infrastructure, or risk signals that fit your solution." },
      { title: "Appointment Setting", desc: "Book qualified discovery calls with CISOs, IT leaders, and technical buyers." },
      { title: "Account-Based Marketing", desc: "Target named enterprise or mid-market accounts in your priority verticals." },
      { title: "Sales Outsourcing", desc: "Extend your SDR bench for outbound without adding fixed headcount." },
    ],
    outcomesTitle: "What You Get",
    outcomes: [
      { label: "A Predictable Pipeline", desc: "Consistent qualified meetings instead of inbound-only reliance." },
      { label: "Shorter Sales Cycles", desc: "Conversations that start with a clear compliance or risk trigger." },
      { label: "Scalable Outreach", desc: "Capacity that flexes as you expand into new verticals or regions." },
    ],
    cases: [],
    faqs: [
      { q: "Can you target companies by compliance framework or industry regulation?", a: "Yes — ICPs can be built around frameworks like SOC 2, HIPAA, PCI-DSS, or GDPR so outreach reaches organizations with a live compliance driver." },
      { q: "Do you work with early-stage AI companies without established case studies yet?", a: "Yes, outreach and messaging are adapted to your current proof points, whether that's early pilot results or established enterprise deployments." },
    ],
    finalCta: "Talk to a Cybersecurity & Cloud Growth Specialist",
    faqSchema: true,
  },

  "hr-recruitment-staffing": {
    sectionOrder: ["comparison", "outcomes", "howWeHelp", "cases", "faqs"],
    comparisonTitle: "Built for HR & Staffing, Not Generic Outreach",
    comparisonHeaders: NEW_INDUSTRY_COMPARISON_HEADERS,
    comparisonRows: [
      { traditional: "Generic contact lists", motsb2b: "ICP built around headcount growth, industry, and current staffing model" },
      { traditional: "Spray-and-pray email blasts", motsb2b: "Personalized outreach timed to hiring signals and contract cycles" },
      { traditional: "Leads handed off with no context", motsb2b: "Qualified meetings booked with HR and talent decision-makers, with context notes" },
      { traditional: "Monthly volume reports", motsb2b: "Pipeline and conversion reporting tied to your CRM/ATS" },
    ],
    howWeHelpTitle: "How We Help HR & Staffing Companies Grow",
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "Identify companies showing active hiring or workforce-growth signals." },
      { title: "Appointment Setting", desc: "Book qualified discovery calls with HR directors, talent leaders, and hiring managers." },
      { title: "Account-Based Marketing", desc: "Target named accounts in the industries and roles you place best." },
      { title: "Sales Outsourcing", desc: "Extend your BD capacity without the overhead of a full in-house team." },
    ],
    outcomesTitle: "What You Get",
    outcomes: [
      { label: "A Predictable Pipeline", desc: "Consistent qualified meetings instead of relying on referrals alone." },
      { label: "Faster Sales Cycles", desc: "Conversations that start with a clear, current hiring need." },
      { label: "Scalable Outreach", desc: "Capacity that flexes with seasonal hiring surges and new market entry." },
    ],
    cases: [],
    faqs: [
      { q: "Do you work with both permanent placement and temp/contract staffing firms?", a: "Yes — outreach is tailored to your placement model, whether that's permanent recruitment, temp staffing, or HR technology sales." },
      { q: "Can you target companies by hiring signals like job postings or headcount growth?", a: "Yes, ICPs can incorporate hiring-intent data such as open roles and headcount trends so outreach reaches companies with live demand." },
    ],
    finalCta: "Talk to an HR & Staffing Growth Specialist",
    faqSchema: true,
  },

  "healthtech-medtech": {
    sectionOrder: ["howWeHelp", "comparison", "faqs", "outcomes", "cases"],
    comparisonTitle: "Built for Healthtech & Medtech, Not Generic Outreach",
    comparisonHeaders: NEW_INDUSTRY_COMPARISON_HEADERS,
    comparisonRows: [
      { traditional: "Generic contact lists", motsb2b: "ICP built around facility type, care setting, and clinical/administrative role" },
      { traditional: "Spray-and-pray email blasts", motsb2b: "Multi-touch outreach that respects compliance and speaks to clinical priorities" },
      { traditional: "Leads handed off with no context", motsb2b: "Qualified meetings booked with clinical and procurement decision-makers" },
      { traditional: "Monthly volume reports", motsb2b: "Pipeline and conversion reporting tied to your CRM" },
    ],
    howWeHelpTitle: "How We Help Healthtech & Medtech Companies Grow",
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "Identify health systems, providers, and payers that match your ICP and buying signals." },
      { title: "Appointment Setting", desc: "Book qualified discovery calls with clinical, IT, and procurement stakeholders." },
      { title: "Account-Based Marketing", desc: "Target named accounts across hospitals, clinics, and health networks." },
      { title: "Sales Outsourcing", desc: "Extend your BD team's reach without adding fixed headcount." },
    ],
    outcomesTitle: "What You Get",
    outcomes: [
      { label: "A Predictable Pipeline", desc: "Consistent qualified meetings instead of long, unpredictable sales cycles." },
      { label: "Shorter Sales Cycles", desc: "Conversations that reach the right mix of clinical and administrative buyers earlier." },
      { label: "Scalable Outreach", desc: "Capacity that flexes as you expand into new care settings or regions." },
    ],
    cases: [],
    faqs: [
      { q: "Do you understand HIPAA and other healthcare compliance constraints on outreach?", a: "Yes — messaging and data handling are built to respect healthcare compliance requirements while still reaching the right buyers." },
      { q: "Can you reach both clinical and non-clinical decision-makers?", a: "Yes, campaigns can target clinical leaders, IT/informatics teams, and procurement or administrative stakeholders depending on your sales motion." },
    ],
    finalCta: "Talk to a Healthtech Growth Specialist",
    faqSchema: true,
  },

  "fintech-b2b-finance": {
    sectionOrder: ["outcomes", "howWeHelp", "cases", "comparison", "faqs"],
    comparisonTitle: "Built for Fintech & Finance, Not Generic Outreach",
    comparisonHeaders: NEW_INDUSTRY_COMPARISON_HEADERS,
    comparisonRows: [
      { traditional: "Generic contact lists", motsb2b: "ICP built around company size, financial stack, and regulatory exposure" },
      { traditional: "Spray-and-pray email blasts", motsb2b: "Personalized outreach that speaks to compliance, ROI, and security" },
      { traditional: "Leads handed off with no context", motsb2b: "Qualified meetings booked with finance and procurement decision-makers" },
      { traditional: "Monthly volume reports", motsb2b: "Pipeline and conversion reporting tied to your CRM" },
    ],
    howWeHelpTitle: "How We Help Fintech & Finance Companies Grow",
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "Identify companies with the financial stack, size, and compliance signals that fit your solution." },
      { title: "Appointment Setting", desc: "Book qualified discovery calls with CFOs, controllers, and finance operations leaders." },
      { title: "Account-Based Marketing", desc: "Target named accounts in the industries and company sizes you serve best." },
      { title: "Sales Outsourcing", desc: "Extend your SDR bench without the cost of hiring in-house." },
    ],
    outcomesTitle: "What You Get",
    outcomes: [
      { label: "A Predictable Pipeline", desc: "Consistent qualified meetings instead of relying on inbound alone." },
      { label: "Shorter Sales Cycles", desc: "Conversations that start with a clear financial or compliance trigger." },
      { label: "Scalable Outreach", desc: "Capacity that flexes as you expand into new segments or regions." },
    ],
    cases: [],
    faqs: [
      { q: "Do you work with both fintech products and traditional B2B financial services?", a: "Yes — outreach is tailored to your model, whether you sell software, embedded finance, lending, or traditional financial services." },
      { q: "Can outreach account for regulatory and security sensitivities in the finance sector?", a: "Yes, messaging and targeting are built with compliance and trust signals in mind, since finance buyers evaluate security and credibility early." },
    ],
    finalCta: "Talk to a Fintech Growth Specialist",
    faqSchema: true,
  },

  "telecom-managed-services": {
    sectionOrder: ["comparison", "faqs", "howWeHelp", "outcomes", "cases"],
    comparisonTitle: "Built for Telecom & Managed Services, Not Generic Outreach",
    comparisonHeaders: NEW_INDUSTRY_COMPARISON_HEADERS,
    comparisonRows: [
      { traditional: "Generic contact lists", motsb2b: "ICP built around company size, current provider, and contract timing" },
      { traditional: "Spray-and-pray email blasts", motsb2b: "Multi-touch outreach timed to renewal windows and service pain points" },
      { traditional: "Leads handed off with no context", motsb2b: "Qualified meetings booked with IT and operations decision-makers" },
      { traditional: "Monthly volume reports", motsb2b: "Pipeline and conversion reporting tied to your CRM" },
    ],
    howWeHelpTitle: "How We Help Telecom & Managed Services Companies Grow",
    howWeHelp: [
      { title: "B2B Lead Generation", desc: "Identify businesses with renewal timing, growth, or service-gap signals." },
      { title: "Appointment Setting", desc: "Book qualified discovery calls with IT directors and operations leaders." },
      { title: "Account-Based Marketing", desc: "Target named accounts in your priority verticals and geographies." },
      { title: "Sales Outsourcing", desc: "Extend your BD capacity without adding fixed headcount." },
    ],
    outcomesTitle: "What You Get",
    outcomes: [
      { label: "A Predictable Pipeline", desc: "Consistent qualified meetings instead of relying on renewal luck." },
      { label: "Faster Sales Cycles", desc: "Conversations that start with a clear switching or upgrade trigger." },
      { label: "Scalable Outreach", desc: "Capacity that flexes with new market and territory expansion." },
    ],
    cases: [],
    faqs: [
      { q: "Can you time outreach around contract-renewal windows?", a: "Yes — where renewal or contract-timing data is available, outreach is sequenced to reach decision-makers when they're actively evaluating providers." },
      { q: "Do you work with both telecom carriers and IT-focused managed services providers?", a: "Yes, messaging and ICP targeting are tailored to your specific service lines, whether that's connectivity, unified communications, or managed IT." },
    ],
    finalCta: "Talk to a Telecom & Managed Services Growth Specialist",
    faqSchema: true,
  },
};

// ─── TYPE 1 template ──────────────────────────────────────────────────────────

function Type1Layout({ slug, page, data }: { slug: string; page: PageMeta; data: Type1Data }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef as React.RefObject<Element>, { once: true, margin: "-80px" });

  const serviceSchema = { "@context": "https://schema.org", "@type": "Service", "name": page.hero.h1, "description": page.seo.description, "provider": { "@type": "Organization", "name": "MOTSB2B" }, "areaServed": "India" };

  return (
    <>
      <SEO title={page.seo.title} description={page.seo.description} canonical={`/industries/${slug}`} jsonLd={serviceSchema} fullTitle={page.seo.fullTitle} />
      <IndustryHero {...page.hero} />
      <TrustBadgeStrip />

      {/* ── Challenges ─────────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12">
            <span className="text-eyebrow mb-4 block">SECTOR CHALLENGES</span>
            <MaskedHeading className="heading-2 max-w-2xl">What makes this sector hard to sell into.</MaskedHeading>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.challenges.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45, delay: i * 0.07 }} className="rounded-2xl p-7 border border-border bg-white card-premium flex flex-col gap-3">
                <div className="w-8 h-[3px] rounded-full" style={{ background: "linear-gradient(90deg,#cd3e2d,#e26c49)" }} />
                <h3 className="font-semibold text-foreground text-base leading-snug">{c.title}</h3>
                <p className="text-[#3a3a3a] text-sm leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sub-Vertical Breakout table ─────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-10">
            <span className="text-eyebrow mb-4 block">SUB-VERTICAL BREAKDOWN</span>
            <MaskedHeading className="heading-2 max-w-xl">How we approach different segments.</MaskedHeading>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45 }} className="rounded-2xl border border-border overflow-hidden">
            <div className="grid grid-cols-3 bg-[#0e0e0e]">
              {["Segment", "Typical Buyer Types", "Outreach Approach"].map((h, i) => (
                <div key={i} className={`px-6 py-4 ${i < 2 ? "border-r border-white/10" : ""}`}>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-white/40">{h}</span>
                </div>
              ))}
            </div>
            {data.subVerticals.map((sv, i) => (
              <div key={i} className={`grid grid-cols-3 border-t border-border ${i % 2 === 0 ? "bg-white" : "bg-[#f7f6f4]"}`}>
                <div className="px-6 py-5 border-r border-border"><span className="font-semibold text-foreground text-sm">{sv.segment}</span></div>
                <div className="px-6 py-5 border-r border-border"><span className="text-[#3a3a3a] text-sm">{sv.buyerTypes}</span></div>
                <div className="px-6 py-5"><span className="text-[#5a5a5a] text-sm">{sv.outreachNote}</span></div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── How We Help ─────────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12">
            <span className="text-eyebrow mb-4 block">HOW WE HELP</span>
            <MaskedHeading className="heading-2 max-w-xl">Services we deliver in this sector.</MaskedHeading>
          </motion.div>
          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.howWeHelp.map((h, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={gridInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45, delay: i * 0.07 }} className="rounded-2xl p-7 border border-border bg-white card-premium flex flex-col gap-3">
                <span className="font-mono text-[11px] text-primary uppercase tracking-wider opacity-70">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-semibold text-foreground text-base">{h.title}</h3>
                <p className="text-[#3a3a3a] text-sm leading-relaxed">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Growth Outcomes ──────────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border relative overflow-hidden" style={{ background: "#0e0e0e" }}>
        <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
        <div className="relative z-10 max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12">
            <span className="text-eyebrow-white mb-4 block">GROWTH OUTCOMES</span>
            <MaskedHeading className="font-sans font-bold text-white text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.1]" style={{ letterSpacing: "-0.02em" }}>What working with us produces.</MaskedHeading>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {data.outcomes.map((o, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45, delay: i * 0.07 }} className="rounded-2xl p-7 flex flex-col gap-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}>
                <div className="w-8 h-[3px] rounded-full" style={{ background: "linear-gradient(90deg,#cd3e2d,#e26c49)" }} />
                <h3 className="font-semibold text-white text-base">{o.label}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{o.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Case Studies ─────────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="text-eyebrow mb-4 block">CLIENT RESULTS</span>
              <MaskedHeading className="heading-2 max-w-xl">What we have delivered.</MaskedHeading>
            </div>
            <Link href="/work" className="text-primary text-sm font-semibold hover:underline shrink-0">All case studies →</Link>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {data.cases.map((cs, i) => <CaseStudyCard key={i} cs={cs} delay={i * 0.07} />)}
          </div>
        </div>
      </section>

      {/* ── FAQs ─────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}>
              <span className="text-eyebrow mb-4 block">FAQs</span>
              <MaskedHeading className="heading-2 mb-6">Questions we get from this sector.</MaskedHeading>
              <p className="text-[#3a3a3a] text-base leading-relaxed max-w-[38ch]">Direct answers to what businesses in this industry ask before engaging with us.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: 0.1 }}>
              <IndustryFAQ items={data.faqs} />
            </motion.div>
          </div>
        </div>
      </section>

      <IndustryFinalCTA cta="Ready to build a stronger pipeline in this sector?" />
    </>
  );
}

// ─── TYPE 2 template ──────────────────────────────────────────────────────────

function Type2Layout({ slug, page, data }: { slug: string; page: PageMeta; data: Type2Data }) {
  const serviceSchema = { "@context": "https://schema.org", "@type": "Service", "name": page.hero.h1, "description": page.seo.description, "provider": { "@type": "Organization", "name": "MOTSB2B" }, "areaServed": "India" };

  return (
    <>
      <SEO title={page.seo.title} description={page.seo.description} canonical={`/industries/${slug}`} jsonLd={serviceSchema} fullTitle={page.seo.fullTitle} />
      <IndustryHero {...page.hero} />
      <TrustBadgeStrip />

      {/* ── ICP by Role table ───────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-10">
            <span className="text-eyebrow mb-4 block">WHO WE TARGET</span>
            <MaskedHeading className="heading-2 max-w-2xl">Decision-makers by role — and how we engage each one.</MaskedHeading>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45 }} className="rounded-2xl border border-border overflow-hidden">
            <div className="hidden md:grid md:grid-cols-3 bg-[#0e0e0e]">
              {["Decision-Making Role", "Primary Concerns", "How We Engage"].map((h, i) => (
                <div key={i} className={`px-6 py-4 ${i < 2 ? "border-r border-white/10" : ""}`}>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-white/40">{h}</span>
                </div>
              ))}
            </div>
            {data.icpRoles.map((r, i) => (
              <div key={i} className={`flex flex-col md:grid md:grid-cols-3 border-t border-border ${i % 2 === 0 ? "bg-white" : "bg-[#f7f6f4]"}`}>
                <div className="px-6 py-5 md:border-r border-b md:border-b-0 border-border">
                  <div className="md:hidden text-[10px] font-semibold uppercase tracking-wider text-[#9a9a9a] mb-1">Role</div>
                  <span className="font-semibold text-foreground text-sm">{r.role}</span>
                </div>
                <div className="px-6 py-5 md:border-r border-b md:border-b-0 border-border">
                  <div className="md:hidden text-[10px] font-semibold uppercase tracking-wider text-[#9a9a9a] mb-1">Primary Concerns</div>
                  <span className="text-[#3a3a3a] text-sm leading-relaxed">{r.concerns}</span>
                </div>
                <div className="px-6 py-5">
                  <div className="md:hidden text-[10px] font-semibold uppercase tracking-wider text-[#9a9a9a] mb-1">How We Engage</div>
                  <span className="text-[#5a5a5a] text-sm leading-relaxed">{r.howWeEngage}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── How We Help ─────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12">
            <span className="text-eyebrow mb-4 block">HOW WE HELP</span>
            <MaskedHeading className="heading-2 max-w-xl">Services we deliver in this sector.</MaskedHeading>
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

      {/* ── Certifications & Compliance ──────────────────────────────── */}
      <section className="py-16 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45 }} className="rounded-2xl border border-border p-8 lg:p-12 flex flex-col lg:flex-row lg:items-start gap-8" style={{ background: "rgba(205,62,45,0.03)", borderColor: "rgba(205,62,45,0.12)" }}>
            <div className="lg:w-72 shrink-0">
              <span className="text-eyebrow mb-3 block">DATA & COMPLIANCE</span>
              <h2 className="font-sans font-bold text-foreground text-xl leading-snug">{data.complianceTitle}</h2>
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.compliancePoints.map((p, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="text-[#3a3a3a] text-sm leading-relaxed">{p}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Growth Outcomes ──────────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border relative overflow-hidden" style={{ background: "#0e0e0e" }}>
        <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
        <div className="relative z-10 max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12">
            <span className="text-eyebrow-white mb-4 block">GROWTH OUTCOMES</span>
            <MaskedHeading className="font-sans font-bold text-white text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.1]" style={{ letterSpacing: "-0.02em" }}>What working with us produces.</MaskedHeading>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {data.outcomes.map((o, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45, delay: i * 0.07 }} className="rounded-2xl p-7 flex flex-col gap-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}>
                <div className="w-8 h-[3px] rounded-full" style={{ background: "linear-gradient(90deg,#cd3e2d,#e26c49)" }} />
                <h3 className="font-semibold text-white text-base">{o.label}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{o.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Case Studies ─────────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="text-eyebrow mb-4 block">CLIENT RESULTS</span>
              <MaskedHeading className="heading-2 max-w-xl">What we have delivered.</MaskedHeading>
            </div>
            <Link href="/work" className="text-primary text-sm font-semibold hover:underline shrink-0">All case studies →</Link>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {data.cases.map((cs, i) => <CaseStudyCard key={i} cs={cs} delay={i * 0.07} />)}
          </div>
        </div>
      </section>

      {/* ── FAQs ─────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}>
              <span className="text-eyebrow mb-4 block">FAQs</span>
              <MaskedHeading className="heading-2 mb-6">Questions we get from this sector.</MaskedHeading>
              <p className="text-[#3a3a3a] text-base leading-relaxed max-w-[38ch]">Direct answers to what businesses in this industry ask before engaging with us.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: 0.1 }}>
              <IndustryFAQ items={data.faqs} />
            </motion.div>
          </div>
        </div>
      </section>

      <IndustryFinalCTA cta="Ready to build a stronger pipeline in this sector?" />
    </>
  );
}

// ─── TYPE 3 template ──────────────────────────────────────────────────────────

function Type3Layout({ slug, page, data }: { slug: string; page: PageMeta; data: Type3Data }) {
  const serviceSchema = { "@context": "https://schema.org", "@type": "Service", "name": page.hero.h1, "description": page.seo.description, "provider": { "@type": "Organization", "name": "MOTSB2B" }, "areaServed": "India" };

  return (
    <>
      <SEO title={page.seo.title} description={page.seo.description} canonical={`/industries/${slug}`} jsonLd={serviceSchema} fullTitle={page.seo.fullTitle} />
      <IndustryHero {...page.hero} />
      <TrustBadgeStrip />

      {/* ── Project / Buying Cycle narrative ──────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-16">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}>
              <span className="text-eyebrow mb-4 block">SECTOR CONTEXT</span>
              <MaskedHeading className="heading-2">{data.narrativeTitle}</MaskedHeading>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: 0.1 }} className="flex flex-col gap-5">
              {data.narrativeBody.map((para, i) => (
                <p key={i} className="text-[#3a3a3a] text-base leading-relaxed">{para}</p>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── How We Help ─────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12">
            <span className="text-eyebrow mb-4 block">HOW WE HELP</span>
            <MaskedHeading className="heading-2 max-w-xl">Services we deliver in this sector.</MaskedHeading>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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

      {/* ── Compliance callout ───────────────────────────────────────── */}
      <section className="py-16 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45 }} className="rounded-2xl border p-8 lg:p-12 flex flex-col lg:flex-row lg:items-start gap-8" style={{ background: "rgba(205,62,45,0.03)", borderColor: "rgba(205,62,45,0.12)" }}>
            <div className="lg:w-64 shrink-0">
              <span className="text-eyebrow mb-3 block">DATA PRACTICE</span>
              <h2 className="font-sans font-bold text-foreground text-xl leading-snug">{data.complianceTitle}</h2>
            </div>
            <div className="flex-1 flex flex-col gap-3">
              {data.compliancePoints.map((p, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="text-[#3a3a3a] text-sm leading-relaxed">{p}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Growth Outcomes ──────────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border relative overflow-hidden" style={{ background: "#0e0e0e" }}>
        <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
        <div className="relative z-10 max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12">
            <span className="text-eyebrow-white mb-4 block">GROWTH OUTCOMES</span>
            <MaskedHeading className="font-sans font-bold text-white text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.1]" style={{ letterSpacing: "-0.02em" }}>What working with us produces.</MaskedHeading>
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

      {/* ── Case Studies ─────────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="text-eyebrow mb-4 block">CLIENT RESULTS</span>
              <MaskedHeading className="heading-2 max-w-xl">What we have delivered.</MaskedHeading>
            </div>
            <Link href="/work" className="text-primary text-sm font-semibold hover:underline shrink-0">All case studies →</Link>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {data.cases.map((cs, i) => <CaseStudyCard key={i} cs={cs} delay={i * 0.07} />)}
          </div>
        </div>
      </section>

      {/* ── FAQs ─────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}>
              <span className="text-eyebrow mb-4 block">FAQs</span>
              <MaskedHeading className="heading-2 mb-6">Questions we get from this sector.</MaskedHeading>
              <p className="text-[#3a3a3a] text-base leading-relaxed max-w-[38ch]">Direct answers to what businesses in this industry ask before engaging.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: 0.1 }}>
              <IndustryFAQ items={data.faqs} />
            </motion.div>
          </div>
        </div>
      </section>

      <IndustryFinalCTA cta="Ready to build a stronger pipeline in this sector?" />
    </>
  );
}

// ─── TYPE 4 template ──────────────────────────────────────────────────────────

function Type4Layout({ slug, page, data }: { slug: string; page: PageMeta; data: Type4Data }) {
  const serviceSchema = { "@context": "https://schema.org", "@type": "Service", "name": page.hero.h1, "description": page.seo.description, "provider": { "@type": "Organization", "name": "MOTSB2B" }, "areaServed": "India" };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": data.faqs.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })) };

  const order = (data.sectionOrder ?? TYPE4_DEFAULT_ORDER).filter((s) => s !== "cases" || data.cases.length > 0);

  // Light sections alternate white → grey in page order (the dark outcomes band sits outside the rhythm),
  // which reproduces the original fixed layout exactly when the default order is used.
  let lightIndex = 0;
  const tones = order.map((s) => (s === "outcomes" ? "dark" : lightIndex++ % 2 === 0 ? "white" : "grey"));
  const lightSection = (tone: string, whiteBorder = "") =>
    tone === "grey"
      ? { className: "py-24 px-6 border-y border-border", style: { background: "#f7f6f4" } }
      : { className: `py-24 px-6${whiteBorder ? ` ${whiteBorder}` : ""}`, style: { background: "#ffffff" } };

  const renderSection = (section: Type4Section, tone: string) => {
    switch (section) {
      case "comparison":
        return (
          /* ── Comparison table ─────────────────────────────────────────── */
          <section {...lightSection(tone)}>
            <div className="max-w-[1280px] mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-10">
                <span className="text-eyebrow mb-4 block">THE DIFFERENCE</span>
                <MaskedHeading className="heading-2 max-w-2xl">{data.comparisonTitle}</MaskedHeading>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45 }} className="rounded-2xl border border-border overflow-hidden">
                <div className="grid grid-cols-2 bg-[#0e0e0e]">
                  <div className="px-7 py-4 border-r border-white/10"><span className="text-white/40 text-xs font-semibold uppercase tracking-wider">{data.comparisonHeaders?.traditional ?? "Traditional Agency"}</span></div>
                  <div className="px-7 py-4"><span className="text-[11px] font-semibold uppercase tracking-wider" style={{ background: "linear-gradient(90deg,#cd3e2d,#e26c49)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{data.comparisonHeaders?.motsb2b ?? "MOTSB2B"}</span></div>
                </div>
                {data.comparisonRows.map((row, i) => (
                  <div key={i} className={`grid grid-cols-2 border-t border-border ${i % 2 === 0 ? "bg-white" : "bg-[#f7f6f4]"}`}>
                    <div className="px-7 py-5 border-r border-border flex items-start gap-3">
                      <div className="w-4 h-4 rounded-full border-2 border-[#d0d0d0] shrink-0 mt-0.5" />
                      <span className="text-[#5a5a5a] text-sm leading-relaxed">{row.traditional}</span>
                    </div>
                    <div className="px-7 py-5 flex items-start gap-3">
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
          /* ── How We Help ─────────────────────────────────────────────── */
          <section {...lightSection(tone)}>
            <div className="max-w-[1280px] mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12">
                <span className="text-eyebrow mb-4 block">HOW WE HELP</span>
                <MaskedHeading className="heading-2 max-w-xl">{data.howWeHelpTitle ?? "Services we deliver in this sector."}</MaskedHeading>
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
          /* ── Growth Outcomes ──────────────────────────────────────────── */
          <section className="py-24 px-6 relative overflow-hidden" style={{ background: "#0e0e0e" }}>
            <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
            <div className="relative z-10 max-w-[1280px] mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12">
                <span className="text-eyebrow-white mb-4 block">GROWTH OUTCOMES</span>
                <MaskedHeading className="font-sans font-bold text-white text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.1]" style={{ letterSpacing: "-0.02em" }}>{data.outcomesTitle ?? "What working with us produces."}</MaskedHeading>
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
        return (
          /* ── Case Studies ─────────────────────────────────────────────── */
          <section {...lightSection(tone, "border-t border-border")}>
            <div className="max-w-[1280px] mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }} className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <span className="text-eyebrow mb-4 block">CLIENT RESULTS</span>
                  <MaskedHeading className="heading-2 max-w-xl">What we have delivered.</MaskedHeading>
                </div>
                <Link href="/work" className="text-primary text-sm font-semibold hover:underline shrink-0">All case studies →</Link>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {data.cases.map((cs, i) => <CaseStudyCard key={i} cs={cs} delay={i * 0.07} />)}
              </div>
            </div>
          </section>
        );

      case "faqs":
        return (
          /* ── FAQs ─────────────────────────────────────────────────────── */
          <section {...lightSection(tone)}>
            <div className="max-w-[1280px] mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}>
                  <span className="text-eyebrow mb-4 block">FAQs</span>
                  <MaskedHeading className="heading-2 mb-6">Questions we get from this sector.</MaskedHeading>
                  <p className="text-[#3a3a3a] text-base leading-relaxed max-w-[38ch]">Direct answers to what businesses in this industry ask before engaging.</p>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: 0.1 }}>
                  <IndustryFAQ items={data.faqs} />
                </motion.div>
              </div>
            </div>
          </section>
        );
    }
  };

  return (
    <>
      <SEO title={page.seo.title} description={page.seo.description} canonical={`/industries/${slug}`} jsonLd={data.faqSchema ? [serviceSchema, faqSchema] : serviceSchema} fullTitle={page.seo.fullTitle} />
      <IndustryHero {...page.hero} />
      <TrustBadgeStrip />

      {order.map((section, i) => <Fragment key={section}>{renderSection(section, tones[i])}</Fragment>)}

      <IndustryFinalCTA cta={data.finalCta ?? "Ready to build a stronger pipeline in this sector?"} />
    </>
  );
}

// ─── Dispatcher ───────────────────────────────────────────────────────────────

export function IndustryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const s = slug ?? "manufacturing-industrial-machinery";
  const page = PAGES[s] ?? PAGES["manufacturing-industrial-machinery"];

  if (page.template === 1) {
    const data = TYPE1_DATA[s] ?? TYPE1_DATA["manufacturing-industrial-machinery"];
    return <Type1Layout slug={s} page={page} data={data} />;
  }
  if (page.template === 2) {
    const data = TYPE2_DATA[s] ?? TYPE2_DATA["precision-manufacturing-engineering"];
    return <Type2Layout slug={s} page={page} data={data} />;
  }
  if (page.template === 3) {
    const data = TYPE3_DATA[s] ?? TYPE3_DATA["pumps-valves-compressors"];
    return <Type3Layout slug={s} page={page} data={data} />;
  }
  const data = TYPE4_DATA[s] ?? TYPE4_DATA["energy-renewables"];
  return <Type4Layout slug={s} page={page} data={data} />;
}
