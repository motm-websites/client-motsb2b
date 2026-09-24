import { Link, useLocation } from "wouter";
import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useContactModal } from "@/hooks/useContactModal";

type DropdownKey = "services" | "industries" | "regions" | "resources" | "about" | null;

// ── Data ──────────────────────────────────────────────────────────────────────

const SERVICES = [
  { title: "B2B Lead Generation",                desc: "Qualified pipeline, not just leads",           href: "/services/b2b-lead-generation" },
  { title: "B2B Appointment Setting",            desc: "Sales-ready meetings, booked",                 href: "/services/b2b-appointment-setting" },
  { title: "Account-Based Marketing",            desc: "Named-account precision at scale",             href: "/services/account-based-marketing" },
  { title: "Sales Outsourcing",                  desc: "A full outbound engine, embedded",             href: "/services/sales-outsourcing" },
  { title: "Market Research & Account Mapping",  desc: "ICP and account mapping at depth",             href: "/services/market-research-account-mapping" },
  { title: "Digital Visibility & Authority",     desc: "Build presence where your buyers look",        href: "/services/digital-visibility-authority" },
];

const INDUSTRIES = [
  { title: "Manufacturing & Industrial Machinery",  href: "/industries/manufacturing-industrial-machinery" },
  { title: "Precision Manufacturing & Engineering", href: "/industries/precision-manufacturing-engineering" },
  { title: "Pumps, Valves & Compressors",           href: "/industries/pumps-valves-compressors" },
  { title: "Energy & Renewables",                   href: "/industries/energy-renewables" },
  { title: "Electronics & Electricals",             href: "/industries/electronics-electricals" },
  { title: "Industrial & Professional Services",    href: "/industries/industrial-professional-services" },
  { title: "B2B Technology & SaaS",                 href: "/industries/b2b-technology-saas" },
  { title: "Packaging Equipment",                   href: "/industries/packaging-equipment" },
  { title: "Engineering Products",                  href: "/industries/engineering-products" },
  { title: "Machinery & Capital Equipment",         href: "/industries/machinery-capital-equipment" },
  { title: "Logistics, 3PL, Freight & Warehousing", href: "/industries/logistics-3pl-freight-warehousing" },
  { title: "IT Services, Software Development & MSP", href: "/industries/it-services-software-development-msp" },
  { title: "Cybersecurity, Cloud & AI",             href: "/industries/cybersecurity-cloud-ai" },
  { title: "HR, Recruitment & Staffing",            href: "/industries/hr-recruitment-staffing" },
  { title: "Healthtech & Medtech",                  href: "/industries/healthtech-medtech" },
  { title: "Fintech & B2B Finance",                 href: "/industries/fintech-b2b-finance" },
  { title: "Telecom & Managed Services",            href: "/industries/telecom-managed-services" },
];

const REGIONS = [
  { title: "North India", desc: "Delhi NCR, Punjab & Haryana",               href: "/regions/north-india" },
  { title: "South India", desc: "Bengaluru, Chennai, Hyderabad & Coimbatore", href: "/regions/south-india" },
  { title: "East India",  desc: "Kolkata, Bhubaneswar & the Eastern Belt",    href: "/regions/east-india" },
  { title: "West India",  desc: "Mumbai, Pune & Gujarat",                     href: "/regions/west-india" },
];

const RESOURCES_ITEMS = [
  { title: "Case Studies",      desc: "Real outcomes from real engagements",            href: "/resources/case-studies" },
  { title: "Model Comparison",  desc: "MOTSB2B vs. agency vs. in-house sales hire",    href: "/resources/model-comparison" },
  { title: "Insights",          desc: "B2B growth thinking for industrial businesses",  href: "/resources/insights" },
];

const ABOUT_ITEMS = [
  { title: "Our Team",  desc: "100+ specialists in B2B pipeline",       href: "/about/our-team" },
  { title: "Contact",   desc: "Talk to our team about your pipeline",   href: "/contact" },
];

// ── Sub-panels ─────────────────────────────────────────────────────────────────

function ServicesPanel({ close }: { close: () => void }) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-0.5 mb-3">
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
          All services <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}

function IndustriesPanel({ close }: { close: () => void }) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-0.5 mb-3">
        {INDUSTRIES.map((ind) => (
          <Link
            key={ind.href}
            href={ind.href}
            onClick={close}
            className="flex items-start gap-3 p-3.5 rounded-xl hover:bg-[rgba(205,62,45,0.055)] transition-colors group"
          >
            <span
              className="mt-[5px] w-2 h-2 rounded-full shrink-0"
              style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }}
            />
            <div className="text-[13px] font-semibold text-[#1a1a1a] group-hover:text-[#cd3e2d] transition-colors leading-snug">
              {ind.title}
            </div>
          </Link>
        ))}
      </div>
      <div className="border-t border-black/[0.06] pt-3 flex items-center justify-between">
        <span className="text-[11px] text-[#6b6b6b]">B2B pipeline for Indian industrial sectors</span>
        <Link
          href="/industries"
          onClick={close}
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#cd3e2d] hover:underline"
        >
          All industries <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}

function RegionsPanel({ close }: { close: () => void }) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-0.5 mb-3">
        {REGIONS.map((r) => (
          <Link
            key={r.href}
            href={r.href}
            onClick={close}
            className="flex items-start gap-3 p-3.5 rounded-xl hover:bg-[rgba(205,62,45,0.055)] transition-colors group"
          >
            <span
              className="mt-[5px] w-2 h-2 rounded-full shrink-0"
              style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }}
            />
            <div>
              <div className="text-[13px] font-semibold text-[#1a1a1a] group-hover:text-[#cd3e2d] transition-colors leading-snug">
                {r.title}
              </div>
              <div className="text-[12px] text-[#6b6b6b] mt-0.5 leading-snug">{r.desc}</div>
            </div>
          </Link>
        ))}
      </div>
      <div className="border-t border-black/[0.06] pt-3">
        <span className="text-[11px] text-[#6b6b6b]">B2B pipeline built around each region's buyer base</span>
      </div>
    </div>
  );
}

function ResourcesPanel({ close }: { close: () => void }) {
  return (
    <div className="flex flex-col gap-0.5">
      {RESOURCES_ITEMS.map((r) => (
        <Link
          key={r.href}
          href={r.href}
          onClick={close}
          className="flex items-center justify-between p-3.5 rounded-xl hover:bg-[rgba(205,62,45,0.055)] transition-colors group"
        >
          <div className="flex items-start gap-3 min-w-0">
            <span
              className="mt-[5px] w-2 h-2 rounded-full shrink-0"
              style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }}
            />
            <div>
              <div className="text-[13px] font-semibold text-[#1a1a1a] group-hover:text-[#cd3e2d] transition-colors">{r.title}</div>
              <div className="text-[12px] text-[#6b6b6b] mt-0.5 leading-snug">{r.desc}</div>
            </div>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-[#c0c0c0] shrink-0 ml-4 group-hover:text-[#cd3e2d] group-hover:translate-x-0.5 transition-all" />
        </Link>
      ))}
    </div>
  );
}

function AboutPanel({ close }: { close: () => void }) {
  return (
    <div className="flex flex-col gap-0.5">
      {ABOUT_ITEMS.map((a) => (
        <Link
          key={a.href}
          href={a.href}
          onClick={close}
          className="flex items-center justify-between p-3.5 rounded-xl hover:bg-[rgba(205,62,45,0.055)] transition-colors group"
        >
          <div className="flex items-start gap-3 min-w-0">
            <span
              className="mt-[5px] w-2 h-2 rounded-full shrink-0"
              style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }}
            />
            <div>
              <div className="text-[13px] font-semibold text-[#1a1a1a] group-hover:text-[#cd3e2d] transition-colors">{a.title}</div>
              <div className="text-[12px] text-[#6b6b6b] mt-0.5 leading-snug">{a.desc}</div>
            </div>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-[#c0c0c0] shrink-0 ml-4 group-hover:text-[#cd3e2d] group-hover:translate-x-0.5 transition-all" />
        </Link>
      ))}
    </div>
  );
}

// ── Dropdown wrapper ───────────────────────────────────────────────────────────

const panelVariants = {
  hidden:  { opacity: 0, y: -10, scale: 0.985 },
  visible: { opacity: 1, y: 0,   scale: 1,
    transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
  exit:    { opacity: 0, y: -8,  scale: 0.985,
    transition: { duration: 0.14, ease: "easeIn" as const } },
};

// ── Main Navbar ────────────────────────────────────────────────────────────────

const MOBILE_SUBMENUS: Record<Exclude<DropdownKey, null>, { title: string; href: string }[]> = {
  services: SERVICES.map((s) => ({ title: s.title, href: s.href })),
  industries: INDUSTRIES.map((i) => ({ title: i.title, href: i.href })),
  regions: REGIONS.map((r) => ({ title: r.title, href: r.href })),
  resources: RESOURCES_ITEMS.map((r) => ({ title: r.title, href: r.href })),
  about: ABOUT_ITEMS.map((a) => ({ title: a.title, href: a.href })),
};

export function Navbar() {
  const { openContactModal } = useContactModal();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownKey>(null);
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

  // Active state helper — "/" must be exact match
  const isActive = (href: string) =>
    href === "/" ? location === "/" : location.startsWith(href);

  const NAV_LINKS = [
    { href: "/",            label: "Home",       dropdown: null },
    { href: "/services",    label: "Services",   dropdown: "services" as DropdownKey },
    { href: "/industries",  label: "Industries", dropdown: "industries" as DropdownKey },
    { href: "/regions",     label: "Regions",    dropdown: "regions" as DropdownKey },
    { href: "/resources",   label: "Resources",  dropdown: "resources" as DropdownKey },
    { href: "/about",       label: "About",      dropdown: "about" as DropdownKey },
  ];

  return (
    <>
      <nav className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8 pointer-events-none">
        {/* This container is relative — dropdown panels are anchored here */}
        <div className="max-w-[1280px] mx-auto relative">

          {/* ── Pill ── */}
          <div
            className="pointer-events-auto flex items-center justify-between px-4 md:px-5 h-[58px]
              bg-white/88 backdrop-blur-[14px] rounded-full
              border border-black/[0.07] shadow-[0_4px_24px_rgba(0,0,0,0.10)]"
          >
            {/* Logo */}
            <div className="flex items-center gap-3 shrink-0 min-w-0">
              <Link href="/" aria-label="MOTSB2B — Home" className="shrink-0" onClick={closeNow}>
                <BrandMark />
              </Link>
              <span className="hidden xl:flex items-center pl-3 border-l border-black/10 text-[11px] text-[#8a8a8a] whitespace-nowrap">
                A brand under{" "}
                <a
                  href="https://motm.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 font-semibold text-[#5a5a5a] hover:text-[#cd3e2d] transition-colors"
                >
                  MOTM Technologies
                </a>
              </span>
            </div>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-0.5">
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
                    className={`flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors select-none
                      ${isActive(link.href) || activeDropdown === link.dropdown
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
                    className={`px-2.5 xl:px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors
                      ${isActive(link.href)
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
              <button
                type="button"
                onClick={() => { closeNow(); openContactModal(); }}
                className="hidden lg:inline-flex btn-primary !px-4 !py-2 !text-sm whitespace-nowrap"
              >
                Get a B2B Pipeline
              </button>
              <button
                className="lg:hidden text-[#1a1a1a] p-1.5"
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
                {activeDropdown === "services"    && <ServicesPanel   close={closeNow} />}
                {activeDropdown === "industries"  && <IndustriesPanel close={closeNow} />}
                {activeDropdown === "regions"     && <RegionsPanel    close={closeNow} />}
                {activeDropdown === "resources"   && <ResourcesPanel  close={closeNow} />}
                {activeDropdown === "about"       && <AboutPanel      close={closeNow} />}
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
              onClick={() => { setMobileMenuOpen(false); setMobileExpanded(null); }}
              aria-label="Close menu"
              data-testid="button-menu-close"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="absolute top-6 left-6">
              <BrandMark />
            </div>
            <div className="flex flex-col gap-2 mt-12 overflow-y-auto">
              {NAV_LINKS.map((link) =>
                link.dropdown ? (
                  <div key={link.href} className="flex flex-col">
                    <button
                      onClick={() =>
                        setMobileExpanded((cur) => (cur === link.dropdown ? null : link.dropdown))
                      }
                      className={`flex items-center justify-between py-2 text-2xl font-sans font-medium select-none ${
                        isActive(link.href) ? "text-primary" : "text-foreground"
                      }`}
                      aria-expanded={mobileExpanded === link.dropdown}
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${
                          mobileExpanded === link.dropdown ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {mobileExpanded === link.dropdown && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-1 py-2 pl-4 border-l border-border">
                            {MOBILE_SUBMENUS[link.dropdown].map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => { setMobileMenuOpen(false); setMobileExpanded(null); }}
                                className="py-2 text-base text-muted-foreground hover:text-primary transition-colors"
                              >
                                {item.title}
                              </Link>
                            ))}
                            {link.dropdown !== "resources" && link.dropdown !== "regions" && (
                              <Link
                                href={link.href}
                                onClick={() => { setMobileMenuOpen(false); setMobileExpanded(null); }}
                                className="py-2 text-base font-semibold text-primary"
                              >
                                All {link.label} →
                              </Link>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => { setMobileMenuOpen(false); setMobileExpanded(null); }}
                    className={`py-2 text-2xl font-sans font-medium ${
                      isActive(link.href) ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => { setMobileMenuOpen(false); setMobileExpanded(null); openContactModal(); }}
                  className="btn-primary w-full text-base"
                >
                  Get a B2B Pipeline
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
