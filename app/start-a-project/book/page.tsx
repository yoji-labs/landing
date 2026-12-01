import { BookCallRouteShell } from "@/components/routes/BookCallRouteShell";
import { PageShell } from "@/components/site/PageShell";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Book a call",
  description: "Set up a 30-minute call with YojiLabs about Drop Your Pantry or a custom software project.",
  path: "/start-a-project/book",
});

export default function Page() {
  return (
    <PageShell>
      <BookCallRouteShell />
    </PageShell>
  );
}
