import type { ReactNode } from "react";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/site-config";

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

export const legalEntity = "Yoji Labs LLC";

export function ContactEmailLink() {
  return (
    <a
      className="font-medium text-ink underline decoration-ink-muted decoration-1 underline-offset-4 hover:decoration-ink"
      href={`mailto:${siteConfig.contactEmail}`}
    >
      {siteConfig.contactEmail}
    </a>
  );
}

/** Body of a legal route: an effective date, then sections of plain prose. */
export function LegalDocument({ effective, sections }: { effective: string; sections: LegalSection[] }) {
  return (
    <div className="grid max-w-[720px] gap-6">
      <Separator />
      <p className="text-sm text-ink-muted">Effective {effective}</p>
      {sections.map((section) => (
        <section key={section.heading} className="grid gap-2">
          <h2 className="text-xl font-medium text-ink">{section.heading}</h2>
          <div className="grid max-w-[60ch] gap-3 text-ink-muted">{section.body}</div>
        </section>
      ))}
    </div>
  );
}
