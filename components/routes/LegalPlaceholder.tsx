import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/site-config";

/** Body for the legal routes until the full documents are published. */
export function LegalPlaceholder({ topic }: { topic: string }) {
  return (
    <div className="grid max-w-[720px] gap-6">
      <Separator />
      <p className="max-w-[60ch] text-ink-muted">
        Until the full document is published here, write to{" "}
        <a
          className="font-medium text-ink underline decoration-ink-muted decoration-1 underline-offset-4 hover:decoration-ink"
          href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(`${topic} question`)}`}
        >
          {siteConfig.contactEmail}
        </a>{" "}
        with any question and we will answer it directly.
      </p>
    </div>
  );
}
