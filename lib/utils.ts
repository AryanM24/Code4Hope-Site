import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Remote images are served straight from their origin rather than through the
// Next image optimizer: several of the third-party hosts we use block
// server-side fetches, which would turn those logos into broken images.
export function isRemoteImage(src?: unknown) {
  return typeof src === "string" && /^https?:\/\//.test(src)
}
export type SponsorEntry = {
  name: string
  /** One plain sentence about what the company does. No trailing period. */
  description: string
  /** Full logo (usually with wordmark). Used by the home page carousel. */
  logo: string
  /** Tighter or transparent version of the logo for the featured row on /sponsors. */
  featuredLogo?: string
  /** Square, icon-only mark. Brand marks where we have them, otherwise a neutral monogram. */
  mark: string
  /** The mark is its own tile (monograms, app icons) and fills the frame instead of sitting inset. */
  markFill?: boolean
  /** Shown in the featured row at the top of /sponsors. */
  featured?: boolean
  devpostLink: string
  invertColors?: boolean
}

declare global {
  var sponsors: SponsorEntry[]
}

// Featured: Drift, plus the five that backed specific events (Gradescout, Nord Security
// and Flatlogic for Code4Hope Hackathon 2025, AidSnap for ImpactX'25) or sit at the top of
// the list (Koda Finance).
globalThis.sponsors = [
  {
    name: "Drift",
    description: "A planning app that puts your calendar, email and tasks in one view",
    logo: "/drift.png",
    featuredLogo: "/sponsors/drift.png",
    mark: "/sponsors/drift-mark.png",
    featured: true,
    devpostLink: "https://usedrift.us",
  },
  {
    name: "NordVPN",
    description: "A VPN from Nord Security that encrypts your internet traffic",
    logo: "/sponsors/nordvpn.svg",
    mark: "/sponsors/nordvpn-mark.svg",
    featured: true,
    devpostLink: "https://nordvpn.com/hackathons",
  },
  {
    name: "Gradescout",
    description: "Adds grade alerts, GPA calculations and grade predictions to K-12 grade portals",
    logo: "https://digitalpress.fra1.cdn.digitaloceanspaces.com/4at5wal/2023/06/GradeScout-Logo.png",
    mark: "/sponsors/gradescout-mark.svg",
    markFill: true,
    featured: true,
    devpostLink: "https://gradescout.live/welcome",
  },
  {
    name: "AidSnap",
    description: "A first aid app that gives step-by-step guidance in an emergency",
    logo: "/AidSnap.png",
    featuredLogo: "/sponsors/aidsnap.png",
    mark: "/sponsors/aidsnap-mark.png",
    featured: true,
    devpostLink: "https://aidsnap.com",
  },
  {
    name: "Flatlogic",
    description: "Builds business web apps and admin dashboards",
    logo: "https://s3.amazonaws.com/challengepost/sponsors/logos/000/037/892/highres/Logo_%281%29.png",
    mark: "/sponsors/flatlogic-mark.svg",
    markFill: true,
    featured: true,
    devpostLink: "https://flatlogic.com/",
  },
  {
    name: "Koda Finance",
    description: "A budgeting and spending tracker built for students",
    logo: "/kodafinance.png",
    featuredLogo: "/sponsors/koda-finance.svg",
    mark: "/sponsors/koda-mark.png",
    featured: true,
    devpostLink: "https://kodafinance.com",
  },
  {
    name: "NordPass",
    description: "A password manager from Nord Security",
    logo: "https://media.tekpon.com/2021/06/NordPass-logo.webp",
    mark: "/sponsors/nordpass-mark.svg",
    markFill: true,
    devpostLink: "https://nordpass.com/",
  },
  {
    name: "Incogni",
    description: "Asks data brokers to remove your personal information",
    logo: "https://www.security.org/app/uploads/2024/05/incogni-logo.png",
    mark: "/sponsors/incogni-mark.svg",
    markFill: true,
    devpostLink: "https://incogni.com/",
  },
  {
    name: "Saily",
    description: "A travel eSIM app from Nord Security",
    logo: "https://www.monpetitforfait.com/wp-content/uploads/2024/04/saily-logo-black1.png",
    mark: "/sponsors/saily-mark.svg",
    markFill: true,
    devpostLink: "https://saily.com/",
  },
  {
    name: "Desmos",
    description: "Free graphing and scientific calculators for students and teachers",
    logo: "https://cdn.mos.cms.futurecdn.net/mfRWxBbBCSEL9rtoYmxDiR.jpg",
    mark: "/sponsors/desmos-mark.svg",
    markFill: true,
    devpostLink: "https://www.desmos.com/",
  },
  {
    name: "Refact.ai",
    description: "A coding assistant that suggests and edits code inside your editor",
    logo: "https://web-summit-avenger.imgix.net/production/logos/original/7a7b2abcb3b7e15a1c643880b90cc2beb1ab68be.png?ixlib=rb-3.4.0&auto=format&fit=fill&fill-color=white",
    mark: "/sponsors/refact-mark.svg",
    markFill: true,
    devpostLink: "https://refact.ai/?utm_source=megahack&utm_medium=website&utm_campaign=partnership",
  },
  {
    name: "Balsamiq",
    description: "A wireframing tool for sketching interfaces quickly",
    logo: "https://s3.amazonaws.com/challengepost/sponsors/logos/000/037/835/highres/balsamiq-1690452164916-2x.jpg",
    mark: "/sponsors/balsamiq-mark.svg",
    markFill: true,
    devpostLink: "https://balsamiq.com/",
  },
  {
    name: "CampusCrew",
    description: "A student podcast about careers and university life",
    logo: "https://s3.amazonaws.com/challengepost/sponsors/logos/000/037/497/highres/CampusCrew.png",
    mark: "/sponsors/campuscrew-mark.svg",
    markFill: true,
    devpostLink: "https://open.spotify.com/show/3XUlgjWF9rx9WwsLVRn32j?si=ff2b81eb52f44ff9",
  },
  {
    name: ".XYZ",
    description: "The registry behind .xyz domain names",
    logo: "https://s3.amazonaws.com/challengepost/sponsors/logos/000/037/636/highres/xyz-logo-color.png",
    mark: "/sponsors/xyz-mark.svg",
    markFill: true,
    devpostLink: "https://gen.xyz/",
  },
  {
    name: "Codecrafters.io",
    description: "Coding challenges where you rebuild tools like Git, Redis and Docker",
    logo: "/codecrafters.png",
    mark: "/codecrafters.png",
    markFill: true,
    devpostLink: "https://codecrafters.io/",
  },
]
