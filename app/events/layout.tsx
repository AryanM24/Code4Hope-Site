import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/events",
  title: "Events: ImpactX'27 and Past Hackathons",
  description:
    "ImpactX'27 runs online July 23-25, 2027 for high school students worldwide. See every Code4Hope hackathon since ImpactX'24, with dates, tracks, prizes, judges, and FAQs.",
  socialTitle: "ImpactX'27, July 23-25, 2027 | Code4Hope Events",
  socialDescription:
    "Every Code4Hope hackathon so far, from ImpactX'24 to the upcoming virtual ImpactX'27 for high school students worldwide.",
  images: [
    { url: "/og-impactx27.png", width: 1200, height: 630, alt: "ImpactX'27, a virtual hackathon by Code4Hope" },
  ],
})

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return children
}
