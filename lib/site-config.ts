import { env, seoEnv } from "@/lib/env";
import type { SiteConfig } from "@/types/site";

export const siteConfig = {
  name: "YojiLabs",
  titleTemplate: "%s | YojiLabs",
  description:
    "YojiLabs is a small software studio building ordering, scheduling, internal tools and workflow automation for independent businesses. Makers of Pantry, forecasting and ordering software for independent restaurants.",
  contactEmail: "hello@yojilabs.com",
  tagline: "operations software for small businesses",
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
