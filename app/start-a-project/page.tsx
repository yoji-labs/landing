import { StartProjectChoice } from "@/components/routes/StartProjectChoice";
import { PageShell } from "@/components/site/PageShell";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Start a project",
  description: "Book a call or send project details to start a custom software project with YojiLabs.",
  path: "/start-a-project",
});

export default function Page() {
  return (
    <PageShell>
      <StartProjectChoice />
    </PageShell>
  );
}
