"use client"

import Image from "next/image"
import { MotionConfig, motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ORG } from "@/lib/seo"
import { cn, isRemoteImage } from "@/lib/utils" // lib/utils also defines globalThis.sponsors

const EASE = [0.22, 1, 0.36, 1] as const

const SPONSORSHIP_PACKET = "https://docs.code4hope.net/img/sponsorship_prospectus.pdf"

const NUMBER_WORDS = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
  "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty",
]

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"

const reveal = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.4, ease: EASE },
}

export default function SponsorsPage() {
  const sponsors = globalThis.sponsors ?? []
  const featured = sponsors.filter((sponsor) => sponsor.featured)
  const others = sponsors.filter((sponsor) => !sponsor.featured)
  const count = NUMBER_WORDS[sponsors.length] ?? String(sponsors.length)

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-screen flex-col">
        {/* Statement */}
        <motion.header
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="container mx-auto px-4 pb-16 pt-20 md:px-6 md:pb-20 md:pt-28"
        >
          <h1 className="mx-auto max-w-5xl text-pretty text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-5xl lg:text-6xl">
            Our sponsors.{" "}
            <span className="text-slate">
              {count} companies backed Code4Hope&rsquo;s <span className="whitespace-nowrap">2024–2025</span> hackathons and paid for the prizes and workshops.
            </span>
          </h1>
        </motion.header>

        {/* Featured sponsors */}
        <section aria-labelledby="featured-sponsors-heading" className="container mx-auto px-4 md:px-6">
          <h2 id="featured-sponsors-heading" className="sr-only">
            Main sponsors
          </h2>
          <motion.ul
            {...reveal}
            className="mx-auto grid max-w-5xl grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 sm:gap-y-10 md:gap-x-10 lg:grid-cols-6"
          >
            {featured.map((sponsor) => {
              const src = sponsor.featuredLogo ?? sponsor.logo
              return (
                <li key={sponsor.name}>
                  <a
                    href={sponsor.devpostLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn("group flex h-16 items-center justify-center overflow-hidden rounded-lg text-sm text-slate md:h-20", focusRing)}
                  >
                    <Image
                      src={src}
                      unoptimized={isRemoteImage(src)}
                      alt={sponsor.name}
                      width={200}
                      height={80}
                      className={cn(
                        "max-h-10 w-auto max-w-full object-contain opacity-70 mix-blend-multiply grayscale contrast-125 transition-opacity duration-150 group-hover:opacity-100 md:max-h-11",
                        sponsor.invertColors && "invert",
                      )}
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              )
            })}
          </motion.ul>
        </section>

        {/* Everyone else */}
        <section aria-labelledby="more-sponsors-heading" className="py-20 md:py-28">
          <div className="container mx-auto px-4 md:px-6">
            <h2 id="more-sponsors-heading" className="sr-only">
              More sponsors
            </h2>
            <motion.ul {...reveal} className="mx-auto max-w-5xl divide-y divide-hairline border-y border-hairline">
              {others.map((sponsor) => (
                <li key={sponsor.name}>
                  <a
                    href={sponsor.devpostLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "group flex flex-col gap-1 py-5 md:flex-row md:items-center md:justify-between md:gap-8",
                      focusRing,
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={cn(
                          "relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[10px]",
                          !sponsor.markFill && "border border-hairline bg-canvas p-2",
                        )}
                      >
                        <Image
                          src={sponsor.mark}
                          alt=""
                          width={40}
                          height={40}
                          className={cn("size-full", sponsor.markFill ? "object-cover" : "object-contain")}
                        />
                      </span>
                      <span className="font-medium text-ink">{sponsor.name}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-slate opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </span>
                    <span className="pl-[52px] text-pretty text-sm leading-relaxed text-slate md:max-w-md md:pl-0 md:text-right">
                      {sponsor.description}
                    </span>
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* Become a sponsor */}
        <section className="pb-20 md:pb-24">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              {...reveal}
              className="mx-auto flex max-w-5xl flex-col gap-6 rounded-3xl bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-12"
            >
              <div className="max-w-xl">
                <h2 className="mb-3 text-3xl font-semibold tracking-tight text-ink">Sponsor a hackathon</h2>
                <p className="text-pretty text-slate">
                  The 2024-2025 sponsorship packet has the details. Code4Hope is fiscally sponsored by{" "}
                  {ORG.fiscalSponsor}. Questions go to{" "}
                  <a
                    href={`mailto:${ORG.email}`}
                    className="rounded-sm text-ink underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"
                  >
                    {ORG.email}
                  </a>
                  .
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
                <Button asChild size="lg" className="transition-[background-color,transform] active:scale-[0.96]">
                  <a href={SPONSORSHIP_PACKET} target="_blank" rel="noopener noreferrer">
                    Sponsorship packet (PDF)
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="transition-[background-color,transform] active:scale-[0.96]"
                >
                  <a href={`mailto:${ORG.email}`}>Email us</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </MotionConfig>
  )
}
