import { Link, useLocation } from "wouter";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export function Navbar() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/industries", label: "Industries" },
    { href: "/work", label: "Work" },
    { href: "/insights", label: "Insights" },
  ];

  return (
    <>
      {/* Floating pill nav */}
      <nav className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8 pointer-events-none">
        <div
          className="max-w-5xl mx-auto flex items-center justify-between px-4 md:px-5 h-[58px] pointer-events-auto
            bg-white/88 backdrop-blur-[14px] rounded-full
            border border-black/[0.07] shadow-[0_4px_24px_rgba(0,0,0,0.10)]"
        >
          {/* Logo */}
          <Link href="/" aria-label="MOTSB2B — Home" className="shrink-0">
            <BrandMark />
          </Link>

          {/* Desktop nav links — centered */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  location === link.href
                    ? "text-[#cd3e2d] bg-[rgba(205,62,45,0.07)]"
                    : "text-[#1a1a1a] hover:text-[#cd3e2d] hover:bg-[rgba(205,62,45,0.05)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/contact"
              className="hidden md:inline-flex btn-primary !px-4 !py-2 !text-sm whitespace-nowrap"
            >
              Get Your B2B Growth Plan
            </Link>
            <button
              className="md:hidden text-[#1a1a1a] p-1.5"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              data-testid="button-menu-open"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile fullscreen overlay */}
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
              {links.map((link) => (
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
