import { useState } from "react";
import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

const NAV_LINKS = [
  { href: "/about",      label: "About" },
  { href: "/services",   label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work",       label: "Work" },
  { href: "/insights",   label: "Insights" },
  { href: "/contact",    label: "Contact" },
];

function ColLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-6">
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

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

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

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-10">

        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.2fr] gap-10 lg:gap-8 mb-14">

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
              B2B Growth &amp; Sales Execution for Indian engineering, manufacturing, and industrial businesses.
            </p>

            {/* Office address */}
            <div className="border-t border-white/8 pt-5 flex flex-col gap-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-white/30 shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic text-xs text-white/40 leading-relaxed">
                  Beside Mahindra Showroom, First Floor<br />
                  Reality Warehousing Pvt Ltd<br />
                  Gat No.-1337/1, Pune-Nagar Road<br />
                  Wagholi, Pune – 412207
                </address>
              </div>
            </div>

            {/* Parent entity + social */}
            <div className="flex items-center justify-between">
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
              <a
                href="https://www.linkedin.com/company/motm-technologies"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MOTSB2B on LinkedIn"
                className="w-8 h-8 rounded-full border border-white/12 flex items-center justify-center text-white/40 hover:text-white hover:border-white/35 transition-colors shrink-0"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div>
            <ColLabel>Quick Links</ColLabel>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors w-fit"
                    >
                      <span
                        className="w-1 h-px bg-white/20 group-hover:w-3 group-hover:bg-[#e26c49] transition-all duration-200"
                        aria-hidden="true"
                      />
                      {link.label}
                    </Link>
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
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-md border transition-colors"
                  style={{ color: "#e26c49", borderColor: "rgba(226,108,73,0.28)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(226,108,73,0.6)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(226,108,73,0.28)")}
                >
                  Start a conversation →
                </Link>
              </div>
            </div>
          </div>

          {/* ── Subscribe ── */}
          <div>
            <ColLabel>Stay Updated</ColLabel>
            <p className="text-sm text-white/50 leading-relaxed mb-5">
              B2B growth and sales insights for industrial businesses — delivered monthly.
            </p>
            {subscribed ? (
              <div
                className="flex items-center gap-2 text-sm font-medium px-4 py-3 rounded-md"
                style={{ color: "#e26c49", background: "rgba(226,108,73,0.08)", border: "1px solid rgba(226,108,73,0.2)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#e26c49] shrink-0" />
                You're subscribed. Thank you.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@company.com"
                  className="w-full px-4 py-2.5 rounded-md text-sm text-white placeholder:text-white/25 focus:outline-none transition-[border-color]"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.10)",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.28)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)")}
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 rounded-md text-sm font-semibold text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
                  style={{ background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="border-t border-white/[0.07] pt-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-[11px] text-white/25">
          <p>© {new Date().getFullYear()} MOTSB2B · MOTM Technologies Pvt Ltd. All rights reserved.</p>
          <p className="font-mono tracking-wide">Wagholi, Pune — India</p>
        </div>
      </div>
    </footer>
  );
}
