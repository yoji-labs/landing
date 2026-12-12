import type { Metadata } from "next";
import { ContactEmailLink, LegalDocument, legalEntity } from "@/components/routes/LegalDocument";
import { RoutePage } from "@/components/routes/RoutePage";
import { routes } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Terms",
  alternates: { canonical: routes.terms },
};

export default function TermsPage() {
  return (
    <RoutePage
      title="Terms of use"
      lead={`These terms cover your use of this website, run by ${legalEntity}, a North Carolina limited liability company. By using the site you agree to them.`}
    >
      <LegalDocument
        effective="December 11, 2026"
        sections={[
          {
            heading: "Using the site",
            body: (
              <p>
                Use the site lawfully. Do not try to break it, overload it, or use its forms to
                send spam or anything harmful.
              </p>
            ),
          },
          {
            heading: "Our work and products",
            body: (
              <p>
                The site describes our services and products, including Pantry. It is not an
                offer. Any project or product use is governed by a separate written agreement with
                us.
              </p>
            ),
          },
          {
            heading: "Ownership",
            body: (
              <p>
                The site&apos;s content and the YojiLabs and Pantry names and logos belong to{" "}
                {legalEntity}. Do not reuse them without our permission.
              </p>
            ),
          },
          {
            heading: "No warranty",
            body: (
              <p>
                The site is provided as is. We try to keep it accurate, but we make no promise that
                it is complete, current or always available.
              </p>
            ),
          },
          {
            heading: "Limit of liability",
            body: (
              <p>
                To the extent the law allows, {legalEntity} is not liable for indirect or
                consequential losses from your use of the site.
              </p>
            ),
          },
          {
            heading: "Other sites",
            body: <p>Links to other sites are for convenience. We are not responsible for their content.</p>,
          },
          {
            heading: "Governing law",
            body: (
              <p>
                North Carolina law governs these terms, and any dispute about them belongs in the
                state or federal courts located in North Carolina.
              </p>
            ),
          },
          {
            heading: "Changes and contact",
            body: (
              <p>
                We may update these terms by changing this page and its effective date. Questions go
                to <ContactEmailLink />.
              </p>
            ),
          },
        ]}
      />
    </RoutePage>
  );
}
