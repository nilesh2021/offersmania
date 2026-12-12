import { MetadataRoute } from "next";

import { DATING_SITEMAP_PATHS, datingSeoByPath, SITE_URL } from "@/lib/datingSeo";

const legalPages = ["/about", "/contact", "/privacy-policy", "/terms", "/disclaimer"];

export default function sitemap(): MetadataRoute.Sitemap {
  const legalEntries = legalPages.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.4,
  }));

  const datingEntries = DATING_SITEMAP_PATHS.map((route) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: datingSeoByPath[route].sitemapPriority,
  }));

  return [...datingEntries, ...legalEntries];
}
