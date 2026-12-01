import Link from "next/link";
import { StepVisual } from "@/components/pantry/StepVisual";
import { PantryPilot } from "@/components/pantry/PantryPilot";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { pantryContent } from "@/content/pantry-content";
import { PRODUCT_NAME, siteContent } from "@/content/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: `How ${PRODUCT_NAME} works`,
  description:
    "From POS sales history to an approved supplier order: how Drop Your Pantry forecasts demand, sets pars, drafts purchase orders, and tracks food cost variance.",
  path: "/pantry/how-it-works",
});

const gettingStarted = [
  { title: "Sales history", body: "An item-level sales export from your POS. A year is ideal; a few months is enough to start." },
  { title: "Your suppliers", body: "Who you buy from, the pack sizes you buy, and which days they deliver." },
  { title: "Menu to ingredients", body: "Which ingredients go into each menu item. We map this with you on a call." },
  { title: "A starting count", body: "One count of what's on your shelves, so on-hand numbers start out true." },
];

export default function PantryHowItWorksPage() {
  const { steps } = pantryContent;

  return (
    <PageShell headerCta={pantryContent.hero.primaryCta}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: PRODUCT_NAME, path: siteContent.routeMap.pantry },
          { name: "How it works", path: siteContent.routeMap.pantryHowItWorks },
        ]}
      />
      <section className="container-shell pb-16 pt-14 lg:pb-20 lg:pt-20">
        <Link href={siteContent.routeMap.pantry} className="text-sm font-semibold text-accent hover:text-accent-strong">
          {PRODUCT_NAME}
        </Link>
        <h1 className="display-lg mt-5 max-w-[16ch]">From sales history to a sent order.</h1>
        <p className="lede mt-6">
          {PRODUCT_NAME} runs the same loop every week: forecast what you’ll sell, turn that into what you need,
          draft the order, then check what actually happened.
        </p>
      </section>

      <ol className="border-t border-border">
        {steps.items.map((step, index) => (
          <li key={step.id} className={index % 2 === 1 ? "band-oat" : ""}>
            <div className="container-shell grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-20">
              <div className="min-w-0">
                <p className="display-text text-6xl font-bold leading-none tracking-[-0.05em] text-accent" aria-hidden="true">
                  {index + 1}
                </p>
                <h2 className="display-md mt-5">
                  {step.title}
                  <span className="sr-only">: </span>
                  <span className="mt-2 block text-xl font-medium tracking-[-0.01em] text-text-muted">{step.summary}</span>
                </h2>
                <p className="mt-5 max-w-[34rem] leading-7 text-text-muted">{step.body}</p>
                <ul className="mt-6 max-w-[34rem] space-y-3">
                  {step.detail.map((line) => (
                    <li key={line} className="flex gap-3 leading-7 text-text">
                      <span aria-hidden="true" className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
              <StepVisual id={step.id} />
            </div>
          </li>
        ))}
      </ol>

      <section aria-labelledby="getting-started-title" className="container-shell border-t border-border py-20 lg:py-24">
        <h2 id="getting-started-title" className="display-md max-w-[18ch]">
          What we need from you to get started.
        </h2>
        <ul className="ruled-grid mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {gettingStarted.map((item) => (
            <li key={item.title} className="bg-paper/60 p-6">
              <h3 className="text-lg tracking-[-0.02em]">{item.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-6 text-text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <PantryPilot />
    </PageShell>
  );
}
