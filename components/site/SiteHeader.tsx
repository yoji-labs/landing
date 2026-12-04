import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { pantryAppUrl, routes } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

interface SiteHeaderProps {
  /** The Pantry page carries its own name and in-page links; every other page uses the studio set. */
  variant?: "studio" | "pantry";
}

const navigation = {
  studio: {
    links: [
      { label: "Work", href: routes.workAnchor },
      { label: "About", href: routes.aboutAnchor },
      { label: "Contact", href: routes.contactAnchor },
    ],
    cta: { label: "Start a project", href: routes.startProject },
  },
  pantry: {
    links: [
      { label: "How it works", href: "#loop" },
      { label: "Where it fits", href: "#positioning" },
      { label: "Open the app", href: pantryAppUrl },
    ],
    cta: { label: "Request a backtest", href: "#backtest" },
  },
} as const;

export function SiteHeader({ variant = "studio" }: SiteHeaderProps) {
  const { links, cta } = navigation[variant];

  const brand = (
    <Link className="brand" href={routes.home}>
      <Image src={siteConfig.brand.symbol} alt="" width={26} height={26} priority />
      <span>{siteConfig.name}</span>
    </Link>
  );

  return (
    <header className="site-header">
      <div className="shell nav-bar">
        {variant === "pantry" ? (
          <div className="brand-group">
            {brand}
            <span className="brand-divider" aria-hidden="true">
              /
            </span>
            <span className="brand-product">Pantry</span>
          </div>
        ) : (
          brand
        )}
        <nav className="nav-links" aria-label="Primary">
          <div className="nav-link-group">
            {links.map((link) => (
              <Link key={link.label} className="nav-link" href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <Button asChild className="nav-cta max-sm:min-h-11 max-sm:px-4 max-sm:text-sm">
            <Link href={cta.href}>{cta.label}</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
