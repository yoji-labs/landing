import { LegalDocument } from "@/components/routes/LegalDocument";
import { PageShell } from "@/components/site/PageShell";
import { privacyLastUpdated, privacySections } from "@/content/legal/privacy";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "How YojiLabs and Drop Your Pantry collect, use, and protect information. Draft pending review.",
  path: "/privacy",
  noIndex: true,
});

export default function PrivacyPage() {
  return (
    <PageShell>
      <LegalDocument
        title="Privacy Policy"
        lastUpdated={privacyLastUpdated}
        intro={
          <p>
            We collect as little as we need to answer you and run Drop Your Pantry, we don&apos;t sell it, and your
            restaurant&apos;s data stays yours. The details are below.
          </p>
        }
        sections={privacySections}
      />
    </PageShell>
  );
}
