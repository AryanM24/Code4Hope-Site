'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { cn, isRemoteImage } from '@/lib/utils'

export interface Winner {
  id: number
  name: string
  projectName: string
  event: string
  year: string
  awardName: string
  description: string
  image: string
  devpostLink?: string
}

interface WinnersSliderProps {
  winners: Winner[]
  className?: string
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const

// 1 card on phones, 2 on tablets, 3 on desktop (Tailwind md / lg).
function itemsForWidth(width: number) {
  if (width < 768) return 1
  if (width < 1024) return 2
  return 3
}

function WinnerCard({ winner }: { winner: Winner }) {
  const [imageFailed, setImageFailed] = useState(false)
  const hasLink = Boolean(winner.devpostLink && winner.devpostLink !== '#')

  return (
    <article className="flex h-full flex-col rounded-2xl border border-hairline bg-canvas p-4">
      <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-lg bg-surface outline outline-1 -outline-offset-1 outline-black/10">
        {winner.image && !imageFailed ? (
          <Image
            src={winner.image}
            unoptimized={isRemoteImage(winner.image)}
            alt={`${winner.projectName} project screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-slate">No image</div>
        )}
      </div>

      <div className="flex flex-grow flex-col">
        {winner.awardName && <p className="text-sm font-medium text-brand-blue-deep">{winner.awardName}</p>}
        <h3 className="mt-1 text-lg font-semibold text-ink">{winner.projectName}</h3>
        <dl className="mt-2 space-y-1 text-sm text-slate">
          <div className="flex gap-1">
            <dt>Team:</dt>
            <dd className="text-ink">{winner.name}</dd>
          </div>
          <div className="flex gap-1">
            <dt>Event:</dt>
            <dd className="text-ink">
              {winner.event} ({winner.year})
            </dd>
          </div>
        </dl>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate">{winner.description}</p>

        <div className="mt-auto pt-4">
          {hasLink ? (
            <Button variant="secondary" size="sm" className="w-full" asChild>
              <a href={winner.devpostLink} target="_blank" rel="noopener noreferrer">
                View project<span className="sr-only"> {winner.projectName} (opens in a new tab)</span>
                <ExternalLink aria-hidden strokeWidth={1.5} />
              </a>
            </Button>
          ) : (
            <Button variant="secondary" size="sm" className="w-full" disabled>
              Project link coming soon
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}

export function WinnersSliderClean({ winners, className }: WinnersSliderProps) {
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(3)

  useEffect(() => {
    const update = () => setItemsPerPage(itemsForWidth(window.innerWidth))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const totalPages = Math.max(1, Math.ceil(winners.length / itemsPerPage))
  const currentPage = Math.min(page, totalPages - 1)

  if (!winners || winners.length === 0) {
    return <p className="py-8 text-center text-slate">No past winners to show yet.</p>
  }

  const goTo = (next: number) => {
    setDirection(next > currentPage ? 1 : -1)
    setPage((next + totalPages) % totalPages)
  }

  const start = currentPage * itemsPerPage
  const visible = winners.slice(start, start + itemsPerPage)

  const arrowClass =
    'flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-colors duration-150 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep disabled:opacity-40'

  return (
    <MotionConfig reducedMotion="user">
      <section aria-roledescription="carousel" aria-label="Past winners" className={cn('mx-auto w-full max-w-6xl', className)}>
        <div className="relative overflow-hidden">
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.ul
              key={`${currentPage}-${itemsPerPage}`}
              custom={direction}
              initial={{ opacity: 0, x: direction * 8 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.25, ease: EASE_OUT } }}
              exit={{ opacity: 0, x: direction * -8, transition: { duration: 0.15, ease: EASE_OUT } }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              aria-live="polite"
            >
              {visible.map((winner) => (
                <li key={winner.id}>
                  <WinnerCard winner={winner} />
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-center gap-4">
            <button type="button" onClick={() => goTo(currentPage - 1)} className={arrowClass} aria-label="Previous winners">
              <ChevronLeft aria-hidden className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => index !== currentPage && goTo(index)}
                  aria-label={`Show page ${index + 1} of ${totalPages}`}
                  aria-current={index === currentPage ? 'true' : undefined}
                  className="group flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep"
                >
                  <span
                    className={cn(
                      'h-2 w-2 rounded-full transition-colors duration-150',
                      index === currentPage ? 'bg-primary' : 'bg-hairline group-hover:bg-stone',
                    )}
                  />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => goTo(currentPage + 1)} className={arrowClass} aria-label="Next winners">
              <ChevronRight aria-hidden className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </section>
    </MotionConfig>
  )
}
