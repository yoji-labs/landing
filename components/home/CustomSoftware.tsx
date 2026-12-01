import Link from "next/link";
import { siteContent } from "@/content/site-content";

export function CustomSoftware() {
  const { customSoftware } = siteContent.home;

  return (
    <section
      id="custom-software"
      aria-labelledby="custom-software-title"
      className="page-section container-shell py-20 lg:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="min-w-0">
          <p className="label">{customSoftware.label}</p>
          <h2 id="custom-software-title" className="display-md mt-4 max-w-[16ch]">
            {customSoftware.title}
          </h2>
          <p className="mt-5 max-w-[30rem] leading-7 text-text-muted">{customSoftware.intro}</p>
          <Link href={customSoftware.cta.href} className="text-link mt-6 inline-flex min-h-10 items-center">
            {customSoftware.cta.label}
          </Link>
        </div>

        <ul className="ruled-grid min-w-0 sm:grid-cols-2">
          {customSoftware.cards.map((card) => (
            <li key={card.id} data-testid="service-card" className="bg-paper/60 p-6">
              <h3 className="text-xl tracking-[-0.025em]">{card.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-6 text-text-muted">{card.description}</p>
              <p className="mt-4 text-sm text-text-muted/90">{card.supportingTopics.join(", ")}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
