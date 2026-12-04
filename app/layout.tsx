import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Inter } from "next/font/google";
import { MotionProvider } from "@/components/motion/Reveal";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const defaultTitle = `${siteConfig.name}: ${siteConfig.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.urls.siteUrl),
  title: {
    default: defaultTitle,
    template: siteConfig.titleTemplate,
  },
  applicationName: siteConfig.name,
  keywords: [
    "small software studio",
    "operations software for small businesses",
    "internal tools",
    "workflow automation",
    "restaurant forecasting software",
    "restaurant ordering software",
    "Pantry by YojiLabs",
  ],
  description: siteConfig.description,
  openGraph: {
    type: "website",
    url: siteConfig.urls.canonicalUrl,
    title: defaultTitle,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
  },
  robots: {
    index: siteConfig.allowIndexing,
    follow: siteConfig.allowIndexing,
    googleBot: {
      index: siteConfig.allowIndexing,
      follow: siteConfig.allowIndexing,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F2E9",
  colorScheme: "light",
};

// Scroll motion starts some blocks hidden; without scripts they must simply show.
const noScriptStyles =
  '[data-motion]{opacity:1!important}[data-motion="rise"],[data-motion="grow"]{transform:none!important}[data-motion="thread"]{background-color:#fcf2da!important;box-shadow:inset 3px 0 0 #edb34e!important}';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${instrumentSans.variable} ${inter.variable}`}>
      <body>
        <noscript>
          <style>{noScriptStyles}</style>
        </noscript>
        <OrganizationJsonLd />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
