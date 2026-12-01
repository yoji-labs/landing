import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

interface PageMetadataInput {
  /** Rendered through the root title template ("%s | YojiLabs") unless `absoluteTitle` is set. */
  title: string;
  description: string;
  /** Route path, e.g. "/pantry". Resolved against the canonical origin. */
  path: `/${string}`;
  absoluteTitle?: boolean;
  noIndex?: boolean;
}

export function canonicalFor(path: `/${string}`): string {
  return new URL(path, siteConfig.urls.canonicalUrl).toString();
}

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const url = canonicalFor(path);
  const socialTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: socialTitle,
      description,
      siteName: siteConfig.name,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
