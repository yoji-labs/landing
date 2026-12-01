import type { ReactNode } from "react";

export type LegalBlock = string | { readonly list: readonly string[] } | { readonly todo: string };

export interface LegalSection {
  readonly heading: string;
  readonly blocks: readonly LegalBlock[];
}

interface LegalDocumentProps {
  title: string;
  lastUpdated: string;
  intro: ReactNode;
  sections: readonly LegalSection[];
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") {
    return <p>{block}</p>;
  }
  if ("list" in block) {
    return (
      <ul className="list-disc space-y-2 pl-5 marker:text-accent">
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      <span className="todo-mark" data-todo="owner">
        <span aria-hidden="true">TODO</span>
        <span>{block.todo}</span>
      </span>
    </p>
  );
}

export function LegalDocument({ title, lastUpdated, intro, sections }: LegalDocumentProps) {
  return (
    <article className="container-shell py-14 lg:py-20">
      <div
        role="note"
        data-testid="legal-draft-banner"
        className="rounded-[0.875rem] border border-dashed border-[#c99a2e] bg-[var(--todo-bg)] px-5 py-4 text-sm leading-6 text-[var(--todo)]"
      >
        <strong className="font-semibold">Draft — pending review.</strong> This document has not yet been
        reviewed by a lawyer and may change before it is final. It is provided for information and is not legal
        advice.
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label={`${title} sections`} className="hidden lg:block">
          <ol className="sticky top-28 space-y-2 text-sm">
            {sections.map((section) => (
              <li key={section.heading}>
                <a href={`#${slugify(section.heading)}`} className="text-text-muted hover:text-accent">
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 max-w-[44rem]">
          <h1 className="display-lg">{title}</h1>
          <p className="mt-4 text-sm text-text-muted">
            Last updated: <time dateTime="2026-11-30">{lastUpdated}</time>
          </p>
          <div className="mt-8 space-y-4 text-lg leading-8 text-text">{intro}</div>

          {sections.map((section) => (
            <section key={section.heading} id={slugify(section.heading)} className="scroll-mt-28 pt-12">
              <h2 className="text-2xl tracking-[-0.03em]">{section.heading}</h2>
              <div className="mt-4 space-y-4 leading-7 text-text">
                {section.blocks.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
