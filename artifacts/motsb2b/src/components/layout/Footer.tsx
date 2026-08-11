import { Link } from "wouter";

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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <Link href="/" className="flex items-baseline gap-[2px]">
            <span className="font-sans font-semibold text-primary text-2xl tracking-tight">MOTS</span>
            <span className="font-sans font-normal text-muted-foreground text-2xl tracking-tight">B2B</span>
          </Link>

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

          <a
            href="mailto:hello@motsb2b.com"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            hello@motsb2b.com
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-muted-foreground pt-8 border-t border-border/50">
          <p>© {new Date().getFullYear()} MOTSB2B. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Mumbai</span>
            <span>·</span>
            <span>Pune</span>
            <span>·</span>
            <span>Delhi NCR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
