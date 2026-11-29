import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist on code4hope.net.",
  robots: { index: false, follow: true },
}

const LINKS = [
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/team", label: "Team" },
]

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto max-w-2xl px-4 text-center md:px-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-slate">404</p>
        <h1 className="mb-4 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mb-8 text-slate">
          The link may be old or mistyped. If you were looking for a hackathon, ImpactX&apos;27 runs
          online July 23-25, 2027.
        </p>
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">Go to the homepage</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/events?event=impactx-27">See ImpactX&apos;27</Link>
          </Button>
        </div>
        <nav aria-label="Other pages" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-slate underline-offset-4 hover:text-ink hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
