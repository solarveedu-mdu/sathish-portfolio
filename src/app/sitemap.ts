import type { MetadataRoute } from "next";
import { site } from "@/data/portfolio";

/* A fixed date keeps the sitemap fully static; update it when content changes. */
const LAST_UPDATED = "2026-12-03";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
