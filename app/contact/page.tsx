import type { Metadata } from "next";
import { ContactRouteShell } from "@/components/routes/ContactRouteShell";
import { RoutePage } from "@/components/routes/RoutePage";
import { routes } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send YojiLabs a message about an early idea, a project, or a question. The founders read and answer every message.",
  alternates: { canonical: routes.contact },
};

export default function ContactPage() {
  return (
    <RoutePage
      title="Send us a message"
      lead="Use this for early ideas, project context, or a question before the next step."
    >
      <ContactRouteShell />
    </RoutePage>
  );
}
