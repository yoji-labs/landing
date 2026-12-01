import { PantryFaq } from "@/components/pantry/PantryFaq";
import { PantryFeatures } from "@/components/pantry/PantryFeatures";
import { PantryFinalCta } from "@/components/pantry/PantryFinalCta";
import { PantryHero } from "@/components/pantry/PantryHero";
import { PantryIntegrations } from "@/components/pantry/PantryIntegrations";
import { PantryOutcomes } from "@/components/pantry/PantryOutcomes";
import { PantryPilot } from "@/components/pantry/PantryPilot";
import { PantryProblem } from "@/components/pantry/PantryProblem";
import { PantrySteps } from "@/components/pantry/PantrySteps";
import { PantryProductJsonLd } from "@/components/seo/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { pantryContent } from "@/content/pantry-content";
import { PRODUCT_NAME } from "@/content/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: `${PRODUCT_NAME} — Restaurant demand forecasting and ordering`,
  description:
    "Drop Your Pantry forecasts demand for every menu item, sets par levels, and drafts supplier orders for independent restaurants. Start with a free forecast backtest on your own POS history.",
  path: "/pantry",
  absoluteTitle: true,
});

export default function PantryPage() {
  return (
    <PageShell headerCta={pantryContent.hero.primaryCta}>
      <PantryProductJsonLd />
      <PantryHero />
      <PantryProblem />
      <PantrySteps />
      <PantryOutcomes />
      <PantryFeatures />
      <PantryIntegrations />
      <PantryPilot />
      <PantryFaq />
      <PantryFinalCta />
    </PageShell>
  );
}
