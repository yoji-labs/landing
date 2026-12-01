import Link from "next/link";
import { ProductPreview } from "@/components/landing/ProductPreview";
import { PantryMark } from "@/components/pantry/PantryMark";
import { ScreenSlot } from "@/components/pantry/ScreenSlot";
import { pantryScreens } from "@/content/pantry-content";
import { siteContent } from "@/content/site-content";

export function PantryFeature() {
  const { pantryFeature } = siteContent.home;

  return (
    <section
      id="drop-your-pantry"
      aria-labelledby="pantry-feature-title"
      className="page-section band-ink overflow-hidden"
    >
      <div className="container-shell grid gap-14 py-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16 lg:py-28">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <PantryMark tone="dark" />
            <span className="text-sm text-ink-muted">{pantryFeature.label}</span>
          </div>
          <h2 id="pantry-feature-title" className="display-lg mt-8 max-w-[12ch]">
            {pantryFeature.title}
          </h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-8 text-ink-muted">{pantryFeature.body}</p>

          <dl className="mt-10 divide-y divide-[var(--ink-line)] border-y border-[var(--ink-line)]">
            {pantryFeature.points.map((point) => (
              <div key={point.title} className="grid gap-1 py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
                <dt className="font-semibold text-ink-text">{point.title}</dt>
                <dd className="text-[0.9375rem] leading-6 text-ink-muted">{point.body}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={pantryFeature.primaryCta.href} className="btn btn-primary">
              {pantryFeature.primaryCta.label}
            </Link>
            <Link href={pantryFeature.secondaryCta.href} className="btn btn-on-ink">
              {pantryFeature.secondaryCta.label}
            </Link>
          </div>
        </div>

        <ScreenSlot
          slot={pantryScreens.dashboard}
          className="min-w-0 xl:-mr-14"
          tone="dark"
          fallback={<ProductPreview tone="dark" />}
        />
      </div>
    </section>
  );
}
