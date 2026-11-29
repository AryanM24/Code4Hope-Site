"use client"

import { useState, type KeyboardEvent } from "react"
import Image from "next/image"
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react"
import { AnimatePresence, MotionConfig, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { cn, isRemoteImage } from "@/lib/utils"

export interface Sponsor {
  name: string
  description: string
  logo: string
  devpostLink: string
  invertColors?: boolean
}

interface SponsorSliderProps {
  sponsors: Sponsor[]
  /** Index to show first. */
  initialIndex?: number
}

const EASE = [0.22, 1, 0.36, 1] as const

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"

const navButton = cn(
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-canvas text-ink",
  "transition-[background-color,transform] duration-150 hover:bg-surface active:scale-[0.96]",
  focusRing,
)

export function SponsorSlider({ sponsors, initialIndex = 0 }: SponsorSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)

  if (sponsors.length === 0) return null

  const sponsor = sponsors[currentIndex]
  const go = (delta: number) => setCurrentIndex((index) => (index + delta + sponsors.length) % sponsors.length)

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      go(-1)
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      go(1)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Sponsors"
        onKeyDown={onKeyDown}
        className="mx-auto w-full max-w-5xl"
      >
        <div
          aria-live="polite"
          className="overflow-hidden rounded-3xl border border-hairline bg-card p-3 shadow-subtle"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={sponsor.name}
              role="group"
              aria-roledescription="slide"
              aria-label={`${currentIndex + 1} of ${sponsors.length}: ${sponsor.name}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } }}
              exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE } }}
              className="grid items-center gap-3 md:grid-cols-2"
            >
              <div className="flex aspect-[16/9] items-center justify-center rounded-lg bg-surface p-8 md:aspect-square md:p-12">
                <Image
                  src={sponsor.logo}
                  unoptimized={isRemoteImage(sponsor.logo)}
                  alt={`${sponsor.name} logo`}
                  width={400}
                  height={400}
                  className={cn(
                    "h-full max-h-[240px] w-full object-contain",
                    sponsor.invertColors && "invert",
                    sponsor.name === "YRI Fellowship" && "scale-125",
                  )}
                />
              </div>
              <div className="flex flex-col gap-4 p-5 md:p-8">
                <h3 className="text-2xl font-semibold tracking-tight text-card-foreground md:text-3xl">
                  {sponsor.name}
                </h3>
                <p className="text-pretty leading-relaxed text-slate md:text-lg">{sponsor.description}</p>
                <Button asChild size="lg" className="mt-2 w-full transition-[background-color,transform] active:scale-[0.96] sm:w-fit">
                  <a href={sponsor.devpostLink} target="_blank" rel="noopener noreferrer">
                    Visit {sponsor.name}
                    <ArrowUpRight aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <button type="button" onClick={() => go(-1)} className={navButton} aria-label="Previous sponsor">
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div className="flex flex-wrap items-center justify-center">
            {sponsors.map((item, index) => {
              const selected = index === currentIndex
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Show ${item.name}`}
                  aria-current={selected ? "true" : undefined}
                  className={cn("group flex h-6 items-center justify-center px-1", focusRing, "rounded-full")}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-2 w-2 rounded-full transition-colors duration-150",
                      selected ? "bg-ink" : "bg-hairline group-hover:bg-stone",
                    )}
                  />
                </button>
              )
            })}
          </div>

          <button type="button" onClick={() => go(1)} className={navButton} aria-label="Next sponsor">
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-center text-sm tabular-nums text-slate" aria-hidden="true">
          {currentIndex + 1} / {sponsors.length}
        </p>
      </div>
    </MotionConfig>
  )
}
