import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/team",
  title: "Our Student Team",
  description:
    "Meet the Code4Hope executive board and directors: the high school students who organize our hackathons, outreach, marketing, operations, and community.",
  socialTitle: "The Code4Hope Team",
  socialDescription: "The high school students who run Code4Hope."
})

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return children
}
