import Link from "next/link";
import { TodoMark } from "@/components/site/TodoMark";
import { pantryContent } from "@/content/pantry-content";

export function PantryPilot({ showCta = true }: { showCta?: boolean }) {
  const { pilot } = pantryContent;

  return (
    <section id="backtest" aria-labelledby="pantry-pilot-title" className="bg-accent-strong text-white">
      <div className="container-shell grid gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:py-24">
        <div>
          <p className="text-sm font-semibold text-white/80">{pilot.label}</p>
          <h2 id="pantry-pilot-title" className="display-lg mt-4 max-w-[13ch] !text-white">
            {pilot.title}
          </h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-8 text-white/85">{pilot.body}</p>
          {showCta ? (
            <Link
              href={pilot.primaryCta.href}
              className="btn mt-9 bg-paper text-text-strong hover:bg-white hover:text-accent-strong"
            >
              {pilot.primaryCta.label}
            </Link>
          ) : null}
          <p className="mt-5 max-w-[30rem] text-sm leading-6 text-white/75">{pilot.fineprint}</p>
        </div>

        <ol className="space-y-px self-start overflow-hidden rounded-[1.125rem] bg-white/15">
          {pilot.steps.map((step, index) => (
            <li key={step.title} className="flex gap-5 bg-accent-strong p-6">
              <span aria-hidden="true" className="display-text text-3xl font-bold leading-none text-white/60">
                {index + 1}
              </span>
              <div className="min-w-0 space-y-2">
                <h3 className="text-lg tracking-[-0.02em] !text-white">{step.title}</h3>
                <p className="text-[0.9375rem] leading-6 text-white/80">{step.body}</p>
                {step.todo ? <TodoMark>{step.todo}</TodoMark> : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
