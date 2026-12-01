import Link from "next/link";
import { PantryMark } from "@/components/pantry/PantryMark";
import { PantryTicket } from "@/components/pantry/PantryTicket";
import { pantryContent } from "@/content/pantry-content";

export function PantryHero() {
  const { hero } = pantryContent;

  return (
    <section className="band-ink overflow-hidden">
      <div className="container-shell grid gap-14 pb-20 pt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-20 lg:pb-28 lg:pt-20">
        <div className="hero-reveal min-w-0 [--hero-delay:40ms]">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <PantryMark tone="dark" />
            <span className="text-sm text-ink-muted">by YojiLabs</span>
          </p>
          <h1 className="display-xl mt-8 max-w-[10ch] text-[clamp(3rem,1.6rem+5.6vw,6.5rem)]">
            {hero.title}
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-8 text-ink-muted sm:text-xl">{hero.body}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={hero.primaryCta.href} className="btn btn-primary">
              {hero.primaryCta.label}
            </Link>
            <Link href={hero.secondaryCta.href} className="btn btn-on-ink">
              {hero.secondaryCta.label}
            </Link>
          </div>
          <p className="mt-6 text-sm text-ink-muted">{hero.audience}</p>
        </div>

        <div className="hero-reveal mx-auto w-full max-w-[25rem] [--hero-delay:220ms] lg:mr-0">
          <PantryTicket className="lg:rotate-[1.5deg]" />
        </div>
      </div>
    </section>
  );
}
