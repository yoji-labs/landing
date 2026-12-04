import type { Metadata } from "next";
import { BacktestBand } from "@/components/pantry/BacktestBand";
import { DefinitionBand } from "@/components/pantry/DefinitionBand";
import { LoopBand } from "@/components/pantry/LoopBand";
import { LoopRows } from "@/components/pantry/LoopRows";
import { PantryHero } from "@/components/pantry/PantryHero";
import { PositioningBand } from "@/components/pantry/PositioningBand";
import { BreadcrumbJsonLd, PantrySoftwareJsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { pantryDefinition, routes } from "@/content/site-content";

const title = "Pantry by YojiLabs: forecasting and ordering software for independent restaurants";

export const metadata: Metadata = {
  title: { absolute: title },
  description: pantryDefinition,
  alternates: { canonical: routes.pantry },
  openGraph: {
    type: "website",
    url: routes.pantry,
    title,
    description: pantryDefinition,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: pantryDefinition,
  },
};

export default function PantryPage() {
  return (
    <>
      <SiteHeader variant="pantry" />
      <main>
        <PantrySoftwareJsonLd />
        <BreadcrumbJsonLd
          items={[
            { name: "YojiLabs", path: routes.home },
            { name: "Pantry", path: routes.pantry },
          ]}
        />
        <PantryHero />
        <DefinitionBand />
        <LoopBand />
        <LoopRows />
        <PositioningBand />
        <BacktestBand />
      </main>
      <SiteFooter variant="pantry" />
    </>
  );
}
