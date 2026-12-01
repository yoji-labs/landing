import Link from "next/link";
import { ProductPreview } from "@/components/landing/ProductPreview";
import { PantryMark } from "@/components/pantry/PantryMark";
import { ScreenSlot } from "@/components/pantry/ScreenSlot";
import { PageShell } from "@/components/site/PageShell";
import { TodoMark } from "@/components/site/TodoMark";
import { pantryScreens } from "@/content/pantry-content";
import { PRODUCT_NAME, siteContent } from "@/content/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Work",
  description:
    "What YojiLabs has built: Drop Your Pantry, our restaurant forecasting and ordering product, and the kinds of custom software we take on.",
  path: "/work",
});

const pantryBuilt = [
  "POS sales import from CSV, with item matching and a review queue for anything ambiguous",
  "Item-level demand forecasting, with accuracy tracked week over week",
  "An ordering engine that turns forecasts into pars and supplier purchase orders",
  "Food cost and usage variance reporting across locations",
];

export default function WorkPage() {
  const { customSoftware, howWeWork } = siteContent.home;

  return (
    <PageShell>
      <section className="container-shell pb-14 pt-14 lg:pb-20 lg:pt-20">
        <h1 className="display-xl max-w-[12ch]">What we’ve built.</h1>
        <p className="lede mt-8">
          We’d rather show you working software than a capabilities deck. Here’s the product we build and run
          ourselves, and the kinds of projects we take on for clients.
        </p>
      </section>

      <section aria-labelledby="work-pantry-title" className="band-ink overflow-hidden">
        <div className="container-shell grid gap-14 py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16 lg:py-24">
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-3">
              <PantryMark tone="dark" />
              <span className="text-sm text-ink-muted">Our product</span>
            </p>
            <h2 id="work-pantry-title" className="display-md mt-6 max-w-[16ch]">
              Forecasting and ordering software for independent restaurants.
            </h2>
            <p className="mt-5 max-w-[34rem] leading-7 text-ink-muted">
              {PRODUCT_NAME} is ours end to end: the data pipeline, the forecasting models, the ordering engine, and
              the web app restaurant teams work in.
            </p>
            <ul className="mt-8 space-y-3">
              {pantryBuilt.map((line) => (
                <li key={line} className="flex gap-3 leading-7 text-ink-text">
                  <span aria-hidden="true" className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-warm" />
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href={siteContent.routeMap.pantry} className="btn btn-primary">
                Explore {PRODUCT_NAME}
              </Link>
              <Link href={siteContent.routeMap.pantryHowItWorks} className="btn btn-on-ink">
                How it works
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

      <section aria-labelledby="work-custom-title" className="container-shell py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="min-w-0">
            <p className="label">{customSoftware.label}</p>
            <h2 id="work-custom-title" className="display-md mt-4 max-w-[16ch]">
              What we build for clients.
            </h2>
            <p className="mt-5 max-w-[30rem] leading-7 text-text-muted">{customSoftware.intro}</p>
            <p className="mt-6">
              <TodoMark>Add client case studies once clients approve publication</TodoMark>
            </p>
          </div>
          <ul className="ruled-grid min-w-0 sm:grid-cols-2">
            {customSoftware.cards.map((card) => (
              <li key={card.id} className="bg-paper/60 p-6">
                <h3 className="text-xl tracking-[-0.025em]">{card.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-6 text-text-muted">{card.description}</p>
                <p className="mt-4 text-sm text-text-muted/90">{card.supportingTopics.join(", ")}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="work-next-title" className="band-oat">
        <div className="container-shell grid gap-10 py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-16 lg:py-24">
          <div>
            <h2 id="work-next-title" className="display-md max-w-[18ch]">
              Have something that doesn’t fit off-the-shelf software?
            </h2>
            <p className="mt-5 max-w-[34rem] leading-7 text-text-muted">{howWeWork.description}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={siteContent.routeMap.contact} className="btn btn-primary">
              Start a project
            </Link>
            <Link href={siteContent.routeMap.howWeWorkAnchor} className="btn btn-secondary">
              How we work
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
