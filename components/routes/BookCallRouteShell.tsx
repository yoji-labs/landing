import { BookCallFallback } from "@/components/forms/BookCallFallback";
import { BookCallMockForm } from "@/components/forms/BookCallMockForm";
import { CalEmbed } from "@/components/forms/CalEmbed";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/site-config";

export function BookCallRouteShell() {
  const calLink = siteConfig.urls.integrations.calLink;
  const showMock = !calLink && siteConfig.deploymentStage === "local";

  return (
    <div className="grid min-w-0 gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
      <div className="grid content-start gap-4">
        <Separator />
        <h2 className="pt-2 text-xl">What to expect</h2>
        <div className="grid gap-3 text-[15px] leading-relaxed text-ink-muted">
          <p>We use the call to understand the workflow, the urgency and what success looks like.</p>
          <p>Times are shown in your timezone. Reschedule any time from the invite.</p>
          <p>If you already have details written out, sending them first makes the call better.</p>
        </div>
      </div>

      {calLink ? (
        <CalEmbed calLink={calLink} />
      ) : (
        <Card>
          <CardContent>{showMock ? <BookCallMockForm /> : <BookCallFallback />}</CardContent>
        </Card>
      )}
    </div>
  );
}
