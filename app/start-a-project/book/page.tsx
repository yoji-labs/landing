import type { Metadata } from "next";
import { BookCallRouteShell } from "@/components/routes/BookCallRouteShell";
import { RoutePage } from "@/components/routes/RoutePage";
import { routes } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Book a call",
  description: "Book a 30-minute call with the YojiLabs founders to talk through your workflow.",
  alternates: { canonical: routes.startProjectBook },
};

export default function StartProjectBookPage() {
  return (
    <RoutePage
      title="Book a call"
      lead="Pick a 30-minute slot. You'll get a calendar invite and a short prep note, so we can spend the call on your workflow instead of introductions."
    >
      <BookCallRouteShell />
    </RoutePage>
  );
}
