import Link from "next/link"
import Image from "next/image"
import type React from "react"
import { ORG } from "@/lib/seo"
import { ExternalLink } from "@/components/external-link"

type FooterLink = { label: string; href: string; external?: boolean }

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Events",
    links: [
      { label: "Upcoming events", href: "/events" },
      { label: "Gallery", href: "/gallery" },
      { label: "Blog", href: "https://blogs.code4hope.net/", external: true },
      { label: "Docs", href: "https://docs.code4hope.net/", external: true },
    ],
  },
  {
    title: "Organization",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our team", href: "/team" },
      { label: "Chapters", href: "/chapters" },
      { label: "Become a sponsor", href: "/sponsors" },
      { label: "Contact", href: "mailto:events@code4hope.net" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Legal policies", href: "/legal" },
      { label: "Privacy policy", href: "/legal#privacy" },
      { label: "Terms of service", href: "/legal#terms" },
    ],
  },
]

const outlineIcon = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...outlineIcon} {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...outlineIcon} {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.10z" />
    </svg>
  )
}

function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function GitHubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...outlineIcon} {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

const socialIcons = { Instagram: InstagramIcon, LinkedIn: LinkedInIcon, TikTok: TikTokIcon, X: XIcon, GitHub: GitHubIcon }

const linkClass =
  "rounded-sm text-sm text-inverse-muted transition-colors duration-150 hover:text-inverse focus-visible:text-inverse"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-24 bg-ink py-16 text-inverse">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="space-y-6 md:col-span-5">
            <Image
              src="/c4hlogo.png"
              alt="Code4Hope"
              width={56}
              height={56}
              className="h-14 w-14 rounded-2xl"
            />
            <p className="max-w-sm text-sm leading-6 text-inverse-muted">
              A student-run nonprofit that runs hackathons for high school students. Fiscally
              sponsored by The Hack Foundation (Hack Club), a 501(c)(3) nonprofit.
            </p>

            <ul className="-ml-2 flex items-center gap-1">
              {ORG.socials.map(({ name, url }) => {
                const Icon = socialIcons[name]
                return (
                  <li key={url}>
                    <ExternalLink
                      href={url}
                      aria-label={`${ORG.name} on ${name}`}
                      className="grid h-10 w-10 place-items-center rounded-full text-inverse-muted transition-colors duration-150 hover:bg-inverse-subtle hover:text-inverse"
                    >
                      <Icon className="h-5 w-5" />
                    </ExternalLink>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-semibold text-inverse">{column.title}</h2>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.external || link.href.startsWith("mailto:") ? (
                        <a
                          href={link.href}
                          className={linkClass}
                          {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className={linkClass}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-inverse-subtle pt-8 text-sm text-inverse-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="text-inverse-muted">© {year} Code4Hope. All rights reserved.</p>
          <p className="text-inverse-muted">Run by students, for students.</p>
        </div>
      </div>
    </footer>
  )
}
