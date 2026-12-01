import { TodoMark } from "@/components/site/TodoMark";
import { pantryContent } from "@/content/pantry-content";

export function PantryOutcomes() {
  const { outcomes } = pantryContent;

  return (
    <section aria-labelledby="pantry-outcomes-title" className="band-ink">
      <div className="container-shell py-20 lg:py-28">
        <div className="max-w-[44rem]">
          <p className="label text-accent-warm">{outcomes.label}</p>
          <h2 id="pantry-outcomes-title" className="display-md mt-4">
            {outcomes.title}
          </h2>
          <p className="mt-5 leading-7 text-ink-muted">{outcomes.disclaimer}</p>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.125rem] bg-[var(--ink-line)] md:grid-cols-3">
          {outcomes.items.map((item) => (
            <li key={item.label} className="flex flex-col gap-4 bg-ink p-7" data-testid="pantry-outcome">
              <span className="w-fit rounded-md border border-accent-warm/50 px-2 py-0.5 text-xs font-semibold text-accent-warm">
                Pilot target
              </span>
              <p className="display-text text-[clamp(2.75rem,2rem+2.6vw,4rem)] font-bold leading-none tracking-[-0.05em] text-ink-text">
                {item.value}
              </p>
              <p className="text-[0.9375rem] leading-6 text-ink-muted">{item.label}</p>
              {item.todo ? (
                <span>
                  <TodoMark>{item.todo}</TodoMark>
                </span>
              ) : null}
            </li>
          ))}
        </ul>

        <figure className="mt-8 rounded-[1.125rem] border border-dashed border-[#c99a2e] p-7" data-testid="testimonial-slot">
          <blockquote className="text-lg leading-8 text-ink-muted">
            <TodoMark>{outcomes.testimonialTodo}</TodoMark>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
