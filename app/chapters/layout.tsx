import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/chapters",
  title: "Start a Chapter",
  description:
    "Start a Code4Hope chapter: high school students anywhere can lead a local or national chapter that runs hackathons and workshops. Chapters in New Jersey, India and Singapore. Free guide (PDF).",
  socialTitle: "Start a Code4Hope chapter",
  socialDescription:
    "Code4Hope chapters run in New Jersey, India and Singapore. Here's how to start one where you live.",
})

export default function ChaptersLayout({ children }: { children: React.ReactNode }) {
  return children
}
