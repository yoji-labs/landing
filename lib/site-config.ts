import { env, seoEnv } from "@/lib/env";
import type { SiteConfig } from "@/types/site";

export const siteConfig = {
  name: "YojiLabs",
  titleTemplate: "%s | YojiLabs",
  description:
    "Operations software for restaurants and small businesses. Makers of Drop Your Pantry, plus custom software built around real workflows.",
  contactEmail: "hello@yojilabs.com",
  tagline: "Operations software for restaurants and small businesses",
  socialProfiles: ["https://github.com/yoji-labs"],
  deploymentStage: seoEnv.deploymentStage,
  allowIndexing: seoEnv.allowIndexing,
  brand: {
    logo: "/brand/yojilabs-logo-canonical.png",
    symbol: "/brand/yojilabs-symbol-canonical.png",
    ogImage: "/brand/og-placeholder.png",
  },
  urls: env,
} satisfies SiteConfig;
