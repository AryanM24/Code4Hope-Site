import type { Metadata } from "next"
import { events, formatEventDate, nextEvent } from "@/lib/data/events-data"
import { OG_IMAGE, pageMetadata } from "@/lib/seo"

const next = nextEvent()
const first = events[events.length - 1]
const when = next ? formatEventDate(next.startDate, next.endDate, "long") : ""
const nextImage = next?.socialImages[0]

export const metadata: Metadata = pageMetadata({
  path: "/events",
  title: next ? `Events: ${next.name} and Past Hackathons` : "Events: Past Hackathons",
  description: next
    ? `${next.name} runs ${next.format === "Virtual" ? "online" : "in person"} ${when} for high school students worldwide. See every Code4Hope hackathon since ${first.name}, with dates, tracks, prizes, judges, and FAQs.`
    : `Every Code4Hope hackathon since ${first.name}, with dates, tracks, prizes, judges, and FAQs.`,
  socialTitle: next ? `${next.name}, ${when} | Code4Hope Events` : "Code4Hope Events",
  socialDescription: next
    ? `Every Code4Hope hackathon so far, from ${first.name} to the upcoming ${next.name} for high school students worldwide.`
    : `Every Code4Hope hackathon so far, from ${first.name} on.`,
  images: nextImage
    ? [{ url: nextImage, width: 1200, height: 630, alt: `${next.name}, a hackathon by Code4Hope` }]
    : [OG_IMAGE],
})

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return children
}
