import { GeneralContactForm } from "@/components/forms/GeneralContactForm";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { responseNote } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

export function ContactRouteShell() {
  return (
    <div
      data-testid="contact-section"
      className="grid min-w-0 gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
    >
      <div className="grid content-start gap-4">
        <Separator />
        <h2 className="pt-2 text-xl">Email</h2>
        <a
          className="justify-self-start font-heading text-2xl font-semibold tracking-tight underline decoration-rule decoration-[1.5px] underline-offset-[6px] transition-colors hover:decoration-ink"
          href={`mailto:${siteConfig.contactEmail}`}
        >
          {siteConfig.contactEmail}
        </a>
        <p className="max-w-[36ch] text-[15px] leading-relaxed text-ink-muted">{responseNote}</p>
      </div>

      <Card>
        <CardContent>
          <GeneralContactForm />
        </CardContent>
      </Card>
    </div>
  );
}
