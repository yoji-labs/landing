import type { MetadataRoute } from "next";
import { siteContent } from "@/content/site-content";
import { canonicalFor } from "@/lib/metadata";

// Privacy and Terms are drafts pending legal review; they stay out until they're final.
export default function sitemap(): MetadataRoute.Sitemap {
  const { routeMap } = siteContent;
  const routes: Array<{ path: `/${string}`; priority: number }> = [
    { path: routeMap.home, priority: 1 },
    { path: routeMap.pantry, priority: 0.9 },
    { path: routeMap.pantryHowItWorks, priority: 0.8 },
    { path: routeMap.pantryBacktest, priority: 0.8 },
    { path: routeMap.work, priority: 0.7 },
    { path: routeMap.contact, priority: 0.7 },
    { path: routeMap.startProject, priority: 0.6 },
    { path: routeMap.startProjectBook, priority: 0.6 },
    { path: routeMap.startProjectIntake, priority: 0.6 },
  ];

  const lastModified = new Date();

  return routes.map(({ path, priority }) => ({
    url: canonicalFor(path),
    lastModified,
    priority,
  }));
}
