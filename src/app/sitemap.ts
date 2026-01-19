import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();
  return [
    {
      url: site.webUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
  ];
}
