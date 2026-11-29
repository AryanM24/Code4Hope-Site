import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/gallery",
  title: "Photo Gallery",
  description:
    "Photos from Code4Hope hackathons and workshops, including the Code4Hope Hackathon 2025 finals and the Divergent Teams hackathon at Microsoft in New York City, and our workshop at HackJPS.",
  socialTitle: "Code4Hope Photo Gallery",
  socialDescription: "Photos from our hackathons, workshops, and community events."
})

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children
}
