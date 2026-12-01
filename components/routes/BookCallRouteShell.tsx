import { SectionEyebrow } from "@/components/landing/SectionEyebrow";
import { BookCallFallback } from "@/components/forms/BookCallFallback";
import { BookCallMockForm } from "@/components/forms/BookCallMockForm";
import { CalEmbed } from "@/components/forms/CalEmbed";
import { siteConfig } from "@/lib/site-config";

export function BookCallRouteShell() {
  const calLink = siteConfig.urls.integrations.calLink;
  const showMock = !calLink && siteConfig.deploymentStage === "local";

  return (
    <section className="container-shell py-14 lg:py-18">
      <div className="mx-auto max-w-5xl space-y-10">
        <div className="space-y-5">
          <SectionEyebrow>Book a call</SectionEyebrow>
          <h1 className="display-lg max-w-[14ch]">
            {calLink ? "Pick a time that works for you." : "Let's find a time to talk."}
          </h1>
          <p className="lede">
            {calLink
              ? "Pick a 30-minute slot. You'll get a calendar invite, and we'll spend the call on your workflow, not on introductions."
              : "Thirty minutes on your workflow, not on introductions. Tell us when suits you and we'll confirm by email."}
          </p>
        </div>

        <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <div className="card-surface min-w-0 px-6 py-7 sm:px-7">
            <p className="text-sm font-semibold text-text-strong">What to expect</p>
            <div className="mt-5 space-y-3 text-sm leading-7 text-text-muted">
              <p>We will use the call to clarify the workflow, urgency, and success criteria.</p>
              <p>
                {calLink
                  ? "Times are shown in your timezone. Reschedule any time from the invite."
                  : "We'll reply within 1–2 business days with a confirmed time and a calendar invite."}
              </p>
              <p>If you already have details written out, sending them first makes the call more useful.</p>
            </div>
          </div>

          {calLink ? (
            <CalEmbed calLink={calLink} />
          ) : showMock ? (
            <BookCallMockForm />
          ) : (
            <BookCallFallback />
          )}
        </div>
      </div>
    </section>
  );
}
