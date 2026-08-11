import { Link } from "wouter";
import { BrandMark } from "@/components/BrandMark";

export function Footer() {
  const links = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/industries", label: "Industries" },
    { href: "/work", label: "Work" },
    { href: "/insights", label: "Insights" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <footer className="w-full bg-background border-t border-border pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Top row */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          <div className="flex flex-col gap-4">
            {/* Fixed-height brand-mark slot — same h-10 contract as Navbar */}
            <Link href="/" aria-label="MOTSB2B — Home">
              <BrandMark size="lg" />
            </Link>
            <p className="text-xs text-muted-foreground max-w-[260px] leading-relaxed">
              B2B Growth &amp; Sales Execution for Indian engineering, manufacturing, and industrial businesses.
            </p>
            <p className="text-xs text-muted-foreground">
              A specialist brand under{" "}
              <a
                href="https://motm.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-primary transition-colors"
              >
                MOTM Technologies
              </a>
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="flex flex-col gap-3 text-sm">
            <div>
              <p className="text-eyebrow mb-2">OFFICE</p>
              <address className="not-italic text-muted-foreground text-xs leading-relaxed max-w-[240px]">
                Beside Mahindra Showroom, First Floor<br />
                Reality Warehousing Pvt Ltd<br />
                Gat No.-1337/1, Pune-Nagar Road<br />
                Wagholi, Pune – 412207
              </address>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-muted-foreground pt-8 border-t border-border/50">
          <p>© {new Date().getFullYear()} MOTSB2B · MOTM Technologies. All rights reserved.</p>
          <p className="font-mono">Wagholi, Pune — India</p>
        </div>
      </div>
    </footer>
  );
}
