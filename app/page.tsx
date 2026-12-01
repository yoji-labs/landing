import { LandingBrandEntrance } from "@/components/brand/LandingBrandEntrance";
import { CustomSoftware } from "@/components/home/CustomSoftware";
import { HomeContact } from "@/components/home/HomeContact";
import { HomeHero } from "@/components/home/HomeHero";
import { HowWeWork } from "@/components/home/HowWeWork";
import { PantryFeature } from "@/components/home/PantryFeature";
import { SectionProgressRail } from "@/components/landing/SectionProgressRail";
import { ServicesJsonLd } from "@/components/seo/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { buildPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: `${siteConfig.name} — Operations software for restaurants and small businesses`,
  description:
    "YojiLabs makes Drop Your Pantry, demand forecasting and ordering software for independent restaurants, and builds custom software for small businesses.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <PageShell
      before={
        <>
          <LandingBrandEntrance />
          <SectionProgressRail />
        </>
      }
    >
      <ServicesJsonLd />
      <HomeHero />
      <PantryFeature />
      <CustomSoftware />
      <HowWeWork />
      <HomeContact />
    </PageShell>
  );
}
