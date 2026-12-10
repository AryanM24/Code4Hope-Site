import type { MetadataRoute } from "next"
import { events } from "@/lib/data/events-data"
import { ORG, ROUTES, SITE_URL } from "@/lib/seo"

/**
 * lastModified comes from ROUTES in lib/seo.ts (bumped by hand when a page
 * changes) instead of the build time, so a redeploy does not claim that every
 * page changed. The events page also lists its event artwork for image search.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const eventImages = [...new Set(events.flatMap((event) => event.socialImages))].map(
    (path) => `${SITE_URL}${path}`,
  )

  const pages: MetadataRoute.Sitemap = ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: new Date(`${route.lastModified}T00:00:00Z`),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.path === "/events" && { images: eventImages }),
  }))

  // The chapter guide is a real document people search for, so list it too.
  const chapterGuide = ROUTES.find((route) => route.path === "/chapters")!
  return [
    ...pages,
    {
      url: `${SITE_URL}${ORG.chapterGuideUrl}`,
      lastModified: new Date(`${chapterGuide.lastModified}T00:00:00Z`),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ]
}
