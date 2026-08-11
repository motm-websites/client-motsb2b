import { Link, useLocation } from "wouter";
import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

type DropdownKey = "services" | "work" | "insights" | null;

// ── Data ──────────────────────────────────────────────────────────────────────

const SERVICES = [
  { title: "B2B Lead Generation",      desc: "Qualified pipeline, not just leads",           href: "/services" },
  { title: "Appointment Setting",       desc: "Sales-ready meetings booked",                  href: "/services" },
  { title: "Account-Based Marketing",   desc: "Target the accounts that matter",              href: "/services" },
  { title: "Demand Generation",         desc: "Create market awareness and intent",           href: "/services" },
  { title: "Sales Outsourcing",         desc: "A full outbound engine, on demand",            href: "/services" },
  { title: "SDR / BDR Outsourcing",    desc: "Dedicated reps without the hiring risk",       href: "/services" },
  { title: "Inside Sales",             desc: "Structured pipeline from first call",          href: "/services" },
  { title: "Market Research",          desc: "ICP and account mapping at depth",             href: "/services" },
  { title: "Outbound Sales",           desc: "Multi-channel prospecting and follow-up",      href: "/services" },
  { title: "Pipeline Management",      desc: "Visibility, forecasting, and follow-through",  href: "/services" },
];

const WORK_ITEMS = [
  {
    sector: "EPC & Environmental Services",
    outcome: "127 new decision-maker conversations built from zero outreach",
    href: "/work",
  },
  {
    sector: "Precision Component Manufacturing",
    outcome: "2×–3× revenue growth via system-driven acquisition",
    href: "/work",
  },
  {
    sector: "Industrial Automation ABM",
    outcome: "Named-account pipeline built for high-value industrial buyers",
    href: "/work",
  },
  {
    sector: "Industrial Belt Export Expansion",
    outcome: "60+ qualified international importers identified",
    href: "/work",
  },
  {
    sector: "Steel & Alloy Trading",
    outcome: "−75% owner time in sales · +40% pipeline predictability",
    href: "/work",
  },
];

const INSIGHTS_ITEMS = [
  {
    title: "Why Referral-Only Pipelines Are a Silent Liability",
    excerpt: "Most industrial companies don't know they have a pipeline problem until they need growth.",
    category: "Pipeline",
    href: "/insights/why-referral-only-pipelines-are-a-silent-liability",
  },
  {
    title: "The ICP Problem in Industrial Sales",
    excerpt: "A precise ICP is the difference between a 30% and a 70% conversion rate on proposals.",
    category: "Strategy",
    href: "/insights/the-icp-problem-in-industrial-sales",
  },
  {
    title: "How to Structure a B2B Sales Team for an Engineering Company",
    excerpt: "When to hire your first salesperson and how to set targets that produce pipeline.",
    category: "Sales Organisation",
    href: "/insights/how-to-structure-a-b2b-sales-team-for-an-engineering-company",
  },
];

// ── Sub-panels ─────────────────────────────────────────────────────────────────

function ServicesPanel({ close }: { close: () => void }) {
  return (
    <div>
      <div className="grid grid-cols-3 gap-0.5 mb-3">
        {SERVICES.map((s) => (
          <Link
            key={s.title}
            href={s.href}
            onClick={close}
            className="flex items-start gap-3 p-3.5 rounded-xl hover:bg-[rgba(205,62,45,0.055)] transition-colors group"
          >
            <span
              className="mt-[5px] w-2 h-2 rounded-full shrink-0"
              style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }}
            />
            <div>
              <div className="text-[13px] font-semibold text-[#1a1a1a] group-hover:text-[#cd3e2d] transition-colors leading-snug">
                {s.title}
              </div>
              <div className="text-[12px] text-[#6b6b6b] mt-0.5 leading-snug">{s.desc}</div>
            </div>
          </Link>
        ))}
      </div>
      <div className="border-t border-black/[0.06] pt-3 flex items-center justify-between">
        <span className="text-[11px] text-[#6b6b6b]">Full-service B2B pipeline — strategy through execution</span>
        <Link
          href="/services"
          onClick={close}
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#cd3e2d] hover:underline"
        >
          View all services <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}

function WorkPanel({ close }: { close: () => void }) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-8">
      <div className="flex flex-col gap-0.5">
        {WORK_ITEMS.map((w) => (
          <Link
            key={w.sector}
            href={w.href}
            onClick={close}
            className="flex items-center justify-between p-3.5 rounded-xl hover:bg-[rgba(205,62,45,0.055)] transition-colors group"
          >
            <div className="flex items-start gap-3 min-w-0">
              <span
                className="mt-[5px] w-2 h-2 rounded-full shrink-0"
                style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }}
              />
              <div>
                <div className="text-[13px] font-semibold text-[#1a1a1a] group-hover:text-[#cd3e2d] transition-colors">
                  {w.sector}
                </div>
                <div className="text-[12px] text-[#6b6b6b] mt-0.5 leading-snug">{w.outcome}</div>
              </div>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-[#c0c0c0] shrink-0 ml-4 group-hover:text-[#cd3e2d] group-hover:translate-x-0.5 transition-all" />
          </Link>
        ))}
      </div>
      <div className="w-[180px] border-l border-black/[0.06] pl-8 flex flex-col justify-between py-1">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-[#6b6b6b] mb-3">All cases span</div>
          {["EPC", "Precision Mfg.", "Automation", "Export", "Trading"].map((t) => (
            <div key={t} className="text-[12px] text-[#1a1a1a] mb-1.5 font-medium">{t}</div>
          ))}
        </div>
        <Link
          href="/work"
          onClick={close}
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#cd3e2d] hover:underline mt-4"
        >
          All case studies <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}

function InsightsPanel({ close }: { close: () => void }) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-8">
      <div className="flex flex-col gap-0.5">
        {INSIGHTS_ITEMS.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            onClick={close}
            className="flex items-center justify-between p-3.5 rounded-xl hover:bg-[rgba(205,62,45,0.055)] transition-colors group"
          >
            <div className="flex items-start gap-3 min-w-0">
              <span
                className="mt-[5px] w-2 h-2 rounded-full shrink-0"
                style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }}
              />
              <div>
                <div className="text-[13px] font-semibold text-[#1a1a1a] group-hover:text-[#cd3e2d] transition-colors">
                  {p.title}
                </div>
                <div className="text-[12px] text-[#6b6b6b] mt-0.5 leading-snug">{p.excerpt}</div>
              </div>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-[#c0c0c0] shrink-0 ml-4 group-hover:text-[#cd3e2d] group-hover:translate-x-0.5 transition-all" />
          </Link>
        ))}
      </div>
      <div className="w-[180px] border-l border-black/[0.06] pl-8 flex flex-col justify-between py-1">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-[#6b6b6b] mb-3">Topics</div>
          {["Pipeline", "Strategy", "Sales Organisation", "ICP", "Outbound"].map((t) => (
            <div key={t} className="text-[12px] text-[#1a1a1a] mb-1.5 font-medium">{t}</div>
          ))}
        </div>
        <Link
          href="/insights"
          onClick={close}
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#cd3e2d] hover:underline mt-4"
        >
          All articles <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}

// ── Dropdown wrapper ───────────────────────────────────────────────────────────

const panelVariants = {
  hidden:  { opacity: 0, y: -10, scale: 0.985 },
  visible: { opacity: 1, y: 0,   scale: 1,
    transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -8,  scale: 0.985,
    transition: { duration: 0.14, ease: "easeIn" } },
};

// ── Main Navbar ────────────────────────────────────────────────────────────────

export function Navbar() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = useCallback((key: DropdownKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(key);
  }, []);

  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 140);
  }, []);

  const closeNow = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(null);
  }, []);

  const NAV_LINKS = [
    { href: "/about",      label: "About",      dropdown: null },
    { href: "/services",   label: "Services",   dropdown: "services" as DropdownKey },
    { href: "/industries", label: "Industries", dropdown: null },
    { href: "/work",       label: "Work",       dropdown: "work" as DropdownKey },
    { href: "/insights",   label: "Insights",   dropdown: "insights" as DropdownKey },
  ];

  return (
    <>
      <nav className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8 pointer-events-none">
        {/* This container is relative — dropdown panels are anchored here */}
        <div className="max-w-5xl mx-auto relative">

          {/* ── Pill ── */}
          <div
            className="pointer-events-auto flex items-center justify-between px-4 md:px-5 h-[58px]
              bg-white/88 backdrop-blur-[14px] rounded-full
              border border-black/[0.07] shadow-[0_4px_24px_rgba(0,0,0,0.10)]"
          >
            {/* Logo */}
            <Link href="/" aria-label="MOTSB2B — Home" className="shrink-0" onClick={closeNow}>
              <BrandMark />
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-0.5">
              {NAV_LINKS.map((link) =>
                link.dropdown ? (
                  <button
                    key={link.href}
                    onMouseEnter={() => openDropdown(link.dropdown)}
                    onMouseLeave={scheduleClose}
                    onClick={() => {
                      if (activeDropdown === link.dropdown) closeNow();
                      else openDropdown(link.dropdown);
                    }}
                    className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors select-none
                      ${location.startsWith(link.href) || activeDropdown === link.dropdown
                        ? "text-[#cd3e2d] bg-[rgba(205,62,45,0.07)]"
                        : "text-[#1a1a1a] hover:text-[#cd3e2d] hover:bg-[rgba(205,62,45,0.05)]"
                      }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${
                        activeDropdown === link.dropdown ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeNow}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors
                      ${location === link.href
                        ? "text-[#cd3e2d] bg-[rgba(205,62,45,0.07)]"
                        : "text-[#1a1a1a] hover:text-[#cd3e2d] hover:bg-[rgba(205,62,45,0.05)]"
                      }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/contact"
                onClick={closeNow}
                className="hidden md:inline-flex btn-primary !px-4 !py-2 !text-sm whitespace-nowrap"
              >
                Get Your B2B Growth Plan
              </Link>
              <button
                className="md:hidden text-[#1a1a1a] p-1.5"
                onClick={() => { closeNow(); setMobileMenuOpen(true); }}
                aria-label="Open menu"
                data-testid="button-menu-open"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* ── Dropdown panels ── */}
          <AnimatePresence>
            {activeDropdown && (
              <motion.div
                key={activeDropdown}
                variants={panelVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onMouseEnter={() => openDropdown(activeDropdown)}
                onMouseLeave={scheduleClose}
                className="pointer-events-auto absolute left-0 right-0 mt-2.5
                  bg-white/96 backdrop-blur-[16px] rounded-2xl
                  border border-black/[0.07] shadow-[0_16px_48px_rgba(0,0,0,0.11),0_2px_8px_rgba(0,0,0,0.06)]
                  p-5"
              >
                {activeDropdown === "services"  && <ServicesPanel  close={closeNow} />}
                {activeDropdown === "work"      && <WorkPanel      close={closeNow} />}
                {activeDropdown === "insights"  && <InsightsPanel  close={closeNow} />}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </nav>

      {/* ── Mobile overlay ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-background flex flex-col px-6 py-20"
          >
            <button
              className="absolute top-7 right-6 text-foreground"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              data-testid="button-menu-close"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="absolute top-6 left-6">
              <BrandMark />
            </div>
            <div className="flex flex-col gap-8 mt-12">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-2xl font-sans font-medium ${
                    location === link.href ? "text-primary" : "text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-8">
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-primary w-full text-base"
                >
                  Get Your B2B Growth Plan
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
