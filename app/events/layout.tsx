import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Events",
  description:
    "Every Code4Hope hackathon, past and upcoming, including ImpactX'27 (July 23-25, 2027), ImpactX'25, the Code4Hope Hackathon 2025, and ImpactX'24. Open to high school students worldwide.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: "Code4Hope Events",
    description:
      "Past and upcoming Code4Hope hackathons, including ImpactX'27 on July 23-25, 2027.",
    url: "/events",
  },
}

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return children
}
