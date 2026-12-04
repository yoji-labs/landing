import Link from "next/link";
import { Button } from "@/components/ui/button";
import { routes } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

/** Shown when no calendar is configured — never a fake slot picker in production. */
export function BookCallFallback() {
  return (
    <div className="grid gap-6" data-testid="book-call-fallback">
      <div className="grid gap-3">
        <h2 className="text-2xl">Request a time</h2>
        <p className="text-base leading-relaxed text-ink-muted">
          Our calendar isn&apos;t connected on this deployment yet. Send a few details and two or
          three windows that work for you, and we&apos;ll confirm by email.
        </p>
      </div>
      <div className="flex flex-col gap-x-6 gap-y-2 sm:flex-row sm:flex-wrap sm:items-center">
        <Button asChild className="max-sm:w-full">
          <Link href={`${routes.startProjectIntake}?interest=call`}>Send details and times</Link>
        </Button>
        <Button asChild variant="link" size="text">
          <a href={`mailto:${siteConfig.contactEmail}?subject=Book%20a%20call`}>
            or email {siteConfig.contactEmail}
          </a>
        </Button>
      </div>
    </div>
  );
}
