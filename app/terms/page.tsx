import type { Metadata } from "next";
import { LegalPlaceholder } from "@/components/routes/LegalPlaceholder";
import { RoutePage } from "@/components/routes/RoutePage";
import { routes } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Terms",
  alternates: { canonical: routes.terms },
};

export default function TermsPage() {
  return (
    <RoutePage
      title="Terms are being prepared."
      lead="The terms for this site and for working with YojiLabs are being drafted."
    >
      <LegalPlaceholder topic="Terms" />
    </RoutePage>
  );
}
