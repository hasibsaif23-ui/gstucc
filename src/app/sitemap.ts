import type { MetadataRoute } from "next";
import { getLiveCmsData } from "@/lib/cms";

const SITE_URL = "https://gstucc.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/events`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/committee`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/initiatives`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/partnerships`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/join`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/constitution`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  try {
    const { blogs } = await getLiveCmsData();
    const blogRoutes: MetadataRoute.Sitemap = blogs
      .filter((b) => b.isPublished && b.slug)
      .map((b) => ({
        url: `${SITE_URL}/blog/${b.slug}`,
        lastModified: b.publishedAt ? new Date(b.publishedAt) : now,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      }));
    return [...staticRoutes, ...blogRoutes];
  } catch {
    return staticRoutes;
  }
}
