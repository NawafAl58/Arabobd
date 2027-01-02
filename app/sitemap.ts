import type { MetadataRoute } from "next";
import { getAllCodes, getCategorySummaries } from "@/lib/obd";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/compare", priority: 0.5, changeFrequency: "monthly" },
    { path: "/about", priority: 0.5, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.4, changeFrequency: "yearly" },
    { path: "/affiliate-disclosure", priority: 0.3, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/disclaimer", priority: 0.2, changeFrequency: "yearly" },
  ];
  return [
    ...pages.map(({ path, priority, changeFrequency }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency,
      priority,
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
