import { GeneralContactForm } from "@/components/forms/GeneralContactForm";
import { siteContent } from "@/content/site-content";

export function ContactRouteShell() {
  const { contact } = siteContent.home;

  return (
    <section className="container-shell py-14 lg:py-20">
      <div
        data-testid="contact-section"
        className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16"
      >
        <div aria-label="Contact summary" className="min-w-0 space-y-8">
          <div className="space-y-5">
            <h1 className="display-lg max-w-[12ch]">Start the conversation.</h1>
            <p className="lede">{contact.formDescription}</p>
          </div>

          <dl className="divide-y divide-border border-y border-border">
            <div className="py-4">
              <dt className="text-sm font-semibold text-text-muted">Email</dt>
              <dd>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-1 inline-flex min-h-10 max-w-full items-center break-all text-xl font-semibold text-text-strong transition hover:text-accent"
                >
                  {contact.email}
                </a>
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-sm font-semibold text-text-muted">Response time</dt>
              <dd className="mt-1 text-[0.9375rem] leading-7 text-text">{contact.responseNote}</dd>
            </div>
          </dl>
        </div>

        <GeneralContactForm title={contact.formTitle} responseNote={contact.responseNote} embedded={false} />
      </div>
    </section>
  );
}
