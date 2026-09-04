import { useState, useRef } from "react";
import { Link, useParams } from "wouter";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { CheckCircle, ArrowRight, ChevronDown } from "lucide-react";
import { SEO } from "@/components/SEO";
import { MaskedHeading } from "@/components/MaskedHeading";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import { ImagePanel } from "@/components/ImagePanel";
import { images } from "@/data/images";
import { useContactModal } from "@/hooks/useContactModal";

// ─── Shared types ─────────────────────────────────────────────────────────────

type CaseStudy = {
  imageId: string;
  sector: string;
  headline: string;
  metric: string;
  metricLabel: string;
  body: string;
};

type Testimonial = {
  quote: string;
  attribution: string;
  category: string;
};

// ─── Shared case studies (real numbers only) ──────────────────────────────────

const CASES: Record<string, CaseStudy> = {
  epc: {
    imageId: "case-epc",
    sector: "EPC & Environmental Services",
    headline: "From referral dependency to a structured pipeline",
    metric: "127",
    metricLabel: "EPC conversations initiated",
    body: "An EPC and environmental services company — operating in effluent and sewage treatment — had no structured pipeline development. MOTSB2B built the prospect universe, ran multi-channel outreach, and maintained disciplined follow-up. 127 qualified conversations were initiated with a 92% follow-up rate across the sales cycle.",
  },
  precision: {
    imageId: "case-precision-mfg",
    sector: "Precision Component Manufacturing (MNC)",
    headline: "OEM decision-maker access at scale",
    metric: "$2.5M+",
    metricLabel: "pipeline value built",
    body: "A precision component manufacturing MNC needed access to OEM buyers and production procurement heads across industry verticals. MOTSB2B identified the right accounts, mapped the decision-making units, and delivered 150+ qualified leads resulting in a $2.5M+ pipeline.",
  },
  automation: {
    imageId: "case-automation",
    sector: "Industrial Automation",
    headline: "Enterprise ABM for long-cycle industrial accounts",
    metric: "Enterprise",
    metricLabel: "ABM programme delivered",
    body: "An industrial automation company targeting large enterprises required a structured ABM approach. MOTSB2B built named-account lists, mapped C-suite and engineering decision-makers, and executed sustained multi-stakeholder engagement across a complex, long-cycle sales process.",
  },
  belts: {
    imageId: "case-belts",
    sector: "Industrial Belt Manufacturing — Export",
    headline: "International buyer identification for an export programme",
    metric: "300+",
    metricLabel: "accounts researched",
    body: "An industrial belt manufacturer seeking to expand into international markets needed a qualified importer and distributor list. MOTSB2B researched 300+ accounts across target geographies and identified 120+ qualified international buyers ready for direct outreach.",
  },
  steel: {
    imageId: "case-steel",
    sector: "Steel & Alloy Trading",
    headline: "MSME sales transformation through structured outreach",
    metric: "70+",
    metricLabel: "new customers added",
    body: "A steel and alloy trading business relied entirely on walk-in customers and referrals. MOTSB2B built a structured outbound programme targeting MSMEs. The result: 70+ new customers acquired and approximately 30% business growth attributed to the new pipeline.",
  },
};

// ─── Shared testimonials ──────────────────────────────────────────────────────

const ALL_TESTIMONIALS: Testimonial[] = [
  {
    quote: "We had delivery capability but no structured way to reach the right buyers. Within the first quarter, we were having real conversations with procurement heads at companies we had never been able to access before.",
    attribution: "B2B Manufacturing Client",
    category: "Industrial Manufacturer",
  },
  {
    quote: "The quality of the meetings was the biggest difference. These weren't cold handoffs — every appointment was pre-qualified and relevant. Our sales team stopped wasting time on conversations that weren't going anywhere.",
    attribution: "Industrial Exporter",
    category: "Export & Distribution",
  },
  {
    quote: "We tried to do this ourselves for two years. What MOTSB2B delivered in the first 90 days — in terms of verified accounts and decision-maker contact data — would have taken us another year on our own.",
    attribution: "EPC Sector Client",
    category: "Engineering & Projects",
  },
  {
    quote: "The transparency was what stood out. Weekly dashboards, direct team access, and honest reporting on what was working. We always knew exactly where our pipeline stood.",
    attribution: "Precision Engineering Client",
    category: "Precision Manufacturing",
  },
];

// ─── Page data by slug ────────────────────────────────────────────────────────

type PageData = {
  seo: { title: string; description: string };
  hero: { eyebrow: string; h1: string; h2: string; intro: string; cta: string; ctaHref?: string; imageId: string };
  template: 1 | 2 | 3;
};

const PAGES: Record<string, PageData> = {
  "b2b-lead-generation": {
    seo: {
      title: "B2B Lead Generation Services India | Engineering & Manufacturing",
      description: "MOTSB2B provides B2B lead generation services for Indian engineering, manufacturing, and industrial businesses, helping you find, qualify, and connect with relevant business prospects.",
    },
    hero: {
      eyebrow: "SERVICE",
      h1: "Top B2B Lead Generation Services in India",
      h2: "Find the Right Sales Prospects and Improve Conversion Rates",
      intro: "Finding the right buyers shouldn't be difficult. We research, verify, and connect you with decision-makers who genuinely match your ideal customer profile, helping your team build a stronger, more predictable sales pipeline.",
      cta: "Get Qualified Leads",
      ctaHref: "https://resources.motm.tech/tools",
      imageId: "service-b2b-lead-gen",
    },
    template: 1,
  },
  "b2b-appointment-setting": {
    seo: {
      title: "B2B Appointment Setting Services in India",
      description: "MOTSB2B provides B2B appointment setting services that connect your sales team with qualified prospects and decision-makers, helping turn targeted outreach into sales opportunities.",
    },
    hero: {
      eyebrow: "SERVICE",
      h1: "Top B2B Appointment Setting Services in India",
      h2: "Turn Qualified Prospects into Sales Meetings",
      intro: "Booking qualified meetings with the right decision-makers is the hardest part of B2B sales. We handle targeted outreach and qualification so your sales team spends time on meaningful conversations — not prospecting.",
      cta: "Book Qualified Meetings",
      ctaHref: "https://resources.motm.tech/tools",
      imageId: "service-appointment-setting",
    },
    template: 2,
  },
  "account-based-marketing": {
    seo: {
      title: "Account-Based Marketing Services India | Engineering & Manufacturing",
      description: "MOTSB2B delivers account-based marketing services that help businesses identify high-value accounts, engage key decision-makers, and build qualified B2B opportunities.",
    },
    hero: {
      eyebrow: "SERVICE",
      h1: "Top Account-Based Marketing Services in India",
      h2: "Personalized ABM Strategies Built for B2B Growth",
      intro: "We help B2B businesses identify, engage, and convert high-value accounts through data-driven ABM — combining precise account selection with personalized multi-stakeholder campaigns designed for industrial buying cycles.",
      cta: "Build Your Account Strategy",
      ctaHref: "https://resources.motm.tech/tools",
      imageId: "service-abm",
    },
    template: 3,
  },
  "sales-outsourcing": {
    seo: {
      title: "B2B Sales Outsourcing Services in India",
      description: "MOTSB2B provides B2B sales outsourcing services to help businesses expand sales capacity, reach qualified prospects, manage outreach, and build a consistent sales pipeline.",
    },
    hero: {
      eyebrow: "SERVICE",
      h1: "B2B Sales Outsourcing Services in India",
      h2: "An Embedded Outbound Sales Team, Without the Hiring Overhead",
      intro: "Experienced B2B professionals managing prospecting, lead qualification, follow-ups, and pipeline management as an extension of your team — so you gain a full outbound function without the cost and risk of building one in-house.",
      cta: "Build Your Sales Engine",
      ctaHref: "https://resources.motm.tech/tools",
      imageId: "service-sales-outsourcing",
    },
    template: 2,
  },
  "market-research-account-mapping": {
    seo: {
      title: "Market Research & Account Mapping Services in India",
      description: "MOTSB2B provides market research and account mapping services to identify target markets, high-value accounts, key decision-makers, and opportunities for B2B sales growth.",
    },
    hero: {
      eyebrow: "SERVICE",
      h1: "B2B Market Research & Account Mapping Services in India",
      h2: "Target the Right Accounts Before You Spend a Rupee on Outreach",
      intro: "We analyze industries, markets, competitors, and buying organisations to identify high-potential accounts and map decision-makers — so your outreach is built on intelligence, not guesswork.",
      cta: "Map Your Market",
      ctaHref: "https://resources.motm.tech/tools",
      imageId: "service-market-research",
    },
    template: 1,
  },
  "digital-visibility-authority": {
    seo: {
      title: "B2B Digital Visibility & Authority Support in India",
      description: "MOTSB2B helps B2B businesses strengthen digital visibility, build industry authority, and reach the right audiences through strategic content and online positioning.",
    },
    hero: {
      eyebrow: "SERVICE",
      h1: "B2B Digital Visibility & Authority Support in India",
      h2: "Turn Digital Interest into Qualified Sales Conversations",
      intro: "Strengthen your online presence through strategic content, improved search visibility, and targeted digital campaigns that position your brand as a trusted industry partner — so outreach lands with credibility.",
      cta: "Strengthen Your Authority",
      ctaHref: "https://resources.motm.tech/tools",
      imageId: "service-demand-gen",
    },
    template: 3,
  },
};

// ─── Shared sub-components ────────────────────────────────────────────────────

function TrustBadgeStrip() {
  const badges = [
    "B2B Industrial Specialists",
    "140+ Businesses Supported",
    "Multi-Channel Outreach",
    "Transparent Weekly Reporting",
    "Scalable Without Fixed Headcount",
  ];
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
          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary bg-[rgba(205,62,45,0.08)] border border-primary/15 px-2.5 py-1 rounded-md">
            {cs.sector}
          </span>
        </div>
        <div
          className="text-[clamp(2rem,3.5vw,2.8rem)] font-bold leading-none mb-2 tabular-nums"
          style={{ backgroundImage: "linear-gradient(135deg,#cd3e2d 30%,#e26c49 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
        >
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

function TestimonialCard({ t, delay = 0 }: { t: Testimonial; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl p-7 flex flex-col gap-4"
      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}
    >
      <div className="text-[48px] leading-none" style={{ backgroundImage: "linear-gradient(135deg,#cd3e2d,#e26c49)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", opacity: 0.5 }}>
        "
      </div>
      <p className="text-white/70 text-base leading-relaxed flex-1">{t.quote}</p>
      <div className="pt-4 border-t border-white/10">
        <div className="text-white/65 font-semibold text-sm">{t.attribution}</div>
        <div className="text-white/30 text-[11px] uppercase tracking-wider mt-1">{t.category}</div>
      </div>
    </motion.div>
  );
}

function WhyPartnerCard({ title, desc, idx }: { title: string; desc: string; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="p-7 rounded-2xl border border-border bg-white card-premium flex flex-col gap-3"
    >
      <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg,#cd3e2d,#e26c49)" }}>
        <span className="text-white text-xs font-bold">{String(idx + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="font-semibold text-foreground text-base">{title}</h3>
      <p className="text-[#3a3a3a] text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function FinalCTA({ ctaText }: { ctaText: string }) {
  const { openContactModal } = useContactModal();
  return (
    <section className="py-20 px-6 border-t border-border" style={{ background: "#f7f6f4" }}>
      <div className="max-w-[720px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <MaskedHeading className="heading-2 mb-5">{ctaText}</MaskedHeading>
          <p className="text-[#3a3a3a] text-base leading-relaxed mb-8 max-w-[44ch] mx-auto">
            Tell us about your business. We will be direct about whether and how we can help.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <MagneticWrapper>
              <button type="button" onClick={() => openContactModal()} className="btn-primary">Book a Growth Consultation</button>
            </MagneticWrapper>
            <button type="button" onClick={() => openContactModal({ source: "strategy" })} className="btn-secondary">
              Book a Strategy Call <ArrowRight className="w-4 h-4 inline ml-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Animated accordion ───────────────────────────────────────────────────────

function PageAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col gap-0">
      {items.map((item, idx) => (
        <div key={idx} className="relative border-b border-border last:border-b-0 pl-5">
          <motion.div
            className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full origin-top"
            style={{ background: "linear-gradient(180deg,#cd3e2d 30%,#e26c49 100%)" }}
            initial={false}
            animate={{ scaleY: open === idx ? 1 : 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          />
          <button onClick={() => setOpen(open === idx ? null : idx)} className="w-full flex items-center justify-between gap-6 py-6 text-left">
            <span className="font-sans font-semibold text-foreground text-base md:text-lg">{item.q}</span>
            <ChevronDown className={`w-5 h-5 text-primary shrink-0 transition-transform duration-200 ${open === idx ? "rotate-180" : ""}`} />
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

// ─── TYPE 1 template ──────────────────────────────────────────────────────────

type Type1Data = {
  whyLeadLine: string;
  whyStrip: string[];
  framework: { title: string; desc: string }[];
  included: { title: string; benefit: string; detail: string }[];
  whyPartner: { title: string; desc: string }[];
  cases: CaseStudy[];
  testimonials: Testimonial[];
};

function Type1Layout({ slug, page, data }: { slug: string; page: PageData; data: Type1Data }) {
  const { openContactModal } = useContactModal();
  const [activeIncluded, setActiveIncluded] = useState(0);

  // Framework section ref for in-view
  const frameworkRef = useRef<HTMLDivElement>(null);
  const frameworkInView = useInView(frameworkRef as React.RefObject<Element>, { once: true, margin: "-80px" });

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": page.hero.h1,
    "description": page.seo.description,
    "provider": { "@type": "Organization", "name": "MOTSB2B" },
    "areaServed": "India",
    "serviceType": page.hero.h1,
  };

  return (
    <>
      <SEO
        title={page.seo.title}
        description={page.seo.description}
        canonical={`/services/${slug}`}
        jsonLd={serviceSchema}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pb-24 px-6 border-b border-border" style={{ background: "#0e0e0e" }}>
        <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 65% at 0% 50%, rgba(205,62,45,0.09) 0%, transparent 60%)" }} aria-hidden="true" />
        <div className="relative max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-eyebrow-white mb-4 block">{page.hero.eyebrow}</span>
              <h1 className="font-sans font-bold text-white text-[clamp(1.9rem,3.8vw,3.2rem)] leading-[1.1] mb-3" style={{ letterSpacing: "-0.025em" }}>
                {page.hero.h1}
              </h1>
              <p className="text-white/50 text-base font-medium mb-5">{page.hero.h2}</p>
              <p className="text-white/65 text-base leading-relaxed max-w-[52ch] mb-10">{page.hero.intro}</p>
              <MagneticWrapper>
                {page.hero.ctaHref ? (
                  <a href={page.hero.ctaHref} target="_blank" rel="noopener noreferrer" className="btn-primary">{page.hero.cta} →</a>
                ) : (
                  <button type="button" onClick={() => openContactModal()} className="btn-primary">{page.hero.cta} →</button>
                )}
              </MagneticWrapper>
            </motion.div>
            {/* Right — service graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block h-[380px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <ImagePanel
                entry={images[page.hero.imageId]}
                aspectClass="h-full w-full"
                className="rounded-2xl"
                loading="eager"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Trust strip ──────────────────────────────────────────────── */}
      <TrustBadgeStrip />

      {/* ── Why Businesses Choose Us ─────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow mb-4 block">WHY BUSINESSES CHOOSE US</span>
            <MaskedHeading className="heading-2 max-w-2xl mb-4">
              We create opportunities through personalised outreach — not purchased databases or generic cold emails.
            </MaskedHeading>
            <p className="text-[#3a3a3a] text-base leading-relaxed max-w-[60ch]">{data.whyLeadLine}</p>
          </motion.div>

          {/* Approach strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="flex flex-wrap gap-0 rounded-2xl overflow-hidden border border-border"
          >
            {data.whyStrip.map((item, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-4 border-r border-b border-border last:border-r-0 bg-white flex-1 min-w-[160px]">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: "linear-gradient(135deg,#cd3e2d,#e26c49)" }} />
                <span className="text-foreground text-sm font-medium">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Our Framework ────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow mb-4 block">OUR FRAMEWORK</span>
            <MaskedHeading className="heading-2 max-w-xl">How we deliver results.</MaskedHeading>
          </motion.div>
          <div ref={frameworkRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.framework.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={frameworkInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-7 border border-border bg-white card-premium flex flex-col gap-4"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[11px] text-primary uppercase tracking-wider opacity-70">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-semibold text-foreground text-base leading-snug">{f.title}</h3>
                <p className="text-[#3a3a3a] text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What's Included — click-to-reveal split panel ────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow mb-4 block">WHAT'S INCLUDED</span>
            <MaskedHeading className="heading-2 max-w-xl">Everything in the engagement.</MaskedHeading>
          </motion.div>

          <div className="rounded-2xl border border-border overflow-hidden flex flex-col lg:flex-row">
            {/* Left tabs */}
            <div className="lg:w-[280px] xl:w-[320px] shrink-0 border-r border-border flex flex-col">
              {data.included.map((item, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIncluded(i)}
                  className={`w-full text-left px-7 py-5 border-b border-border last:border-b-0 transition-colors duration-150 relative ${activeIncluded === i ? "bg-[rgba(205,62,45,0.04)]" : "bg-white hover:bg-[#f7f6f4]"}`}
                >
                  {activeIncluded === i && (
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-r-full" style={{ background: "linear-gradient(180deg,#cd3e2d,#e26c49)" }} />
                  )}
                  <span className={`font-semibold text-sm ${activeIncluded === i ? "text-primary" : "text-foreground"}`}>{item.title}</span>
                  <p className="text-[#3a3a3a] text-xs leading-relaxed mt-1">{item.benefit}</p>
                </button>
              ))}
            </div>
            {/* Right content */}
            <div className="flex-1 bg-[#f7f6f4] p-10 lg:p-14 flex items-center min-h-[280px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIncluded}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                >
                  <span className="font-mono text-[11px] text-primary uppercase tracking-widest mb-4 block opacity-70">
                    {String(activeIncluded + 1).padStart(2, "0")} — {data.included[activeIncluded].title.toUpperCase()}
                  </span>
                  <h3 className="font-semibold text-foreground text-xl md:text-2xl mb-4 leading-snug">{data.included[activeIncluded].title}</h3>
                  <p className="text-[#3a3a3a] text-base leading-relaxed max-w-[52ch]">{data.included[activeIncluded].detail}</p>
                  <div className="mt-6 inline-flex items-center gap-2 text-primary text-sm font-semibold">
                    <CheckCircle className="w-4 h-4" />
                    {data.included[activeIncluded].benefit}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Partner With Us ──────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow mb-4 block">WHY PARTNER WITH US</span>
            <MaskedHeading className="heading-2 max-w-xl">Built for industrial B2B — not generic marketing.</MaskedHeading>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {data.whyPartner.map((wp, i) => <WhyPartnerCard key={i} title={wp.title} desc={wp.desc} idx={i} />)}
          </div>
        </div>
      </section>

      {/* ── Case Studies ─────────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
          >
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

      {/* ── Testimonials ─────────────────────────────────────────────── */}
      <section className="py-24 px-6 relative overflow-hidden" style={{ background: "#0e0e0e" }}>
        <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
        <div className="relative z-10 max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow-white mb-4 block">CLIENT FEEDBACK</span>
            <MaskedHeading className="font-sans font-bold text-white text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.1]" style={{ letterSpacing: "-0.02em" }}>
              What clients say.
            </MaskedHeading>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.testimonials.map((t, i) => <TestimonialCard key={i} t={t} delay={i * 0.07} />)}
          </div>
        </div>
      </section>

      <FinalCTA ctaText="Ready to build a qualified pipeline?" />
    </>
  );
}

// ─── TYPE 2 template ──────────────────────────────────────────────────────────

type Type2Data = {
  byNumbers: { metric: string; label: string; source: string }[];
  coverageTitle: string;
  coverageRows: { left: string; right: string }[];
  coverageLeftHead: string;
  coverageRightHead: string;
  framework: { n: string; title: string; desc: string }[];
  whyPartner: { title: string; desc: string }[];
  cases: CaseStudy[];
  testimonials: Testimonial[];
};

function Type2Layout({ slug, page, data }: { slug: string; page: PageData; data: Type2Data }) {
  const { openContactModal } = useContactModal();
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineInView = useInView(timelineRef as React.RefObject<Element>, { once: true, margin: "-80px" });

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": page.hero.h1,
    "description": page.seo.description,
    "provider": { "@type": "Organization", "name": "MOTSB2B" },
    "areaServed": "India",
    "serviceType": page.hero.h1,
  };

  return (
    <>
      <SEO
        title={page.seo.title}
        description={page.seo.description}
        canonical={`/services/${slug}`}
        jsonLd={serviceSchema}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pb-24 px-6 border-b border-border" style={{ background: "#0e0e0e" }}>
        <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 65% at 0% 50%, rgba(205,62,45,0.09) 0%, transparent 60%)" }} aria-hidden="true" />
        <div className="relative max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-eyebrow-white mb-4 block">{page.hero.eyebrow}</span>
              <h1 className="font-sans font-bold text-white text-[clamp(1.9rem,3.8vw,3.2rem)] leading-[1.1] mb-3" style={{ letterSpacing: "-0.025em" }}>
                {page.hero.h1}
              </h1>
              <p className="text-white/50 text-base font-medium mb-5">{page.hero.h2}</p>
              <p className="text-white/65 text-base leading-relaxed max-w-[52ch] mb-10">{page.hero.intro}</p>
              <MagneticWrapper>
                {page.hero.ctaHref ? (
                  <a href={page.hero.ctaHref} target="_blank" rel="noopener noreferrer" className="btn-primary">{page.hero.cta} →</a>
                ) : (
                  <button type="button" onClick={() => openContactModal()} className="btn-primary">{page.hero.cta} →</button>
                )}
              </MagneticWrapper>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block h-[380px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <ImagePanel
                entry={images[page.hero.imageId]}
                aspectClass="h-full w-full"
                className="rounded-2xl"
                loading="eager"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <TrustBadgeStrip />

      {/* ── By The Numbers ───────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow mb-4 block">BY THE NUMBERS</span>
            <MaskedHeading className="heading-2 max-w-xl">Real results from real clients.</MaskedHeading>
            <p className="text-[#3a3a3a] text-sm mt-3 max-w-[50ch]">All figures are from verified MOTSB2B client engagements. No invented statistics.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.byNumbers.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-7 border border-border bg-white card-premium flex flex-col gap-2"
              >
                <div
                  className="text-[clamp(2rem,3.5vw,2.6rem)] font-bold leading-none tabular-nums"
                  style={{ backgroundImage: "linear-gradient(135deg,#cd3e2d 30%,#e26c49 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                >
                  {stat.metric}
                </div>
                <p className="text-foreground font-semibold text-sm">{stat.label}</p>
                <p className="text-[#9a9a9a] text-xs leading-relaxed">{stat.source}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Coverage table ───────────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <span className="text-eyebrow mb-4 block">THE DIFFERENCE</span>
            <MaskedHeading className="heading-2 max-w-2xl">{data.coverageTitle}</MaskedHeading>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-border overflow-hidden"
          >
            {/* Header */}
            <div className="grid grid-cols-2 bg-[#0e0e0e]">
              <div className="px-7 py-4 border-r border-white/10">
                <span className="text-white/40 text-xs font-semibold uppercase tracking-wider">{data.coverageLeftHead}</span>
              </div>
              <div className="px-7 py-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ background: "linear-gradient(90deg,#cd3e2d,#e26c49)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  {data.coverageRightHead}
                </span>
              </div>
            </div>
            {/* Rows */}
            {data.coverageRows.map((row, i) => (
              <div key={i} className={`grid grid-cols-2 border-t border-border ${i % 2 === 0 ? "bg-white" : "bg-[#f7f6f4]"}`}>
                <div className="px-7 py-5 border-r border-border flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full border-2 border-[#d0d0d0] shrink-0 mt-0.5" />
                  <span className="text-[#5a5a5a] text-sm leading-relaxed">{row.left}</span>
                </div>
                <div className="px-7 py-5 flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground text-sm leading-relaxed font-medium">{row.right}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Framework timeline ───────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-14"
          >
            <span className="text-eyebrow mb-4 block">OUR PROCESS</span>
            <MaskedHeading className="heading-2 max-w-xl">How we execute from day one.</MaskedHeading>
          </motion.div>

          {/* Desktop: horizontal timeline */}
          <div ref={timelineRef} className="hidden md:flex items-start relative pt-2">
            <div className="absolute top-[20px] left-[calc(100%/10)] right-[calc(100%/10)] h-[2px]">
              <motion.div
                className="h-full w-full origin-left"
                style={{ background: "linear-gradient(90deg,#cd3e2d 0%,#e26c49 55%,#ff8c38 100%)" }}
                initial={{ scaleX: 0 }}
                animate={timelineInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            {data.framework.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={timelineInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.15 + i * 0.12 }}
                className="flex-1 flex flex-col items-center text-center px-3"
              >
                <div className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center mb-5 shrink-0" style={{ background: "linear-gradient(135deg,#cd3e2d 30%,#e26c49 80%)" }}>
                  <span className="text-white text-xs font-bold">{step.n}</span>
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-2 leading-snug">{step.title}</h3>
                <p className="text-[#5a5a5a] text-xs leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Mobile: vertical */}
          <div className="md:hidden flex flex-col gap-0 relative pl-8">
            <div className="absolute left-[15px] top-0 bottom-0 w-[2px]" style={{ background: "linear-gradient(180deg,#cd3e2d 0%,#e26c49 100%)" }} />
            {data.framework.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative pb-8 last:pb-0"
              >
                <div className="absolute -left-8 w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg,#cd3e2d,#e26c49)" }}>
                  <span className="text-white text-[10px] font-bold">{step.n}</span>
                </div>
                <h3 className="font-semibold text-foreground text-base mb-1">{step.title}</h3>
                <p className="text-[#3a3a3a] text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Partner ──────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow mb-4 block">WHY PARTNER WITH US</span>
            <MaskedHeading className="heading-2 max-w-xl">What sets MOTSB2B apart.</MaskedHeading>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {data.whyPartner.map((wp, i) => <WhyPartnerCard key={i} title={wp.title} desc={wp.desc} idx={i} />)}
          </div>
        </div>
      </section>

      {/* ── Combined Case Studies + Testimonials ─────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow mb-4 block">CLIENT SPOTLIGHT</span>
            <MaskedHeading className="heading-2 max-w-xl">Results and feedback from clients.</MaskedHeading>
          </motion.div>
          {/* Case studies */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            {data.cases.map((cs, i) => <CaseStudyCard key={i} cs={cs} delay={i * 0.07} />)}
          </div>
          {/* Testimonials on dark strip */}
          <div className="rounded-2xl p-8 lg:p-12 relative overflow-hidden" style={{ background: "#0e0e0e" }}>
            <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-5">
              {data.testimonials.map((t, i) => <TestimonialCard key={i} t={t} delay={i * 0.07} />)}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA ctaText="Ready to build your pipeline?" />
    </>
  );
}

// ─── TYPE 3 template ──────────────────────────────────────────────────────────

type Type3Data = {
  caseSpotlight: CaseStudy[];
  comparisonTitle: string;
  comparisonLeftHead: string;
  comparisonRightHead: string;
  comparisonRows: { old: string; ours: string }[];
  delivers: { title: string; desc: string }[];
  framework: { phase: string; desc: string }[];
  whyPartner: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
};

function Type3Layout({ slug, page, data }: { slug: string; page: PageData; data: Type3Data }) {
  const { openContactModal } = useContactModal();
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": page.hero.h1,
    "description": page.seo.description,
    "provider": { "@type": "Organization", "name": "MOTSB2B" },
    "areaServed": "India",
    "serviceType": page.hero.h1,
  };

  return (
    <>
      <SEO
        title={page.seo.title}
        description={page.seo.description}
        canonical={`/services/${slug}`}
        jsonLd={[serviceSchema, faqSchema]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pb-24 px-6 border-b border-border" style={{ background: "#0e0e0e" }}>
        <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 65% at 0% 50%, rgba(205,62,45,0.09) 0%, transparent 60%)" }} aria-hidden="true" />
        <div className="relative max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-eyebrow-white mb-4 block">{page.hero.eyebrow}</span>
              <h1 className="font-sans font-bold text-white text-[clamp(1.9rem,3.8vw,3.2rem)] leading-[1.1] mb-3" style={{ letterSpacing: "-0.025em" }}>
                {page.hero.h1}
              </h1>
              <p className="text-white/50 text-base font-medium mb-5">{page.hero.h2}</p>
              <p className="text-white/65 text-base leading-relaxed max-w-[52ch] mb-10">{page.hero.intro}</p>
              <MagneticWrapper>
                {page.hero.ctaHref ? (
                  <a href={page.hero.ctaHref} target="_blank" rel="noopener noreferrer" className="btn-primary">{page.hero.cta} →</a>
                ) : (
                  <button type="button" onClick={() => openContactModal()} className="btn-primary">{page.hero.cta} →</button>
                )}
              </MagneticWrapper>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block h-[380px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <ImagePanel
                entry={images[page.hero.imageId]}
                aspectClass="h-full w-full"
                className="rounded-2xl"
                loading="eager"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <TrustBadgeStrip />

      {/* ── Case Study Spotlight ─────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow mb-4 block">CLIENT RESULTS</span>
            <MaskedHeading className="heading-2 max-w-xl">What we have delivered.</MaskedHeading>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {data.caseSpotlight.map((cs, i) => <CaseStudyCard key={i} cs={cs} delay={i * 0.08} />)}
          </div>
        </div>
      </section>

      {/* ── Old Way vs Our Way ───────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border" style={{ background: "#f7f6f4" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <span className="text-eyebrow mb-4 block">THE DIFFERENCE</span>
            <MaskedHeading className="heading-2 max-w-2xl">{data.comparisonTitle}</MaskedHeading>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-border overflow-hidden"
          >
            <div className="grid grid-cols-2 bg-[#0e0e0e]">
              <div className="px-7 py-4 border-r border-white/10">
                <span className="text-white/40 text-xs font-semibold uppercase tracking-wider">{data.comparisonLeftHead}</span>
              </div>
              <div className="px-7 py-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ background: "linear-gradient(90deg,#cd3e2d,#e26c49)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  {data.comparisonRightHead}
                </span>
              </div>
            </div>
            {data.comparisonRows.map((row, i) => (
              <div key={i} className={`grid grid-cols-2 border-t border-border ${i % 2 === 0 ? "bg-white" : "bg-[#f7f6f4]"}`}>
                <div className="px-7 py-5 border-r border-border flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full border-2 border-[#d0d0d0] shrink-0 mt-0.5" />
                  <span className="text-[#5a5a5a] text-sm leading-relaxed">{row.old}</span>
                </div>
                <div className="px-7 py-5 flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground text-sm leading-relaxed font-medium">{row.ours}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── What We Deliver ──────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow mb-4 block">WHAT WE DELIVER</span>
            <MaskedHeading className="heading-2 max-w-xl">The full scope of our work.</MaskedHeading>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.delivers.map((d, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-7 border border-border bg-white card-premium flex flex-col gap-3"
              >
                <div className="w-8 h-[3px] rounded-full" style={{ background: "linear-gradient(90deg,#cd3e2d,#e26c49)" }} />
                <h3 className="font-semibold text-foreground text-base">{d.title}</h3>
                <p className="text-[#3a3a3a] text-sm leading-relaxed">{d.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Framework ────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-y border-border relative overflow-hidden" style={{ background: "#0e0e0e" }}>
        <div className="absolute inset-0 blueprint-grid-dark" aria-hidden="true" />
        <div className="relative z-10 max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow-white mb-4 block">OUR FRAMEWORK</span>
            <MaskedHeading className="font-sans font-bold text-white text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.1]" style={{ letterSpacing: "-0.02em" }}>
              How we execute, phase by phase.
            </MaskedHeading>
          </motion.div>
          <div className="flex flex-col gap-0 rounded-2xl border border-white/10 overflow-hidden">
            {data.framework.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="grid grid-cols-1 md:grid-cols-[180px_1fr] border-b border-white/08 last:border-b-0"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <div className="px-7 py-5 border-b md:border-b-0 md:border-r border-white/08 flex items-center">
                  <span className="text-[11px] font-bold uppercase tracking-widest" style={{ background: "linear-gradient(90deg,#cd3e2d,#e26c49)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                    {f.phase}
                  </span>
                </div>
                <div className="px-7 py-5">
                  <p className="text-white/70 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Partner ──────────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-eyebrow mb-4 block">WHY PARTNER WITH US</span>
            <MaskedHeading className="heading-2 max-w-xl">What sets MOTSB2B apart.</MaskedHeading>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.whyPartner.map((wp, i) => <WhyPartnerCard key={i} title={wp.title} desc={wp.desc} idx={i} />)}
          </div>
        </div>
      </section>

      {/* ── FAQs ─────────────────────────────────────────────────────── */}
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
                Direct answers to what industrial businesses ask us before engaging.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <PageAccordion items={data.faqs} />
            </motion.div>
          </div>
        </div>
      </section>

      <FinalCTA ctaText="Ready to move from invisible to in-demand?" />
    </>
  );
}

// ─── Page-specific content ────────────────────────────────────────────────────

const TYPE1_DATA: Record<string, Type1Data> = {
  "b2b-lead-generation": {
    whyLeadLine: "We build a qualified pipeline from scratch — mapping your ideal accounts, identifying decision-makers, running multi-channel outreach, and qualifying every lead before it reaches your team. Every contact is researched and verified, never purchased from a list.",
    whyStrip: ["ICP Definition", "Account Research", "Decision-Maker Identification", "Outreach", "Qualification", "Meeting Generation", "Sales Feedback"],
    framework: [
      { title: "Understand Your Business", desc: "We start by learning your product, current clients, competitive position, and the sales outcomes you need. This shapes every subsequent decision." },
      { title: "Identify Your ICP", desc: "Define the firmographic, geographic, and behavioural profile of the accounts most likely to buy — and build consensus around who to target and who to exclude." },
      { title: "Build High-Quality Prospects", desc: "Construct a verified account and decision-maker list from primary research — company name, contact, role, email, LinkedIn, and phone. Never from a purchased database." },
      { title: "Multi-Channel Outreach", desc: "Execute coordinated outreach across calling, email, LinkedIn, and WhatsApp with consistent, professional messaging tailored to each account type." },
      { title: "Lead Qualification", desc: "Every prospect is qualified against your criteria — budget, authority, need, and timing — before handoff. Your team receives only sales-ready leads." },
      { title: "Reporting & Optimisation", desc: "Weekly dashboards covering outreach activity, response rates, pipeline status, and next actions. Strategy is adjusted based on what the data shows each week." },
    ],
    included: [
      { title: "Strategic Planning", benefit: "Foundation for every outreach decision", detail: "We spend the first phase understanding your business, your sales history, and your target market before any outreach begins. A poorly planned campaign wastes resource and goodwill. We build the plan first." },
      { title: "Prospect Research", benefit: "Verified decision-maker data, not bulk lists", detail: "Every prospect record is built from primary research: company name, decision-maker name, role, email, LinkedIn profile, and direct phone number — verified and formatted before it enters outreach." },
      { title: "Email Copywriting", benefit: "Personalised, industry-specific messaging", detail: "We write outreach emails tailored to each account type and sector — not generic templates. Subject lines, hooks, and value propositions are calibrated to your ICP's real business concerns." },
      { title: "LinkedIn Outreach", benefit: "Professional network engagement at scale", detail: "Systematic LinkedIn connection and messaging sequences targeted at named decision-makers — coordinated alongside email and calling to create multi-touchpoint presence." },
      { title: "CRM Updates", benefit: "Full pipeline visibility at all times", detail: "Every interaction, status change, and next action is logged in your CRM or our reporting system. You always know what is active, what is stalling, and what requires attention." },
      { title: "Performance Reports", benefit: "Transparent weekly reporting", detail: "Every week you receive a structured report: contacts reached, responses received, meetings booked, pipeline value at each stage, and the actions planned for the following week." },
    ],
    whyPartner: [
      { title: "Dedicated Specialists", desc: "You get a dedicated team of researchers and outreach specialists assigned to your account — not a shared resource pool rotating across dozens of clients." },
      { title: "Tailored Strategy", desc: "Every campaign is designed around your specific ICP, sales cycle, and market — not adapted from a generic playbook that was built for a different business." },
      { title: "Transparent Reporting", desc: "Weekly structured reports, direct team access, and honest updates on what is working and what needs to change. No black boxes, no vanity metrics." },
      { title: "Scalable Growth", desc: "Ramp outreach volume up or down as your pipeline requirements change — without the delays and costs of hiring and training internal staff." },
    ],
    cases: [CASES.epc, CASES.precision],
    testimonials: [ALL_TESTIMONIALS[0], ALL_TESTIMONIALS[2], ALL_TESTIMONIALS[3]],
  },
  "market-research-account-mapping": {
    whyLeadLine: "Before you spend resources on outreach, you need to know exactly which companies to target, which contacts control the purchase decision, and what the competitive landscape looks like. We build that intelligence foundation so nothing is wasted.",
    whyStrip: ["ICP Definition", "TAM Analysis", "Account Universe Build", "Decision-Maker Mapping", "Importer Research", "Opportunity Scoring"],
    framework: [
      { title: "ICP Definition", desc: "Establish the precise firmographic, geographic, and behavioural profile of your ideal customer — including the industries, company sizes, geographies, and buying patterns that define a high-probability account." },
      { title: "Account Universe Build", desc: "Construct a full company-level account list for your total addressable market — organised by segment priority and enriched with key firmographic data." },
      { title: "Decision-Maker Mapping", desc: "Identify the individuals who make or influence the purchase decision at each target account: name, role, email, direct phone, and LinkedIn profile — all researched from primary sources." },
      { title: "Importer & International Buyer Research", desc: "For exporters, we identify verified importers, distributors, and OEM buyers in target geographies — with company profiles, buyer contacts, and volume indicators." },
      { title: "Competitive Landscape Analysis", desc: "Map the competitive field: who your target accounts are currently buying from, what gaps exist in their supply relationships, and where your positioning is strongest." },
      { title: "Opportunity Validation", desc: "Score and prioritise the account list by fit, buying signals, and strategic value — so outreach investment goes to the highest-probability opportunities first." },
    ],
    included: [
      { title: "TAM Analysis", benefit: "Know the full size of your opportunity before targeting", detail: "We calculate your total addressable market by sector, geography, and company size — giving you a clear picture of market potential before you commit outreach resource to any segment." },
      { title: "ICP Definition", benefit: "Eliminate wasted outreach from day one", detail: "We work with your team to define the precise characteristics of your ideal customer — firmographic filters, buying cycle length, authority structure, and fit criteria — so every account on the list is worth pursuing." },
      { title: "Account List Build", benefit: "A verified, enriched account universe", detail: "Company-level records for every target account in your defined market: company name, size, sector, location, turnover band, and current supplier relationship indicators." },
      { title: "Decision-Maker Data", benefit: "Right contact, right role, right channel", detail: "Name, title, email address, direct phone number, and LinkedIn profile for each decision-maker at your target accounts — researched individually, not scraped from directories." },
      { title: "Importer Research", benefit: "International buyer access for exporters", detail: "Verified importer and international buyer records for export-focused businesses: company name, country, category, purchasing contact, and import volume indicators." },
      { title: "Opportunity Scoring", benefit: "Prioritise where your resource goes", detail: "Each account is scored by strategic fit, buying readiness indicators, and competitive opportunity — so your team approaches the highest-value accounts first." },
    ],
    whyPartner: [
      { title: "Primary Research Only", desc: "Every record is built from active research — company websites, trade registries, LinkedIn, and direct verification. We never resell purchased data lists." },
      { title: "Industrial Sector Depth", desc: "Our researchers understand industrial procurement structures, buying cycles, and the decision-making roles specific to engineering and manufacturing businesses." },
      { title: "Export-Ready Intelligence", desc: "For businesses expanding internationally, we have specific research capability for importer identification, international buyer profiling, and export market mapping." },
      { title: "Outreach-Ready Output", desc: "The account and decision-maker data we deliver is formatted and verified for immediate outreach — not raw data that requires months of internal cleaning and enrichment." },
    ],
    cases: [CASES.belts, CASES.epc],
    testimonials: [ALL_TESTIMONIALS[2], ALL_TESTIMONIALS[1], ALL_TESTIMONIALS[0]],
  },
};

const TYPE2_DATA: Record<string, Type2Data> = {
  "b2b-appointment-setting": {
    byNumbers: [
      { metric: "127", label: "EPC conversations initiated", source: "EPC & Environmental Services engagement" },
      { metric: "92%", label: "Follow-up rate maintained", source: "EPC pipeline development programme" },
      { metric: "150+", label: "Qualified leads delivered", source: "Precision Component MNC engagement" },
      { metric: "$2.5M+", label: "Pipeline value built", source: "Precision Component MNC engagement" },
    ],
    coverageTitle: "Why generic lead-gen agencies don't work for appointment setting.",
    coverageLeftHead: "Generic approach — why it fails",
    coverageRightHead: "MOTSB2B approach",
    coverageRows: [
      { left: "Contacts passed without qualification — your team screens them cold", right: "Every meeting is pre-qualified against your criteria before it enters your diary" },
      { left: "Outreach stops at one or two touchpoints, missing the majority of buyers", right: "7+ touchpoints per prospect across calling, email, LinkedIn, and WhatsApp" },
      { left: "Meetings booked with the wrong decision-maker or wrong company tier", right: "Decision-maker identification and authority mapping before outreach begins" },
      { left: "No context provided before the meeting — your team walks in cold", right: "Meeting briefs delivered with prospect background, conversation history, and known objections" },
      { left: "Activity metrics only — calls made, emails sent — not pipeline outcomes", right: "Pipeline metrics: qualified conversations, meetings booked, and handoff quality" },
    ],
    framework: [
      { n: "01", title: "Discovery & Sales Strategy", desc: "Understand your product, current win patterns, target market, and what a qualified meeting looks like for your team." },
      { n: "02", title: "Define ICP & Build Target List", desc: "Set the firmographic and role-based profile for the right accounts. Build a verified prospect list with decision-maker contacts." },
      { n: "03", title: "Reach Decision-Makers", desc: "Execute multi-channel outreach — calling, email, LinkedIn — across a structured sequence with consistent follow-up." },
      { n: "04", title: "Qualify & Schedule", desc: "Qualify each prospect against your criteria before booking. Confirm the appointment, share a pre-meeting brief, and log everything in CRM." },
      { n: "05", title: "Performance Insights", desc: "Weekly reporting on outreach activity, appointment quality, and pipeline progression. Continuous optimisation based on data." },
    ],
    whyPartner: [
      { title: "Experienced Appointment-Setting Specialists", desc: "Dedicated specialists who understand industrial and B2B buying cycles — not generalist telemarketers reading from a script." },
      { title: "Qualified Leads, Not Just Contacts", desc: "Every meeting we book is pre-qualified. Your team spends time on conversations that can convert, not cold screening calls that waste capacity." },
      { title: "Data-Driven Reporting", desc: "Weekly structured reports covering appointments delivered, pipeline quality, and next-step actions. You always know exactly what is in your diary and why." },
      { title: "Scalable Appointment Setting", desc: "Scale the volume of qualified meetings up or down based on your sales team's capacity and pipeline requirements — without hiring or training delays." },
    ],
    cases: [CASES.epc, CASES.precision],
    testimonials: [ALL_TESTIMONIALS[0], ALL_TESTIMONIALS[1]],
  },
  "sales-outsourcing": {
    byNumbers: [
      { metric: "70+", label: "New customers acquired", source: "Steel & Alloy Trading engagement" },
      { metric: "~30%", label: "Business growth attributed to new pipeline", source: "Steel & Alloy Trading engagement" },
      { metric: "300+", label: "Accounts researched for export programme", source: "Industrial Belt Manufacturing engagement" },
      { metric: "120+", label: "Qualified international buyers identified", source: "Industrial Belt Manufacturing engagement" },
    ],
    coverageTitle: "What an outsourced sales team covers — and where in-house falls short.",
    coverageLeftHead: "In-house sales gaps",
    coverageRightHead: "MOTSB2B outsourced team",
    coverageRows: [
      { left: "Months of hiring, onboarding, and training before any pipeline activity", right: "Operational within weeks — researchers, outreach specialists, and coordinators already in place" },
      { left: "Fixed overhead: salaries, benefits, and training costs whether the pipeline is active or not", right: "Scalable engagement model — ramp up or down without fixed headcount risk" },
      { left: "Founder or senior staff drawn into prospecting, consuming strategic time", right: "Full pipeline function managed externally — leadership focuses on closing and delivery" },
      { left: "No structured outreach process or CRM discipline — activity is person-dependent", right: "Systematic process: ICP → research → outreach → qualification → CRM → reporting" },
      { left: "Pipeline visibility is low — no consistent reporting on what is active or stalling", right: "Weekly dashboards with opportunity stage tracking, meeting outcomes, and pipeline value" },
    ],
    framework: [
      { n: "01", title: "Onboarding & Strategy", desc: "Learn your product, current customers, competitive positioning, and the sales KPIs that matter most for your business." },
      { n: "02", title: "ICP & Target List Build", desc: "Define the ideal customer profile. Build a verified account and decision-maker list from primary research." },
      { n: "03", title: "Prospecting & Outreach", desc: "Execute multi-channel outreach across calling, email, LinkedIn, and WhatsApp with structured follow-up sequences." },
      { n: "04", title: "Qualification & Pipeline Handoff", desc: "Qualify prospects against your criteria. Hand off sales-ready leads with full context: contact history, objections, and timing." },
      { n: "05", title: "Reporting & Optimisation", desc: "Weekly dashboards covering pipeline value, meeting quality, conversion trends, and actions for the following week." },
    ],
    whyPartner: [
      { title: "A Full Outbound Function, Not a Lead List", desc: "We manage the entire outbound sales development process — from research and outreach through qualification and handoff. Not just a list of contacts." },
      { title: "Industrial B2B Expertise", desc: "Our team understands the buying cycles, decision-maker structures, and sales dynamics of engineering, manufacturing, and industrial B2B." },
      { title: "Aligned KPIs", desc: "We measure what matters: qualified meetings delivered, pipeline value generated, and conversion rates — not just call volumes or emails sent." },
      { title: "Transparent and Direct", desc: "Weekly check-ins, shared dashboards, and direct access to your team. You always know what is happening and can redirect the effort if priorities shift." },
    ],
    cases: [CASES.steel, CASES.belts],
    testimonials: [ALL_TESTIMONIALS[1], ALL_TESTIMONIALS[3]],
  },
};

const TYPE3_DATA: Record<string, Type3Data> = {
  "account-based-marketing": {
    caseSpotlight: [CASES.automation, CASES.precision],
    comparisonTitle: "Broad outreach vs. targeted account-based marketing.",
    comparisonLeftHead: "Broad outreach approach",
    comparisonRightHead: "MOTSB2B ABM approach",
    comparisonRows: [
      { old: "Outreach to hundreds of accounts with identical messaging", ours: "Named-account lists curated by strategic fit and buying potential" },
      { old: "Single point of contact per company — often the wrong one", ours: "Full decision-unit mapping: procurement, engineering, C-suite, finance" },
      { old: "Generic email campaigns with low personalisation", ours: "Account-specific messaging tailored to each stakeholder's role and concerns" },
      { old: "Short follow-up windows — abandon after 2–3 touches", ours: "Long-cycle nurture across 6–18 months aligned to industrial buying timelines" },
      { old: "No tracking of account penetration or relationship depth", ours: "Account pipeline tracking with stakeholder engagement scoring per quarter" },
    ],
    delivers: [
      { title: "Data-Driven Account Selection", desc: "We build named-account lists based on strategic fit, deal size potential, competitive displacement opportunity, and buying readiness indicators — not broad industry categories." },
      { title: "Personalised Campaign Strategy", desc: "Every target account receives messaging calibrated to its specific business situation, sector challenges, and procurement context — not a template adapted from another campaign." },
      { title: "Decision-Maker Engagement", desc: "We identify and engage procurement heads, plant managers, engineering directors, and C-suite stakeholders — whoever controls or influences the purchase — with role-appropriate outreach." },
      { title: "End-to-End ABM Execution", desc: "From account selection and contact research through outreach, follow-up, and qualification — we manage the entire ABM process as an embedded function." },
      { title: "Transparent Reporting", desc: "Account-level engagement tracking, stakeholder contact status, pipeline stage, and next-step actions — visible in weekly structured reporting." },
    ],
    framework: [
      { phase: "Account Targeting", desc: "Build named-account lists based on strategic fit, deal size potential, and competitive opportunity. Define the decision-making unit at each account." },
      { phase: "Stakeholder Mapping", desc: "Identify every individual who influences or approves the purchase — by name, role, contact details, and seniority level — across procurement, engineering, and leadership." },
      { phase: "Personalised Engagement", desc: "Execute account-specific outreach sequences across calling, email, and LinkedIn — with messaging tailored to each stakeholder's role and the account's specific business situation." },
      { phase: "Long-Cycle Nurture", desc: "Maintain consistent, relevant contact across the full industrial buying cycle — 6 to 18 months — with value-driven touchpoints that build credibility and sustain visibility." },
      { phase: "Pipeline Conversion", desc: "Qualify engaged accounts, arrange discovery conversations, and hand off to your team with full context: stakeholder map, conversation history, and identified next steps." },
    ],
    whyPartner: [
      { title: "Data-Driven Account Selection", desc: "Every account on the target list is there because of strategic fit — not because it appears on an industry directory." },
      { title: "Personalised Campaign Strategy", desc: "We build account-specific messaging rather than adapting generic templates. Personalisation at scale is a capability, not a claim." },
      { title: "B2B Sales Expertise", desc: "Our team understands the complexity of industrial B2B buying: long cycles, multiple stakeholders, technical evaluation, and price sensitivity." },
      { title: "End-to-End ABM Execution", desc: "We manage the entire ABM process — from account selection to qualified handoff — so your team focuses on closing, not campaign management." },
      { title: "Transparent Reporting", desc: "Account-level visibility: who has been contacted, what stage each account is at, and what the next action is — reported every week." },
    ],
    faqs: [
      { q: "What is ABM and how is it different from standard lead generation?", a: "Account-Based Marketing targets a defined list of specific named accounts with personalised, multi-stakeholder campaigns — rather than broad outreach to a large pool of contacts. Where lead generation casts a wide net, ABM focuses intensive effort on the accounts most likely to deliver large or strategic deals. It is particularly effective for complex, long-cycle industrial sales where multiple stakeholders are involved in the purchase decision." },
      { q: "How many accounts are included in an ABM programme?", a: "Typical ABM engagements target between 20 and 150 named accounts depending on the average deal size and the number of stakeholders per account. The approach is deliberately focused — depth of engagement per account matters more than volume of outreach." },
      { q: "How long does an ABM campaign take to produce results?", a: "Enterprise industrial sales cycles typically run 6 to 18 months. An ABM programme is designed to operate within that timeline — building stakeholder relationships, maintaining visibility, and qualifying opportunities progressively rather than expecting immediate pipeline conversion. Initial engagement metrics are visible within the first 30 to 60 days." },
      { q: "Do you target the same contacts we are already speaking to?", a: "Our onboarding process maps your existing relationships and sales activity before outreach begins. We build around your current contacts — targeting new stakeholders within the same accounts, or identifying new accounts entirely, depending on your strategic priorities." },
      { q: "What does a qualified ABM handoff look like?", a: "When an account reaches qualification stage, your team receives a full account dossier: stakeholder map, contact history across all touchpoints, identified needs and objections, decision timeline, and recommended next steps. The goal is a warm handoff, not a cold introduction." },
    ],
  },
  "digital-visibility-authority": {
    caseSpotlight: [CASES.precision, CASES.epc],
    comparisonTitle: "Being invisible online vs. building authority that converts.",
    comparisonLeftHead: "Invisible online — the cost",
    comparisonRightHead: "MOTSB2B authority approach",
    comparisonRows: [
      { old: "Outreach arrives to a company with no LinkedIn presence, no content, no credibility signals", ours: "An optimised LinkedIn profile and company page that reinforces every outreach message" },
      { old: "Prospects search the company online and find nothing — or find competitors instead", ours: "Search visibility improvements that surface your business when buyers are actively researching" },
      { old: "No third-party validation: no case studies, no testimonials, no proof of capability", ours: "Case study and testimonial documentation that builds trust with sceptical B2B buyers" },
      { old: "Website exists but provides no conversion path for B2B enquiries", ours: "Website credibility review and conversion-focused recommendations to turn visits into enquiries" },
      { old: "No content strategy — nothing to share, nothing to engage prospects with over time", ours: "Thought-leadership content strategy that keeps the brand visible across the full sales cycle" },
    ],
    delivers: [
      { title: "LinkedIn Authority Building", desc: "Optimise the company page and relevant personal profiles with positioning that speaks directly to your target buyer — sector expertise, proof points, and consistent professional presence." },
      { title: "Search Visibility Improvement", desc: "Keyword research and on-page optimisation targeting the search terms your B2B buyers use when evaluating suppliers — so your business appears where it should." },
      { title: "Thought Leadership Content", desc: "A structured content strategy and content creation support that positions your team as credible, knowledgeable voices in your sector — building trust over the long buying cycle." },
      { title: "Case Study & Testimonial Documentation", desc: "We help you capture, structure, and present your real client outcomes in formats that resonate with procurement and technical decision-makers." },
      { title: "Digital Lead Nurturing", desc: "Strategic use of content and digital touchpoints to maintain visibility with prospects across the full 6–18 month industrial buying cycle — so outreach lands with context." },
    ],
    framework: [
      { phase: "Digital Audit", desc: "Assess your current LinkedIn presence, website credibility, search visibility, and content output against what buyers expect from a trusted industrial supplier." },
      { phase: "Strategy Development", desc: "Build a prioritised digital authority plan aligned to your target audience — identifying the channels, content types, and visibility improvements with the highest return." },
      { phase: "Content & Profile Execution", desc: "Implement profile optimisations, build an initial content library, and establish a consistent publishing cadence across the channels your buyers use." },
      { phase: "Search & Visibility", desc: "Apply targeted on-page SEO improvements, Google Business Profile optimisation, and local search signals to increase discoverability with buyers actively researching." },
      { phase: "Nurture & Measure", desc: "Maintain content output, track engagement and visibility metrics, and continuously refine the strategy based on what drives enquiry and pipeline activity." },
    ],
    whyPartner: [
      { title: "B2B Industrial Focus", desc: "We understand what industrial buyers look for when evaluating a supplier online — and we build digital authority around those specific credibility signals." },
      { title: "Integrated With Outreach", desc: "Our digital visibility work is coordinated with outreach activity — so when a prospect receives a message and searches the brand, what they find reinforces the conversation." },
      { title: "Real Proof Over Vanity Metrics", desc: "We prioritise content and visibility improvements that contribute to pipeline — not follower counts or engagement metrics that look active but convert nothing." },
      { title: "Practical Content Strategy", desc: "Content plans are built around what your team can realistically produce and what your buyers actually care about — not ambitious editorial calendars that collapse after week three." },
      { title: "Credibility Documentation", desc: "We help you capture and structure your real case studies and client outcomes — turning delivery capability into visible proof that works before, during, and after any sales conversation." },
    ],
    faqs: [
      { q: "We already have a website — why do we need digital visibility work?", a: "Having a website is different from having a credible, discoverable online presence. Most industrial B2B websites exist but are not optimised for the search terms buyers use, lack third-party validation, and provide no consistent content that keeps the brand visible between outreach touchpoints. We address all of these gaps." },
      { q: "How long before digital visibility improvements show results?", a: "LinkedIn optimisation and content improvements can show engagement impact within 30 to 60 days. Search visibility improvements typically take 3 to 6 months to build measurable ranking changes. The full benefit of digital authority work compounds over time — it is a medium-term investment, not a quick-win tactic." },
      { q: "Do we need to produce content ourselves?", a: "Not at the pace of a media company. Our content strategy is built around what your team can realistically produce and review — often one or two pieces per month — with topic selection, structure, and drafts provided. You review and approve; we handle the production and publishing." },
      { q: "What is the difference between digital visibility and paid advertising?", a: "Digital visibility focuses on organic presence — search rankings, LinkedIn authority, and content credibility — which builds over time and does not require ongoing ad spend. Paid advertising can complement this, but we do not run paid campaigns as a core part of this service. The goal is sustainable authority, not rented attention." },
      { q: "Can this be run alongside an outreach programme?", a: "Yes — and it works best when the two are integrated. Outreach creates the first touchpoint; digital authority ensures that when a prospect searches the brand after receiving a message, what they find builds trust rather than uncertainty. Running both together significantly improves outreach response rates." },
    ],
  },
};

// ─── Dispatcher ────────────────────────────────────────────────────────────────

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const s = slug ?? "b2b-lead-generation";
  const page = PAGES[s] ?? PAGES["b2b-lead-generation"];

  if (page.template === 1) {
    const data = TYPE1_DATA[s] ?? TYPE1_DATA["b2b-lead-generation"];
    return <Type1Layout slug={s} page={page} data={data} />;
  }
  if (page.template === 2) {
    const data = TYPE2_DATA[s] ?? TYPE2_DATA["b2b-appointment-setting"];
    return <Type2Layout slug={s} page={page} data={data} />;
  }
  const data = TYPE3_DATA[s] ?? TYPE3_DATA["account-based-marketing"];
  return <Type3Layout slug={s} page={page} data={data} />;
}
