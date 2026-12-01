import Link from "next/link";
import { pantryContent } from "@/content/pantry-content";

export function PantryFinalCta() {
  const { finalCta } = pantryContent;

  return (
    <section aria-labelledby="pantry-final-title" className="band-oat">
      <div className="container-shell grid gap-10 py-20 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end lg:gap-16 lg:py-24">
        <div>
          <h2 id="pantry-final-title" className="display-lg max-w-[15ch]">
            {finalCta.title}
          </h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-8 text-text-muted">{finalCta.body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={finalCta.primaryCta.href} className="btn btn-primary">
            {finalCta.primaryCta.label}
          </Link>
          <Link href={finalCta.secondaryCta.href} className="btn btn-secondary">
            {finalCta.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
