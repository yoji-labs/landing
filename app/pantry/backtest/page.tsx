import { Suspense } from "react";
import Link from "next/link";
import { ProjectIntakeForm } from "@/components/forms/ProjectIntakeForm";
import { PantryMark } from "@/components/pantry/PantryMark";
import { PageShell } from "@/components/site/PageShell";
import { TodoMark } from "@/components/site/TodoMark";
import { pantryContent } from "@/content/pantry-content";
import { PRODUCT_NAME, siteContent } from "@/content/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: `Free forecast backtest — ${PRODUCT_NAME}`,
  description:
    "Send an item-level sales export and see, item by item, where Drop Your Pantry's forecast would have ordered differently. No cost, no contract.",
  path: "/pantry/backtest",
});

export default function PantryBacktestPage() {
  const { pilot } = pantryContent;

  return (
    <PageShell headerCta={{ label: "How it works", href: siteContent.routeMap.pantryHowItWorks }}>
      <section className="container-shell py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0">
            <Link href={siteContent.routeMap.pantry} className="inline-flex hover:opacity-85">
              <PantryMark />
            </Link>
            <h1 className="display-lg mt-6 max-w-[13ch]">{pilot.title}</h1>
            <p className="lede mt-6">{pilot.body}</p>

            <ol className="mt-10 divide-y divide-border border-y border-border">
              {pilot.steps.map((step, index) => (
                <li key={step.title} className="flex gap-5 py-5">
                  <span aria-hidden="true" className="display-text text-3xl font-bold leading-none text-accent">
                    {index + 1}
                  </span>
                  <div className="min-w-0 space-y-1.5">
                    <h2 className="text-lg tracking-[-0.02em]">{step.title}</h2>
                    <p className="text-[0.9375rem] leading-6 text-text-muted">{step.body}</p>
                    {step.todo ? <TodoMark>{step.todo}</TodoMark> : null}
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-6 text-text-muted">
              {pilot.fineprint}{" "}
              <Link href={siteContent.routeMap.privacy} className="text-link">
                Privacy policy
              </Link>
            </p>
          </div>

          <div className="min-w-0 lg:pt-2">
            <h2 className="text-xl tracking-[-0.02em]">Request your backtest</h2>
            <p className="mb-5 mt-2 text-sm leading-6 text-text-muted">
              Tell us about your restaurant. We’ll reply with where to send the export. Don’t attach sales data here.
            </p>
            <Suspense fallback={null}>
              <ProjectIntakeForm variant="backtest" />
            </Suspense>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
