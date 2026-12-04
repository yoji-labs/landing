import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { routes } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

export function StartProjectChoice() {
  return (
    <>
      <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
        <article className="grid content-start justify-items-start gap-4">
          <Separator className="mb-2 bg-ink data-horizontal:h-0.5" />
          <h2 className="text-[28px]">Book a call</h2>
          <p className="max-w-[44ch] text-ink-muted">
            Talk the work through live for 30 minutes and leave with a clear next step.
          </p>
          <Button asChild className="mt-2 max-sm:w-full">
            <Link href={routes.startProjectBook}>Book a call</Link>
          </Button>
        </article>

        <article className="grid content-start justify-items-start gap-4">
          <Separator className="mb-2 data-horizontal:h-0.5" />
          <h2 className="text-[28px]">Send project details</h2>
          <p className="max-w-[44ch] text-ink-muted">
            Write down the essentials first, so the follow-up starts with context, requirements
            and rough constraints already in hand.
          </p>
          <Button asChild variant="outline" className="mt-2 max-sm:w-full">
            <Link href={routes.startProjectIntake}>Send project details</Link>
          </Button>
        </article>
      </div>

      <p className="mt-16 text-[15px] text-ink-muted">
        Prefer email? Write to{" "}
        <a
          className="font-medium text-ink underline decoration-ink-muted decoration-1 underline-offset-4 hover:decoration-ink"
          href={`mailto:${siteConfig.contactEmail}`}
        >
          {siteConfig.contactEmail}
        </a>{" "}
        or{" "}
        <Link
          className="font-medium text-ink underline decoration-ink-muted decoration-1 underline-offset-4 hover:decoration-ink"
          href={routes.contact}
        >
          send a short message
        </Link>
        .
      </p>
    </>
  );
}
