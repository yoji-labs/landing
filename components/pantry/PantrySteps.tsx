import Link from "next/link";
import { StepVisual } from "@/components/pantry/StepVisual";
import { pantryContent } from "@/content/pantry-content";
import { siteContent } from "@/content/site-content";

export function PantrySteps({ showDetailLink = true }: { showDetailLink?: boolean }) {
  const { steps } = pantryContent;

  return (
    <section id="how-it-works" aria-labelledby="pantry-steps-title" className="band-oat scroll-mt-24">
      <div className="container-shell py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[40rem]">
            <p className="label">{steps.label}</p>
            <h2 id="pantry-steps-title" className="display-md mt-4">
              {steps.title}
            </h2>
          </div>
          {showDetailLink ? (
            <Link href={siteContent.routeMap.pantryHowItWorks} className="text-link inline-flex min-h-10 items-center">
              Read the details
            </Link>
          ) : null}
        </div>

        <ol className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {steps.items.map((step, index) => (
            <li key={step.id} className="grid min-w-0 content-start gap-6">
              <div className="flex items-start gap-5 border-t-2 border-text-strong pt-5">
                <span aria-hidden="true" className="display-text text-5xl font-bold leading-none tracking-[-0.05em] text-accent">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-2xl tracking-[-0.03em]">
                    {step.title}
                    <span className="sr-only">: </span>
                    <span className="block text-base font-medium tracking-normal text-text-muted">{step.summary}</span>
                  </h3>
                  <p className="mt-3 max-w-[32rem] text-[0.9375rem] leading-7 text-text-muted">{step.body}</p>
                </div>
              </div>
              <StepVisual id={step.id} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
