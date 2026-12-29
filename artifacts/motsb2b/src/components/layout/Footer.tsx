import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram, Twitter } from "lucide-react";
import { useContactModal } from "@/hooks/useContactModal";

// ── Data ──────────────────────────────────────────────────────────────────────

const SERVICES_LINKS = [
  { href: "/services/b2b-lead-generation",            label: "B2B Lead Generation" },
  { href: "/services/b2b-appointment-setting",         label: "B2B Appointment Setting" },
  { href: "/services/account-based-marketing",         label: "Account-Based Marketing" },
  { href: "/services/sales-outsourcing",               label: "Sales Outsourcing" },
  { href: "/services/market-research-account-mapping", label: "Market Research" },
  { href: "/services/digital-visibility-authority",    label: "Digital Visibility" },
];

const COMPANY_LINKS = [
  { href: "/industries",          label: "Industries" },
  { href: "/resources/case-studies", label: "Case Studies" },
  { href: "/resources/model-comparison", label: "Model Comparison" },
  { href: "/resources/insights",   label: "Insights" },
  { href: "/about/our-team",       label: "Our Team" },
  { href: "/contact",              label: "Contact" },
];

const LEGAL_LINKS = [
  { href: "/terms",   label: "Terms of Use" },
  { href: "/privacy", label: "Privacy Policy" },
];

const SOCIAL = [
  { href: "https://in.linkedin.com/company/mot-marketings",                                                        label: "LinkedIn",  icon: Linkedin },
  { href: "https://www.instagram.com/we_are_motm?igsh=MXR1ZTl4eXptbmN5aQ==&igsi=MXR1ZTl4eXptbmN5aQ==",              label: "Instagram", icon: Instagram },
  { href: "https://www.facebook.com/motmtechnologies?mibextid=ZbWKwL",                                              label: "Facebook",  icon: Facebook },
  { href: "https://x.com/motsb2b",                                                                                  label: "X",         icon: Twitter },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function ColLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }}
        aria-hidden="true"
      />
      <h3 className="text-[10px] font-semibold tracking-[0.18em] uppercase text-white/40">
        {children}
      </h3>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const isExternal = href.startsWith("http");
  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors w-fit"
      >
        <span className="w-1 h-px bg-white/20 group-hover:w-3 group-hover:bg-[#e26c49] transition-all duration-200" aria-hidden="true" />
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className="group flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors w-fit">
      <span className="w-1 h-px bg-white/20 group-hover:w-3 group-hover:bg-[#e26c49] transition-all duration-200" aria-hidden="true" />
      {children}
    </Link>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────

export function Footer() {
  const { openContactModal } = useContactModal();
  return (
    <footer className="w-full relative overflow-hidden" style={{ background: "#0d0d0d" }}>

      {/* Subtle background gradient bloom */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 0% 100%, rgba(205,62,45,0.07) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 100% 0%, rgba(226,108,73,0.04) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      {/* Top accent band */}
      <div
        className="w-full h-[3px]"
        style={{ background: "linear-gradient(90deg, #cd3e2d 0%, #e26c49 50%, #cd3e2d 100%)" }}
        aria-hidden="true"
      />

      {/* pb-36 keeps the bottom bar clear of the floating buttons in Layout */}
      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-36">

        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] gap-10 lg:gap-8 mb-14">

          {/* ── Brand column ── */}
          <div className="flex flex-col gap-6">
            {/* Wordmark */}
            <Link href="/" aria-label="MOTSB2B — Home" className="w-fit">
              <span className="font-sans font-bold text-2xl tracking-tight leading-none select-none">
                <span style={{
                  backgroundImage: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>MOTS</span>
                <span className="text-white/45 font-light">B2B</span>
              </span>
            </Link>

            {/* Tagline */}
            <p className="text-sm text-white/55 leading-relaxed max-w-[260px]">
              B2B Lead Generation, Appointment Setting &amp; Sales Execution for Indian engineering and industrial businesses.
            </p>

            {/* Office address */}
            <div className="border-t border-white/8 pt-5">
              <div className="flex items-start gap-2.5 mb-4">
                <MapPin className="w-3.5 h-3.5 text-white/30 shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic text-xs text-white/40 leading-relaxed">
                  Beside Mahindra Showroom, First Floor<br />
                  Reality Warehousing Pvt Ltd<br />
                  Gat No.-1337/1, Pune-Nagar Road<br />
                  Wagholi, Pune – 412207
                </address>
              </div>

              {/* Google Maps embed */}
              <div className="rounded-lg overflow-hidden border border-white/8 mt-3">
                <iframe
                  title="MOTSB2B Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.6143857396!2d73.9854!3d18.5596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c3c!2sWagholi%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="100%"
                  height="140"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.85)" }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-2">
              {SOCIAL.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`MOTSB2B on ${s.label}`}
                    className="w-8 h-8 rounded-full border border-white/12 flex items-center justify-center text-white/40 hover:text-white hover:border-white/35 transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* ── Services ── */}
          <div>
            <ColLabel>Services</ColLabel>
            <nav aria-label="Services navigation">
              <ul className="flex flex-col gap-2.5">
                {SERVICES_LINKS.map((link) => (
                  <li key={link.href}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* ── Company ── */}
          <div>
            <ColLabel>Company</ColLabel>
            <nav aria-label="Company navigation">
              <ul className="flex flex-col gap-2.5">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* ── Get in Touch ── */}
          <div>
            <ColLabel>Get in Touch</ColLabel>
            <div className="flex flex-col gap-5">
              <div>
                <p className="text-[10px] text-white/30 uppercase tracking-wider mb-2">Email</p>
                <a
                  href="mailto:hello@motm.tech"
                  className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors group"
                >
                  <Mail className="w-3.5 h-3.5 text-white/30 group-hover:text-[#e26c49] transition-colors shrink-0" />
                  hello@motm.tech
                </a>
              </div>
              <div>
                <p className="text-[10px] text-white/30 uppercase tracking-wider mb-2">Phone</p>
                <a
                  href="tel:+918885831688"
                  className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors group"
                >
                  <Phone className="w-3.5 h-3.5 text-white/30 group-hover:text-[#e26c49] transition-colors shrink-0" />
                  +91 88858 31688
                </a>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => openContactModal()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-md border transition-colors"
                  style={{ color: "#e26c49", borderColor: "rgba(226,108,73,0.28)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(226,108,73,0.6)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(226,108,73,0.28)")}
                >
                  Start a conversation →
                </button>
              </div>

              {/* Parent entity */}
              <div className="pt-2 border-t border-white/8">
                <p className="text-[11px] text-white/28">
                  A brand under{" "}
                  <a
                    href="https://motm.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/45 hover:text-white/75 transition-colors underline-offset-2 hover:underline"
                  >
                    MOTM Technologies
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="border-t border-white/[0.07] pt-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-[11px] text-white/25">
          <p>© {new Date().getFullYear()} MOTSB2B · MOTM Technologies Pvt Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white/55 transition-colors">{l.label}</Link>
            ))}
            <p className="font-mono tracking-wide">Wagholi, Pune — India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
