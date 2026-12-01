import Link from "next/link";
import { PantryMark } from "@/components/pantry/PantryMark";
import { siteContent } from "@/content/site-content";

export function HomeHero() {
  const { hero } = siteContent.home;

  return (
    <section id="home" className="page-section container-shell pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-24">
      <h1 className="display-xl hero-reveal max-w-[13ch] [--hero-delay:40ms]">{hero.title}</h1>

      <div className="hero-reveal mt-10 grid gap-10 [--hero-delay:160ms] lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-16">
        <div className="space-y-8">
          <p className="lede">{hero.body}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={hero.primaryCta.href} className="btn btn-primary">
              {hero.primaryCta.label}
            </Link>
            <Link href={hero.secondaryCta.href} className="btn btn-secondary">
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <Link
          href={siteContent.routeMap.pantry}
          className="group block rounded-[1.125rem] border border-border bg-paper p-5 transition hover:border-accent"
        >
          <span className="flex items-center justify-between gap-3">
            <PantryMark />
            <span className="rounded-md bg-herb-soft px-2 py-0.5 text-xs font-semibold text-herb">
              In pilot
            </span>
          </span>
          <span className="mt-4 block text-[0.9375rem] leading-6 text-text-muted">
            Demand forecasts, par levels, and supplier orders for independent restaurants.
          </span>
          <span className="mt-4 block text-sm font-semibold text-accent group-hover:text-accent-strong">
            Explore the product
          </span>
        </Link>
      </div>
    </section>
  );
}
