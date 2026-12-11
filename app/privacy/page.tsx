import type { Metadata } from "next";
import { ContactEmailLink, LegalDocument, legalEntity } from "@/components/routes/LegalDocument";
import { RoutePage } from "@/components/routes/RoutePage";
import { routes } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Privacy",
  alternates: { canonical: routes.privacy },
};

export default function PrivacyPage() {
  return (
    <RoutePage
      title="Privacy policy"
      lead={`${legalEntity}, a North Carolina limited liability company, runs this website. This page says what we collect here and what we do with it.`}
    >
      <LegalDocument
        effective="December 11, 2026"
        sections={[
          {
            heading: "What we collect",
            body: (
              <>
                <p>
                  When you use the contact or project form, we receive what you type: your name,
                  email address, business name and message. If you book a call, the booking tool
                  receives the details you enter there.
                </p>
                <p>
                  We do not use analytics or advertising cookies, and we do not track you across
                  other sites.
                </p>
              </>
            ),
          },
          {
            heading: "How we use it",
            body: (
              <p>
                We use your message to reply to you and to talk about work you asked us about. We
                do not sell your information or share it for advertising.
              </p>
            ),
          },
          {
            heading: "Services that handle it for us",
            body: (
              <>
                <p>A few providers process data on our behalf:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Vercel hosts the site and keeps standard request logs, such as IP addresses.</li>
                  <li>
                    Cloudflare Turnstile checks that a form is sent by a person, using your IP
                    address and browser signals.
                  </li>
                  <li>Resend delivers form submissions to our inbox and sends you a confirmation.</li>
                  <li>Google Workspace holds our email.</li>
                  <li>Cal.com runs the call booking page.</li>
                </ul>
                <p>Each handles data under its own privacy policy.</p>
              </>
            ),
          },
          {
            heading: "How long we keep it",
            body: (
              <p>
                We keep messages as long as we need them to work with you and for our business
                records. Ask us and we will delete yours unless the law requires us to keep it.
              </p>
            ),
          },
          {
            heading: "Your choices",
            body: (
              <p>
                You can ask to see, correct or delete the information we hold about you by writing
                to <ContactEmailLink />.
              </p>
            ),
          },
          {
            heading: "Children",
            body: <p>This site is not meant for children under 13, and we do not knowingly collect their information.</p>,
          },
          {
            heading: "Changes",
            body: (
              <p>
                If we change this policy, we will update this page and its effective date.
              </p>
            ),
          },
        ]}
      />
    </RoutePage>
  );
}
