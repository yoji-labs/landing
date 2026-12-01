import Link from "next/link";
import { TodoMark } from "@/components/site/TodoMark";
import { pantryContent } from "@/content/pantry-content";

export function PantryFaq() {
  const { faq } = pantryContent;

  return (
    <section id="faq" aria-labelledby="pantry-faq-title" className="container-shell scroll-mt-24 py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
        <div>
          <p className="label">{faq.label}</p>
          <h2 id="pantry-faq-title" className="display-md mt-4">
            {faq.title}
          </h2>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faq.items.map((item) => (
            <details key={item.question} className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3 text-lg font-semibold tracking-[-0.015em] text-text-strong marker:hidden [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="text-2xl font-normal leading-none text-accent transition-transform duration-[var(--motion-fast)] group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="max-w-[40rem] space-y-3 pb-5 leading-7 text-text-muted">
                <p>{item.answer}</p>
                {item.link ? (
                  <Link href={item.link.href} className="text-link">
                    {item.link.label}
                  </Link>
                ) : null}
                {item.todo ? (
                  <p>
                    <TodoMark>{item.todo}</TodoMark>
                  </p>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
