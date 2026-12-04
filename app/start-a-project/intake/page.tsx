import { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectIntakeForm } from "@/components/forms/ProjectIntakeForm";
import { RoutePage } from "@/components/routes/RoutePage";
import { Card, CardContent } from "@/components/ui/card";
import { BACKTEST_INTEREST, routes } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Send project details",
  description:
    "Send YojiLabs the details of your project, or request a free Pantry forecast backtest on your own POS sales history.",
  alternates: { canonical: routes.startProjectIntake },
};

const copy = {
  project: {
    title: "Send project details",
    lead: "Tell us enough that the first conversation can start with requirements, constraints and goals already on the table. We read every submission before we reply.",
  },
  backtest: {
    title: "Request a free forecast backtest",
    lead: "Tell us about your restaurant and which POS you use. We reply with how to share a recent sales export, then run Pantry's forecast against your past weeks. Free, with no contract.",
  },
} as const;

export default async function StartProjectIntakePage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string | string[] }>;
}) {
  const { interest } = await searchParams;
  const { title, lead } = interest === BACKTEST_INTEREST ? copy.backtest : copy.project;

  return (
    <RoutePage title={title} lead={lead}>
      <Card className="max-w-[760px]">
        <CardContent>
          <Suspense fallback={null}>
            <ProjectIntakeForm />
          </Suspense>
        </CardContent>
      </Card>
    </RoutePage>
  );
}
