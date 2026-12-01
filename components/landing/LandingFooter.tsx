import Link from "next/link";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { siteContent } from "@/content/site-content";
import type { LinkDefinition } from "@/types/site";

function FooterLink({ link }: { link: LinkDefinition }) {
  const className =
    "inline-flex min-h-10 items-center text-sm text-ink-muted transition hover:text-accent-warm";

  if (link.external) {
    return (
      <a href={link.href} className={className} rel="noopener">
        {link.label}
      </a>
    );
  }

  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}

export function LandingFooter() {
  const { footer } = siteContent;

  return (
    <footer className="band-ink">
      <div className="container-shell py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_minmax(0,0.8fr)_minmax(0,0.8fr)]">
          <div className="space-y-5">
            <BrandLockup size="md" tone="dark" />
            <p className="max-w-xs text-sm leading-7 text-ink-muted">{footer.brandSummary}</p>
          </div>

          {footer.linkGroups.map((group) => (
            <div key={group.title} className="space-y-3">
              <h2 className="text-sm font-semibold tracking-normal">{group.title}</h2>
              <div className="flex flex-col">
                {group.links.map((link) => (
                  <FooterLink key={`${group.title}-${link.label}`} link={link} />
                ))}
              </div>
            </div>
          ))}

          <div className="space-y-3">
            <h2 className="text-sm font-semibold tracking-normal">{footer.contactLabel}</h2>
            <a
              href={`mailto:${footer.email}`}
              className="inline-flex min-h-10 items-center text-sm text-ink-muted transition hover:text-accent-warm"
            >
              {footer.email}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--ink-line)] pt-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} YojiLabs. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            {footer.legalLinks.map((link) => (
              <FooterLink key={link.label} link={link} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
