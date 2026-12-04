import type { MetadataRoute } from "next";
import { routes } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

// Privacy and Terms are placeholders today; they're left out until they carry
// real copy so thin legal pages don't get indexed under the brand.
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Array<{ path: string; priority: number }> = [
    { path: routes.home, priority: 1 },
    { path: routes.pantry, priority: 0.9 },
    { path: routes.startProject, priority: 0.7 },
    { path: routes.contact, priority: 0.7 },
    { path: routes.startProjectBook, priority: 0.6 },
    { path: routes.startProjectIntake, priority: 0.6 },
  ];

  const lastModified = new Date();

  return entries.map(({ path, priority }) => ({
    url: new URL(path, siteConfig.urls.siteUrl).toString(),
    lastModified,
    priority,
  }));
}
