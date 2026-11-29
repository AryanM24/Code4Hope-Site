import type React from "react"
import type { Metadata, Viewport } from "next"
import "@/app/globals.css"
import { DM_Sans } from "next/font/google"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import SmoothScroll from "@/components/smooth-scroll"
import { OG_IMAGE, SITE_URL, eventsJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo"

// DM Sans as one variable-weight file (~37KB woff2, Latin only) covers every
// weight the site uses (400/500/600/700) in a single request; separate static
// weights would be four files and more bytes. It is preloaded, text paints
// straight away in a metric-matched fallback (adjustFontFallback) and swaps in
// without shifting the layout.
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
})

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Code4Hope | Student-Run Nonprofit Hackathons for Charitable Causes",
    template: "%s | Code4Hope",
  },
  description:
    "Student-run nonprofit running hackathons for high school students, fiscally sponsored by Hack Club, a 501(c)(3). Next up: ImpactX'27, online, July 23-25, 2027.",
  applicationName: "Code4Hope",
  keywords: [
    "Code4Hope",
    "high school hackathon",
    "student hackathon",
    "hackathon for teens",
    "ImpactX hackathon",
    "nonprofit hackathon",
    "virtual hackathon for high school students",
    "coding competition for teenagers",
    "STEM nonprofit",
    "hackathon sponsorship",
    "Hack Club fiscal sponsorship",
    "start a Code4Hope chapter",
    "student nonprofit chapter",
    "start a hackathon club",
  ],
  authors: [{ name: "Code4Hope", url: SITE_URL }],
  creator: "Code4Hope",
  publisher: "Code4Hope",
  category: "Nonprofit",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Code4Hope",
    title: "Code4Hope | Student-Run Nonprofit Hackathons for Charitable Causes",
    description:
      "A student-run nonprofit hosting hackathons for high school students. Fiscally sponsored by The Hack Foundation (Hack Club), a 501(c)(3). Next up: ImpactX'27, online, July 23-25, 2027.",
    url: "/",
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@code4hope_",
    creator: "@code4hope_",
    title: "Code4Hope | Student-Run Nonprofit Hackathons",
    description:
      "A student-run nonprofit hosting hackathons for high school students. Next up: ImpactX'27, online, July 23-25, 2027.",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    shortcut: "/favicon.ico",
    apple: "/c4hlogo.png",
  },
  formatDetection: { telephone: false },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Machine-readable summary of the organisation for search engines and
            AI agents. A longer prose version lives at /llms.txt. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {/* Event graph. Rendered site-wide from the root head because a
            <script> emitted by a nested layout only reaches the RSC payload,
            not the served HTML, so crawlers would never see it. Each Event
            carries its own canonical /events URL. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }}
        />
      </head>
      <body className={`${dmSans.className} ${dmSans.variable} min-h-screen flex flex-col dynamic-bg`}>
        <SmoothScroll />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
