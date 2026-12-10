import { colors } from "@/lib/tokens"
import type { MetadataRoute } from "next"
import { ORG } from "@/lib/seo"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: ORG.name,
    short_name: ORG.name,
    description:
      "Student-run nonprofit running hackathons for high school students, fiscally sponsored by Hack Club, a 501(c)(3).",
    start_url: "/",
    scope: "/",
    display: "browser",
    background_color: colors.canvas,
    theme_color: colors.canvas,
    lang: "en-US",
    categories: ["education", "nonprofit"],
    icons: [
      { src: "/favicon.ico", sizes: "48x48 32x32", type: "image/x-icon" },
      { src: "/c4hlogo.png", sizes: "500x500", type: "image/png", purpose: "any" },
    ],
  }
}
