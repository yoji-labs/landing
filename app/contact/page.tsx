import { ContactRouteShell } from "@/components/routes/ContactRouteShell";
import { PageShell } from "@/components/site/PageShell";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Contact",
  description: "Contact YojiLabs about Drop Your Pantry or a custom software project. We typically reply within 1–2 business days.",
  path: "/contact",
});

export default function Page() {
  return (
    <PageShell>
      <ContactRouteShell />
    </PageShell>
  );
}
