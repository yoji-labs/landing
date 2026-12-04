import Link from "next/link";
import { Card } from "@/components/ui/card";
import { routes } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

export function ContactBand() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="shell">
        <Card className="contact-card">
          <div>
            <h2 id="contact-heading">Start a project</h2>
            <p>
              Tell us what your team is tracking by hand today. We read and answer every message
              ourselves.
            </p>
          </div>
          <div className="contact-action">
            <a className="contact-email" href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
            <Link className="contact-pantry-link" href={routes.pantry}>
              Looking for restaurant ordering? Visit Pantry
            </Link>
          </div>
        </Card>
      </div>
    </section>
  );
}
