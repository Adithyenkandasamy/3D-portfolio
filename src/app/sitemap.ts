import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";
import { getPublishedProjects } from "@/data/projects";
import { getPublishedExperiments } from "@/data/experiments";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  const projectRoutes: MetadataRoute.Sitemap = getPublishedProjects().map(
    (project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const experimentRoutes: MetadataRoute.Sitemap = getPublishedExperiments().map(
    (exp) => ({
      url: `${baseUrl}/playground/${exp.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...projectRoutes,
    ...experimentRoutes,
  ];
}
