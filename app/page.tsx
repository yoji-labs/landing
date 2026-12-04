import type { Metadata } from "next";
import { AboutStudio } from "@/components/home/AboutStudio";
import { ContactBand } from "@/components/home/ContactBand";
import { CustomWork } from "@/components/home/CustomWork";
import { HomeHero } from "@/components/home/HomeHero";
import { HowWeWork } from "@/components/home/HowWeWork";
import { PantryBand } from "@/components/home/PantryBand";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.urls.canonicalUrl },
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HomeHero />
        <PantryBand />
        <CustomWork />
        <HowWeWork />
        <AboutStudio />
        <ContactBand />
      </main>
      <SiteFooter />
    </>
  );
}
