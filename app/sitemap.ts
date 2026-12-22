import type { MetadataRoute } from "next"
import { projects } from "@/lib/data"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/proyek/${project.id}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }))

  return [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/arcade`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...projectEntries,
  ]
}
