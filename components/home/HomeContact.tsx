import Link from "next/link";
import { siteContent } from "@/content/site-content";

export function HomeContact() {
  const { contact } = siteContent.home;

  return (
    <section aria-labelledby="home-contact-title" className="container-shell py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end lg:gap-16">
        <div>
          <h2 id="home-contact-title" className="display-lg max-w-[14ch]">
            {contact.title}
          </h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-8 text-text-muted">{contact.description}</p>
        </div>
        <div className="space-y-6">
          <div className="flex flex-wrap gap-3">
            <Link href={contact.primaryCta.href} className="btn btn-primary">
              {contact.primaryCta.label}
            </Link>
            <Link href={contact.secondaryCta.href} className="btn btn-secondary">
              {contact.secondaryCta.label}
            </Link>
          </div>
          <p className="text-sm leading-6 text-text-muted">
            Or email{" "}
            <a href={`mailto:${contact.email}`} className="text-link">
              {contact.email}
            </a>
            . {contact.responseNote}
          </p>
        </div>
      </div>
    </section>
  );
}
