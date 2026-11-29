// Every sponsor, in display order. Read by the home page logo strip and /sponsors.
// Logos live in public/ so next/image can optimize them and serve them from our
// own origin.
export type SponsorEntry = {
  name: string
  /** One plain sentence about what the company does. No trailing period. */
  description: string
  /** Full logo (usually with wordmark). Used by the home page carousel. */
  logo: string
  /** Tighter or transparent version of the logo for the featured row on /sponsors. */
  featuredLogo?: string
  /** Square, icon-only brand mark, in full color. */
  mark: string
  /** The mark is its own app-icon tile and fills the frame instead of sitting inset. */
  markFill?: boolean
  /** Shown in the featured row at the top of /sponsors. */
  featured?: boolean
  devpostLink: string
  invertColors?: boolean
}

// Featured: Drift, plus the five that backed specific events (Gradescout, Nord Security
// and Flatlogic for Code4Hope Hackathon 2025, AidSnap for ImpactX'25) or sit at the top of
// the list (Koda Finance).
export const sponsors: SponsorEntry[] = [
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
    logo: "/sponsors/gradescout-logo.png",
    mark: "/sponsors/gradescout-mark.png",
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
    logo: "/sponsors/flatlogic-logo.png",
    featuredLogo: "/sponsors/flatlogic.png",
    mark: "/sponsors/flatlogic-mark.svg",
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
    logo: "/sponsors/nordpass-logo.webp",
    mark: "/sponsors/nordpass-mark.png",
    devpostLink: "https://nordpass.com/",
  },
  {
    name: "Incogni",
    description: "Asks data brokers to remove your personal information",
    logo: "/sponsors/incogni-logo.png",
    mark: "/sponsors/incogni-mark.svg",
    devpostLink: "https://incogni.com/",
  },
  {
    name: "Saily",
    description: "A travel eSIM app from Nord Security",
    logo: "/sponsors/saily-logo.png",
    mark: "/sponsors/saily-mark.png",
    markFill: true,
    devpostLink: "https://saily.com/",
  },
  {
    name: "Desmos",
    description: "Free graphing and scientific calculators for students and teachers",
    logo: "/sponsors/desmos-logo.jpg",
    mark: "/sponsors/desmos-mark.png",
    markFill: true,
    devpostLink: "https://www.desmos.com/",
  },
  {
    name: "Refact.ai",
    description: "A coding assistant that suggests and edits code inside your editor",
    logo: "/sponsors/refact-logo.png",
    mark: "/sponsors/refact-mark.png",
    markFill: true,
    devpostLink: "https://refact.ai/?utm_source=megahack&utm_medium=website&utm_campaign=partnership",
  },
  {
    name: "Balsamiq",
    description: "A wireframing tool for sketching interfaces quickly",
    logo: "/sponsors/balsamiq-logo.jpg",
    mark: "/sponsors/balsamiq-mark.svg",
    devpostLink: "https://balsamiq.com/",
  },
  {
    name: "CampusCrew",
    description: "A student podcast about careers and university life",
    logo: "/sponsors/campuscrew-logo.png",
    mark: "/sponsors/campuscrew-mark.png",
    devpostLink: "https://open.spotify.com/show/3XUlgjWF9rx9WwsLVRn32j?si=ff2b81eb52f44ff9",
  },
  {
    name: ".XYZ",
    description: "The registry behind .xyz domain names",
    logo: "/sponsors/xyz-logo.png",
    mark: "/sponsors/xyz-mark.png",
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
