"use client"

import Image from "next/image"
import { MotionConfig, motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { SponsorSlider } from "@/components/sponsor-slider"
import { Button } from "@/components/ui/button"
import { ORG } from "@/lib/seo"
import { cn, isRemoteImage } from "@/lib/utils" // lib/utils also defines globalThis.sponsors

const EASE = [0.22, 1, 0.36, 1] as const

const SPONSORSHIP_PACKET = "https://docs.code4hope.net/img/sponsorship_prospectus.pdf"

const reveal = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.4, ease: EASE },
}

export default function SponsorsPage() {
  const sponsors = globalThis.sponsors ?? []

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-screen flex-col">
        {/* Page header */}
        <motion.header
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="container mx-auto px-4 pb-12 pt-20 text-center md:px-6 md:pb-16 md:pt-24"
        >
          <p className="mb-4 text-sm font-medium text-brand-blue-deep">Sponsors</p>
          <h1 className="mb-6 text-balance text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
            Our sponsors
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-slate">
            Sponsors fund the prizes and workshops at our hackathons. These {sponsors.length} companies backed our
            2024-2025 events.
          </p>
        </motion.header>

        {/* Featured sponsor */}
        <section aria-label="Sponsor details" className="container mx-auto px-4 md:px-6">
          <motion.div {...reveal}>
            <SponsorSlider sponsors={sponsors} />
          </motion.div>
        </section>

        {/* All sponsors */}
        <section aria-labelledby="all-sponsors-heading" className="py-20 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-5xl">
              <motion.h2
                {...reveal}
                id="all-sponsors-heading"
                className="mb-6 text-2xl font-semibold tracking-tight text-ink md:mb-8"
              >
                Every 2024-2025 sponsor
              </motion.h2>
              <motion.ul {...reveal} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {sponsors.map((sponsor) => (
                  <li key={sponsor.name}>
                    <a
                      href={sponsor.devpostLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "group flex h-full flex-col gap-3 rounded-2xl border border-hairline bg-canvas p-2 transition-colors duration-150 hover:bg-surface",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2",
                      )}
                    >
                      <span className="flex aspect-[3/2] items-center justify-center rounded-lg bg-surface p-4">
                        <Image
                          src={sponsor.logo}
                          unoptimized={isRemoteImage(sponsor.logo)}
                          alt=""
                          width={200}
                          height={133}
                          className={cn("h-full w-full object-contain", sponsor.invertColors && "invert")}
                        />
                      </span>
                      <span className="flex items-center justify-between gap-2 px-2 pb-1 text-sm font-medium text-ink">
                        {sponsor.name}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-slate transition-colors duration-150 group-hover:text-ink"
                        />
                        <span className="sr-only">(opens in a new tab)</span>
                      </span>
                    </a>
                  </li>
                ))}
              </motion.ul>
            </div>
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
