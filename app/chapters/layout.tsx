import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/chapters",
  title: "Chapters",
  description:
    "Code4Hope has chapters in New Jersey, India and Singapore. Students anywhere can start a local or national chapter to run hackathons and workshops in their own community.",
  socialTitle: "Start a Code4Hope chapter",
  socialDescription:
    "Code4Hope chapters run in New Jersey, India and Singapore. Here's how to start one where you live.",
})

export default function ChaptersLayout({ children }: { children: React.ReactNode }) {
  return children
}
