/**
 * Public routes, used for the sitemap, the route list in llms.txt and the e2e smoke tests.
 *
 * `lastModified` is the date the page's content last changed in a way worth
 * recrawling. Bump it by hand when you edit a page; it is deliberately not
 * `new Date()`, which would tell crawlers every page changed on every deploy.
 */
export const ROUTES = [
  { path: "/", changeFrequency: "weekly", priority: 1.0, title: "Home", description: "overview, upcoming events, sponsors, photos.", lastModified: "2026-11-29" },
  { path: "/about", changeFrequency: "monthly", priority: 0.8, title: "About", description: "mission and the founding timeline.", lastModified: "2026-11-29" },
  { path: "/events", changeFrequency: "weekly", priority: 0.9, title: "Events", description: "every hackathon with dates, prizes, sponsors, judges, and FAQs.", lastModified: "2026-11-29" },
  { path: "/team", changeFrequency: "monthly", priority: 0.7, title: "Team", description: "the student executive board, directors and chapter leads.", lastModified: "2026-11-30" },
  { path: "/chapters", changeFrequency: "monthly", priority: 0.7, title: "Chapters", description: "current chapters and how to start one.", lastModified: "2026-11-30" },
  { path: "/gallery", changeFrequency: "monthly", priority: 0.6, title: "Gallery", description: "photos from hackathons and workshops.", lastModified: "2026-11-29" },
  { path: "/sponsors", changeFrequency: "monthly", priority: 0.7, title: "Sponsors", description: "current sponsors and how to become one.", lastModified: "2026-11-29" },
  { path: "/legal", changeFrequency: "yearly", priority: 0.3, title: "Privacy Policy", description: "privacy policy, terms and code of conduct.", lastModified: "2026-11-29" },
] as const
