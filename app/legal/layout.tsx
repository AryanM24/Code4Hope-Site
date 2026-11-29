import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/legal",
  title: "Privacy Policy",
  description:
    "How Code4Hope collects, uses, and protects personal information from hackathon participants, subscribers, and website visitors.",
  socialTitle: "Code4Hope Privacy Policy"
})

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return children
}
