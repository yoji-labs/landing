import { LegalDocument } from "@/components/routes/LegalDocument";
import { PageShell } from "@/components/site/PageShell";
import { termsLastUpdated, termsSections } from "@/content/legal/terms";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description: "The terms for using the YojiLabs website and Drop Your Pantry. Draft pending review.",
  path: "/terms",
  noIndex: true,
});

export default function TermsPage() {
  return (
    <PageShell>
      <LegalDocument
        title="Terms of Service"
        lastUpdated={termsLastUpdated}
        intro={
          <p>
            Plain-language terms for using our website and Drop Your Pantry. Forecasts help you decide; you stay in
            charge of what you order.
          </p>
        }
        sections={termsSections}
      />
    </PageShell>
  );
}
