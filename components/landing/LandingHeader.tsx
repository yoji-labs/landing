"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { MobileNav } from "@/components/landing/MobileNav";
import { siteContent } from "@/content/site-content";
import type { LinkDefinition } from "@/types/site";

function isActive(pathname: string, href: string) {
  const path = href.split("#")[0] || "/";
  if (href.includes("#")) {
    return false;
  }
  return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
}

export function LandingHeader({ cta }: { cta?: LinkDefinition }) {
  const { header, primaryCta: defaultCta } = siteContent.navigation;
  const primaryCta = cta ?? defaultCta;
  const pathname = usePathname() ?? "/";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 16);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-[background-color,border-color] duration-[var(--motion-standard)] ease-[var(--ease-standard)] ${
        isScrolled ? "border-border/70 bg-background/95" : "border-transparent bg-background/80"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>
      <div className="container-shell flex items-center justify-between gap-6 py-3.5">
        <Link
          href="/"
          aria-label="YojiLabs home"
          className="inline-flex min-h-10 items-center rounded-[var(--radius-control)] py-1 hover:opacity-90"
        >
          <BrandLockup size="md" priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {header.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-10 items-center text-[0.9375rem] font-medium transition hover:text-accent ${
                  active ? "text-accent" : "text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link href={primaryCta.href} className="btn btn-primary min-h-11 px-4.5 py-2.5 text-sm">
            {primaryCta.label}
          </Link>
        </div>

        <div className="lg:hidden">
          <MobileNav items={header} primaryCta={primaryCta} />
        </div>
      </div>
    </header>
  );
}
