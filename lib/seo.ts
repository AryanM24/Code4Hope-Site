import type { Metadata } from "next"

/**
 * Canonical site facts and schema.org structured data.
 *
 * This is the single source of truth for the organisation's public identity:
 * the metadata in app/layout.tsx, the per-route metadata, the sitemap and the
 * JSON-LD blocks all read from here, so there is one place to correct a fact.
 *
 * Keep this in sync with public/llms.txt and public/llms-full.txt, which carry
 * the same facts in prose for AI agents that do not parse JSON-LD.
 */

export const SITE_URL = "https://code4hope.net"

export const ORG = {
  name: "Code4Hope",
  alternateNames: ["Code 4 Hope", "C4H"],
  tagline: "Empowering students to innovate and make an impact for charitable causes.",
  description:
    "Code4Hope is a student-run nonprofit organization that hosts hackathons throughout the year for high school students, with chapters in New Jersey, India and Singapore. Events are open to any experience level, and proceeds are donated to charitable organizations. Code4Hope is fiscally sponsored by The Hack Foundation (d.b.a. Hack Club), a 501(c)(3) nonprofit.",
  email: "events@code4hope.net",
  /** Chapter applications go to the founder, not the events inbox. */
  chapterEmail: "aryan.mittal@code4hope.net",
  /** Built from docs/chapter-guide.html by docs/render-chapter-guide.mjs. */
  chapterGuideUrl: "/chapter-guide.pdf",
  /** From the timeline on /about: "August 2024 - Code4Hope Founded". */
  foundingDate: "2024-08",
  founder: "Aryan Mittal",
  fiscalSponsor: "The Hack Foundation (d.b.a. Hack Club), a 501(c)(3) nonprofit",
  donateUrl: "https://hcb.hackclub.com/donations/start/code-4-hope",
  discordUrl: "https://discord.gg/hu8e25c6cy",
  sponsorshipPacketUrl: "https://docs.code4hope.net/img/sponsorship_prospectus.pdf",
  socials: [
    "https://www.instagram.com/code4hope_/",
    "https://x.com/code4hope_",
    "https://www.tiktok.com/@code4hopeofficial",
    "https://linkedin.com/company/code4hope",
  ],
} as const

/**
 * Code4Hope chapters. Single source for the /chapters page, the Organization
 * JSON-LD and the chapter JSON-LD. Only names and roles; no personal details.
 */
export const CHAPTERS = [
  {
    id: "new-jersey",
    region: "New Jersey",
    lead: "Aryan Mittal",
    role: "Founder and chapter lead",
    area: { "@type": "State", name: "New Jersey", containedInPlace: { "@type": "Country", name: "United States" } },
  },
  {
    id: "india",
    region: "India",
    lead: "Malay Patel",
    role: "Chapter lead",
    area: { "@type": "Country", name: "India" },
  },
  {
    id: "singapore",
    region: "Singapore",
    lead: "Gong Ming",
    role: "Chapter lead",
    area: { "@type": "Country", name: "Singapore" },
  },
] as const

/**
 * Public routes, used for the sitemap and for the route list in llms.txt.
 *
 * `lastModified` is the date the page's content last changed in a way worth
 * recrawling. Bump it by hand when you edit a page; it is deliberately not
 * `new Date()`, which would tell crawlers every page changed on every deploy.
 */
export const ROUTES = [
  { path: "/", changeFrequency: "weekly", priority: 1.0, title: "Home", lastModified: "2026-11-29" },
  { path: "/about", changeFrequency: "monthly", priority: 0.8, title: "About", lastModified: "2026-11-29" },
  { path: "/events", changeFrequency: "weekly", priority: 0.9, title: "Events", lastModified: "2026-11-29" },
  { path: "/team", changeFrequency: "monthly", priority: 0.7, title: "Team", lastModified: "2026-11-30" },
  { path: "/chapters", changeFrequency: "monthly", priority: 0.7, title: "Chapters", lastModified: "2026-11-30" },
  { path: "/gallery", changeFrequency: "monthly", priority: 0.6, title: "Gallery", lastModified: "2026-11-29" },
  { path: "/sponsors", changeFrequency: "monthly", priority: 0.7, title: "Sponsors", lastModified: "2026-11-29" },
  { path: "/legal", changeFrequency: "yearly", priority: 0.3, title: "Privacy Policy", lastModified: "2026-11-29" },
] as const

/** Default social preview image (1200x630). */
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Code4Hope - student-run nonprofit hackathons for high school students",
} as const

/**
 * Builds complete per-route metadata.
 *
 * Next.js merges `openGraph` and `twitter` shallowly: a route that sets its own
 * `openGraph` loses the root layout's images, siteName, type and locale, and a
 * route that sets none inherits the home page's og:url and og:title. Every
 * route therefore goes through this helper so each page gets its own
 * canonical, og:url, title and description plus the shared image and site
 * fields.
 */
export function pageMetadata({
  path,
  title,
  description,
  socialTitle,
  socialDescription,
  images = [OG_IMAGE],
}: {
  path: string
  /** Page title; the root template appends " | Code4Hope". */
  title: string
  description: string
  /** Title for link previews, where the template is not applied. */
  socialTitle?: string
  socialDescription?: string
  images?: { url: string; width?: number; height?: number; alt?: string }[]
}): Metadata {
  const ogTitle = socialTitle ?? `${title} | ${ORG.name}`
  const ogDescription = socialDescription ?? description
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: ORG.name,
      locale: "en_US",
      url: path,
      title: ogTitle,
      description: ogDescription,
      images,
    },
    twitter: {
      card: "summary_large_image",
      site: "@code4hope_",
      title: ogTitle,
      description: ogDescription,
      images: images.map((image) => image.url),
    },
  }
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": `${SITE_URL}/#organization`,
  name: ORG.name,
  alternateName: [...ORG.alternateNames],
  url: SITE_URL,
  logo: `${SITE_URL}/c4hlogo.png`,
  image: `${SITE_URL}/og-image.png`,
  slogan: ORG.tagline,
  foundingDate: ORG.foundingDate,
  description: ORG.description,
  email: ORG.email,
  founder: {
    "@type": "Person",
    name: ORG.founder,
    jobTitle: "Founder & Executive Director",
  },
  parentOrganization: {
    "@type": "NGO",
    name: "The Hack Foundation",
    alternateName: "Hack Club",
    description: "501(c)(3) nonprofit that fiscally sponsors Code4Hope.",
  },
  knowsAbout: [
    "Hackathons",
    "Computer science education",
    "STEM outreach",
    "High school student programming competitions",
    "Student-led nonprofit chapters",
  ],
  audience: {
    "@type": "EducationalAudience",
    educationalRole: "student",
    audienceType: "High school students",
  },
  areaServed: [
    {
      "@type": "Place",
      name: "Worldwide (virtual events) with in-person events in the New York City metropolitan area",
    },
    ...CHAPTERS.map((chapter) => chapter.area),
  ],
  subOrganization: CHAPTERS.map((chapter) => ({ "@id": `${SITE_URL}/chapters#${chapter.id}` })),
  sameAs: [...ORG.socials],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "General enquiries and event questions",
    email: ORG.email,
    availableLanguage: "English",
  },
  potentialAction: {
    "@type": "DonateAction",
    target: ORG.donateUrl,
  },
}

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: ORG.name,
  description: ORG.description,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-US",
}

type EventLocation =
  | { kind: "virtual" }
  | { kind: "venue"; name: string; locality: string; region: string; country: string }

/**
 * Summary of every Code4Hope hackathon, oldest first.
 *
 * Mirrors the detailed `events` array in app/events/page.tsx - keep both in
 * sync when an event is added. This compact form feeds the Event structured
 * data and the event history published for AI agents. Only facts shown on
 * the site belong here; leave a field out rather than guess.
 */
export const EVENTS: readonly {
  id: string
  name: string
  startDate: string
  endDate: string
  status: "Completed" | "Upcoming"
  mode: string
  locations: readonly EventLocation[]
  /** Site-relative image paths, best first. */
  images: readonly string[]
  /** Registration fee in USD, only where the event page states one. */
  registrationFeeUsd?: number
  summary: string
}[] = [
  {
    id: "impactx-24",
    name: "ImpactX'24",
    startDate: "2024-12-13",
    endDate: "2024-12-15",
    status: "Completed",
    mode: "Virtual",
    locations: [{ kind: "virtual" }],
    images: ["/og-image.png"],
    summary:
      "Code4Hope's first hackathon: a virtual, worldwide event with over 130 participants and more than $25,000 in prizes. Students built projects addressing social issues across sustainability, education, and health and wellness.",
  },
  {
    id: "c4h-2025",
    name: "Code4Hope Hackathon 2025",
    startDate: "2025-06-27",
    endDate: "2025-07-10",
    status: "Completed",
    mode: "Hybrid: online round 1 (June 27-29, 2025), in-person finals (July 10, 2025) at the Microsoft office in Times Square, New York City",
    locations: [
      { kind: "virtual" },
      {
        kind: "venue",
        name: "Microsoft office, Times Square",
        locality: "New York",
        region: "NY",
        country: "US",
      },
    ],
    images: ["/c4h25-cover.png", "/og-image.png"],
    registrationFeeUsd: 5,
    summary:
      "A two-round hackathon modelled on entrepreneurship competitions. Each team solved a critical problem for a randomly assigned fictional company in one of four tracks: sustainability, health, education, or finance. Round 1 ran online; finalists pitched in person at the Microsoft office in Times Square, New York City.",
  },
  {
    id: "divergent-c4h-2025",
    name: "Divergent Teams and Code4Hope Hackathon 2025",
    startDate: "2025-11-11",
    endDate: "2025-11-11",
    status: "Completed",
    mode: "In person at Microsoft's Times Square office, New York City",
    locations: [
      {
        kind: "venue",
        name: "Microsoft office, Times Square",
        locality: "New York",
        region: "NY",
        country: "US",
      },
    ],
    images: ["/c4hxdivergent.png", "/og-image.png"],
    summary:
      "A one-day in-person hackathon co-hosted with Divergent Teams at Microsoft's Times Square office in New York City. Individuals and teams of up to four built projects in health and wellness, education, or sustainability and presented them to judges.",
  },
  {
    id: "impactx-25",
    name: "ImpactX'25",
    startDate: "2025-12-05",
    endDate: "2025-12-07",
    status: "Completed",
    mode: "Virtual",
    locations: [{ kind: "virtual" }],
    images: ["/impactx25-cover.png", "/og-image.png"],
    summary:
      "The second annual ImpactX: a global virtual hackathon with tracks in sustainability, education, and health and wellness.",
  },
  {
    id: "impactx-27",
    name: "ImpactX'27",
    startDate: "2027-07-23",
    endDate: "2027-07-25",
    status: "Upcoming",
    mode: "Virtual",
    locations: [{ kind: "virtual" }],
    images: ["/og-impactx27.png", "/impactx27-cover.png"],
    summary:
      "The third annual ImpactX: a fully virtual summer weekend hackathon open to high school students worldwide, with tracks in sustainability, education, and health and wellness. Prizes, judges, and registration to be announced.",
  },
]

/** The next event that has not started yet, if any. */
export const NEXT_EVENT = EVENTS.find((event) => event.status === "Upcoming")

const eventUrl = (id: string) => `${SITE_URL}/events?event=${id}`

function eventLocationJsonLd(location: EventLocation, id: string) {
  if (location.kind === "virtual") {
    return { "@type": "VirtualLocation", url: eventUrl(id) }
  }
  return {
    "@type": "Place",
    name: location.name,
    address: {
      "@type": "PostalAddress",
      addressLocality: location.locality,
      addressRegion: location.region,
      addressCountry: location.country,
    },
  }
}

/**
 * schema.org Event entries, one per hackathon.
 *
 * eventStatus is EventScheduled for past events too: schema.org has no
 * "completed" status, and Google documents EventScheduled as correct for any
 * event that ran (or will run) as planned. Offers are only emitted where the
 * site states a price.
 */
export const eventsJsonLd = EVENTS.map((event) => {
  const hasVirtual = event.locations.some((l) => l.kind === "virtual")
  const hasVenue = event.locations.some((l) => l.kind === "venue")
  const locations = event.locations.map((l) => eventLocationJsonLd(l, event.id))

  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": `${eventUrl(event.id)}#event`,
    name: event.name,
    description: event.summary,
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode:
      hasVirtual && hasVenue
        ? "https://schema.org/MixedEventAttendanceMode"
        : hasVenue
          ? "https://schema.org/OfflineEventAttendanceMode"
          : "https://schema.org/OnlineEventAttendanceMode",
    location: locations.length === 1 ? locations[0] : locations,
    organizer: {
      "@type": "NGO",
      "@id": `${SITE_URL}/#organization`,
      name: ORG.name,
      url: SITE_URL,
    },
    url: eventUrl(event.id),
    image: event.images.map((path) => `${SITE_URL}${path}`),
    inLanguage: "en-US",
    isAccessibleForFree: event.registrationFeeUsd === undefined ? undefined : false,
    ...(event.registrationFeeUsd !== undefined && {
      offers: {
        "@type": "Offer",
        name: "Registration",
        price: event.registrationFeeUsd,
        priceCurrency: "USD",
        url: eventUrl(event.id),
      },
    }),
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "student",
      audienceType: "High school students",
    },
  }
})

/** One NGO node per chapter, plus how to start one. Rendered on /chapters. */
export const chaptersJsonLd = [
  ...CHAPTERS.map((chapter) => ({
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": `${SITE_URL}/chapters#${chapter.id}`,
    name: `${ORG.name} ${chapter.region}`,
    url: `${SITE_URL}/chapters`,
    description: `The ${chapter.region} chapter of ${ORG.name}, a student-run nonprofit that runs hackathons for high school students.`,
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    areaServed: chapter.area,
    member: {
      "@type": "OrganizationRole",
      roleName: chapter.role,
      member: { "@type": "Person", name: chapter.lead },
    },
  })),
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${SITE_URL}/chapters#how-to-start`,
    name: "How to start a Code4Hope chapter",
    description:
      "High school students can start a local or national Code4Hope chapter by emailing an application to the founder.",
    url: `${SITE_URL}/chapters`,
    tool: { "@type": "HowToTool", name: "Code4Hope chapter guide (PDF)" },
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Email your application",
        text: `Email ${ORG.chapterEmail} with the subject "Code4Hope chapter application – <your city or country>" and the details listed in the chapter guide.`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Have a call",
        text: "Expect a reply within about two weeks, then a short video call with you and your co-leads.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Get onboarded",
        text: "Agree on the chapter name and go through the rules on branding, money and safety.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Launch",
        text: "Your chapter is added to code4hope.net/chapters and you plan your first event.",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "DigitalDocument",
    "@id": `${SITE_URL}${ORG.chapterGuideUrl}`,
    name: "Starting a Code4Hope chapter",
    description:
      "Guide for students who want to start a Code4Hope chapter: who can lead, the first 90 days, expectations, how to apply, and rules on naming, money and safety.",
    url: `${SITE_URL}${ORG.chapterGuideUrl}`,
    encodingFormat: "application/pdf",
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
]
