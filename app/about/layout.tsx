import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Us",
  description:
    "Code4Hope is a student-run nonprofit, founded in August 2024, that hosts hackathons for high school students of any experience level. It is fiscally sponsored by The Hack Foundation (Hack Club), a 501(c)(3).",
  socialTitle: "About Code4Hope",
  socialDescription:
    "A student-run nonprofit, founded in 2024, that hosts hackathons for high school students and works for charitable causes."
})

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
