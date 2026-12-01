import Link from "next/link";
import { siteContent } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

/** Shown when no scheduling link is configured: route people to the contact form, never a fake picker. */
export function BookCallFallback() {
  return (
    <div
      className="card-surface flex h-full min-w-0 flex-col justify-between gap-6 px-6 py-7 sm:px-7"
      data-testid="book-call-fallback"
    >
      <div className="space-y-3">
        <p className="text-lg font-semibold text-text-strong">Request a time</p>
        <p className="text-[0.9375rem] leading-7 text-text-muted">
          Send a short note with what you&apos;d like to talk about and two or three times that work for you.
          We&apos;ll reply by email to confirm.
        </p>
      </div>
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <Link href={siteContent.routeMap.contact} className="btn btn-primary w-full sm:w-auto">
          Request a call
        </Link>
        <a
          href={`mailto:${siteConfig.contactEmail}?subject=Book%20a%20call`}
          className="inline-flex min-h-10 max-w-full items-center break-words py-2 text-sm font-semibold text-text-muted transition hover:text-accent"
        >
          or email {siteConfig.contactEmail}
        </a>
      </div>
    </div>
  );
}
