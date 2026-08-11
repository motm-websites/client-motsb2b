import { useState } from "react";
import { Link } from "wouter";
import { BrandMark } from "@/components/BrandMark";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Work" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

function LinkedInIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="w-full bg-[#0f0f0f] text-white">
      {/* Gradient accent band */}
      <div
        className="h-[3px] w-full"
        style={{ background: "linear-gradient(90deg, #d90a2c 0%, #f0642e 50%, #d90a2c 100%)" }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-14">

          {/* Brand column */}
          <div className="flex flex-col gap-5">
            <Link href="/" aria-label="MOTSB2B — Home">
              {/* Custom white-on-dark brand mark */}
              <div className="h-10 flex items-center gap-2 shrink-0">
                <span className="font-sans font-bold text-xl tracking-tight leading-none select-none">
                  <span style={{ background: "linear-gradient(135deg,#f0642e,#d90a2c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>MOTS</span>
                  <span className="text-white/50 font-light">B2B</span>
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed max-w-[240px]">
              B2B Growth &amp; Sales Execution for Indian engineering, manufacturing, and industrial businesses.
            </p>
            <p className="text-xs text-white/35">
              A specialist brand under{" "}
              <a
                href="https://motm.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/55 hover:text-white transition-colors"
              >
                MOTM Technologies
              </a>
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-1">
              <a
                href="https://www.linkedin.com/company/motm-technologies"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MOTSB2B on LinkedIn"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/45 hover:text-white hover:border-white/40 transition-colors"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[10px] font-semibold tracking-[0.16em] uppercase text-white/35 mb-6">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/55 hover:text-white transition-colors w-fit block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Work Enquiries */}
          <div>
            <h3 className="text-[10px] font-semibold tracking-[0.16em] uppercase text-white/35 mb-6">
              Work Enquiries
            </h3>
            <div className="flex flex-col gap-5">
              <div>
                <p className="text-[10px] text-white/35 uppercase tracking-wider mb-1.5">Email</p>
                <a
                  href="mailto:hello@motm.tech"
                  className="text-sm text-white/65 hover:text-white transition-colors"
                >
                  hello@motm.tech
                </a>
              </div>
              <div>
                <p className="text-[10px] text-white/35 uppercase tracking-wider mb-1.5">Phone</p>
                <a
                  href="tel:+918885831688"
                  className="text-sm text-white/65 hover:text-white transition-colors"
                >
                  +91 88858 31688
                </a>
              </div>
              <div>
                <p className="text-[10px] text-white/35 uppercase tracking-wider mb-1.5">Office</p>
                <address className="not-italic text-xs text-white/45 leading-relaxed">
                  Beside Mahindra Showroom, First Floor<br />
                  Reality Warehousing Pvt Ltd<br />
                  Gat No.-1337/1, Pune-Nagar Road<br />
                  Wagholi, Pune – 412207
                </address>
              </div>
              <div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-medium mt-1 transition-colors"
                  style={{ color: "#f0642e" }}
                >
                  Get in touch →
                </Link>
              </div>
            </div>
          </div>

          {/* Subscribe */}
          <div>
            <h3 className="text-[10px] font-semibold tracking-[0.16em] uppercase text-white/35 mb-6">
              Stay Updated
            </h3>
            <p className="text-sm text-white/50 leading-relaxed mb-5">
              B2B growth insights for industrial businesses, delivered monthly.
            </p>
            {subscribed ? (
              <p className="text-sm font-medium" style={{ color: "#f0642e" }}>
                You're subscribed. Thank you.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@company.com"
                  className="w-full px-4 py-2.5 rounded-md text-sm text-white placeholder:text-white/28 focus:outline-none transition-colors"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.32)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 rounded-md text-sm font-semibold text-white transition-filter hover:brightness-110"
                  style={{ background: "linear-gradient(135deg, #d90a2c 0%, #f0642e 100%)" }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-white/28">
          <p>© {new Date().getFullYear()} MOTSB2B · MOTM Technologies Pvt Ltd. All rights reserved.</p>
          <p className="font-mono">Wagholi, Pune — India</p>
        </div>
      </div>
    </footer>
  );
}
