import type { Metadata } from "next";
import { LegalPlaceholder } from "@/components/routes/LegalPlaceholder";
import { RoutePage } from "@/components/routes/RoutePage";
import { routes } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Privacy",
  alternates: { canonical: routes.privacy },
};

export default function PrivacyPage() {
  return (
    <RoutePage
      title="Privacy details are being finalized."
      lead="We collect only what you send us through the forms on this site, and use it to reply to you. The full privacy policy is being written."
    >
      <LegalPlaceholder topic="Privacy" />
    </RoutePage>
  );
}
