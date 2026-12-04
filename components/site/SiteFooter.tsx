import Link from "next/link";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { pantryAppUrl, routes } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

const linkGroups = [
  {
    title: "Studio",
    links: [
      { label: "Work", href: routes.workAnchor },
      { label: "About", href: routes.aboutAnchor },
      { label: "Start a project", href: routes.startProject },
    ],
  },
  {
    title: "Pantry",
    links: [
      { label: "Overview", href: routes.pantry },
      { label: "Request a backtest", href: routes.backtestRequest },
      { label: "Open the app", href: pantryAppUrl },
    ],
  },
] as const;

const legalLinks = [
  { label: "Privacy", href: routes.privacy },
  { label: "Terms", href: routes.terms },
] as const;

const footerLink =
  "inline-flex min-h-11 items-center text-sm text-ink-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-ink";

const columnTitle = "mb-2 text-base font-semibold tracking-normal text-ink";

export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-rule">
      <div className="shell py-12 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,2.1fr)]">
          <div>
            <BrandLockup size="md" />
            <p className="mt-5 max-w-xs text-sm leading-7 text-ink-muted">
              Operations software for small businesses.
            </p>
          </div>

          <nav aria-label="Footer" className="grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h2 className={columnTitle}>{group.title}</h2>
                <div className="flex flex-col items-start">
                  {group.links.map((link) => (
                    <Link key={link.label} href={link.href} className={footerLink}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div>
              <h2 className={columnTitle}>Contact</h2>
              <a href={`mailto:${siteConfig.contactEmail}`} className={footerLink}>
                {siteConfig.contactEmail}
              </a>
            </div>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-rule pt-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 {siteConfig.name}</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6">
            {legalLinks.map((link) => (
              <Link key={link.label} href={link.href} className={footerLink}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
