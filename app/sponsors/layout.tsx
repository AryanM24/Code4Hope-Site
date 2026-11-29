import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/sponsors",
  title: "Sponsors and Sponsorship",
  description:
    "The companies that fund prizes, workshops, and awards at Code4Hope hackathons, including NordVPN, Desmos, Balsamiq, and AidSnap, and how your organization can sponsor high school hackers.",
  socialTitle: "Sponsor Code4Hope",
  socialDescription:
    "Sponsors fund prizes, workshops, and awards for the high school students at our hackathons. See who backs us and how to join them."
})

export default function SponsorsLayout({ children }: { children: React.ReactNode }) {
  return children
}
