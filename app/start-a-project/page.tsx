import type { Metadata } from "next";
import { RoutePage } from "@/components/routes/RoutePage";
import { StartProjectChoice } from "@/components/routes/StartProjectChoice";
import { routes } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Start a project with YojiLabs: book a 30-minute call, or send the details first so the conversation starts from something concrete.",
  alternates: { canonical: routes.startProject },
};

export default function StartProjectPage() {
  return (
    <RoutePage
      title="Start a project"
      lead="Tell us what your team is tracking by hand today. Book a short call, or send the details first so the conversation starts from something concrete."
    >
      <StartProjectChoice />
    </RoutePage>
  );
}
