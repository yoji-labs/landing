import { Suspense } from "react";
import { SectionEyebrow } from "@/components/landing/SectionEyebrow";
import { ProjectIntakeForm } from "@/components/forms/ProjectIntakeForm";
import { PageShell } from "@/components/site/PageShell";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Send project details",
  description: "Tell YojiLabs about your project so the first conversation starts with requirements and goals on the table.",
  path: "/start-a-project/intake",
});

export default function StartProjectIntakePage() {
  return (
    <PageShell>
        <section className="container-shell py-14 lg:py-18">
          <div className="mx-auto max-w-4xl space-y-10">
            <div className="space-y-5">
              <SectionEyebrow>Send project details</SectionEyebrow>
              <h1 className="display-lg max-w-[14ch]">
                Give us the context before the call.
              </h1>
              <p className="prose-measure text-lg leading-8 text-text-muted">
                Tell us enough that the first conversation can start with requirements,
                constraints, and goals already on the table. We read every submission
                before we reply.
              </p>
            </div>

            <Suspense fallback={null}>
              <ProjectIntakeForm />
            </Suspense>
          </div>
        </section>
    </PageShell>
  );
}
