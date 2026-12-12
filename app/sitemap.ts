import type { MetadataRoute } from "next";
import { articles, countries, courseTracks, equipment, scenarios } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";
  const staticRoutes = [
    "",
    "/explore",
    "/countries",
    "/geopolitics",
    "/history",
    "/future-warfare",
    "/simulation",
    "/learning",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...countries.map((country) => ({
      url: `${baseUrl}/country/${country.slug}`,
      lastModified: new Date(country.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...equipment.map((item) => ({
      url: `${baseUrl}/equipment/${item.slug}`,
      lastModified: new Date(item.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...articles.map((article) => ({
      url: `${baseUrl}/${article.domain}/${article.slug}`,
      lastModified: new Date(article.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...courseTracks.map((track) => ({
      url: `${baseUrl}/learning/${track.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...scenarios.map((scenario) => ({
      url: `${baseUrl}/simulation/${scenario.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
