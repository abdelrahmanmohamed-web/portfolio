import type { MetadataRoute } from "next";
import getFeaturedProjects from "@/lib/services/github.service";

const BASE_URL = "https://abdelrhman.online";
const LOCALES = ["en", "ar"] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getFeaturedProjects();
  const lastModified = new Date();

  const homeEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${BASE_URL}/${locale}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 1,
  }));

  const projectEntries: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    projects.map((p) => ({
      url: `${BASE_URL}/${locale}/projects/${encodeURIComponent(p.title)}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  );

  return [...homeEntries, ...projectEntries];
}
