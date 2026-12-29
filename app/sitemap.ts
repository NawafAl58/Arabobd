import type { MetadataRoute } from "next";
import { getAllCodes, getCategorySummaries } from "@/lib/obd";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/compare", "/about", "/privacy", "/disclaimer", "/contact"];
  return [
    ...pages.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: path === "" ? "weekly" as const : "yearly" as const,
      priority: path === "" ? 1 : 0.5,
    })),
    ...getCategorySummaries().map((category) => ({
      url: `${SITE_URL}/category/${category.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getAllCodes().map((item) => ({
      url: `${SITE_URL}/code/${encodeURIComponent(item.code)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
