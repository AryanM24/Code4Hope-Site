"use client"

import { useEffect, useId, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence, MotionConfig } from "framer-motion"
import { ChevronLeft, ChevronRight, LayoutGrid, List, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Motion tokens shared by everything on this page.
const EASE_OUT = [0.22, 1, 0.36, 1] as const

type GalleryImage = {
  id: number
  src: string
  alt: string
  category: "hackathon" | "workshop" | "community"
  description: string
  date: string
}

const rawGalleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "/c4h@hackjps25/c4h@hackjps1.jpeg",
    alt: "Code4Hope workshop at HackJPS",
    category: "workshop",
    description:
      "At HackJPS, the annual hackathon run by JPS Robotics Team 2554, we gave a 30-minute talk on turning a hackathon project into a real startup. We walked through validating an idea, building an MVP, and pitching to investors, along with practical ways to find target users, collect feedback, and use free tools to grow an early product. We used examples of ventures started by high schoolers, pointed out the mistakes that tend to sink them, and encouraged everyone to keep working on their projects after the weekend.",
    date: "June 15, 2025",
  },
  {
    id: 2,
    src: "/c4h@c4h.JPG",
    alt: "Entrepreneurship workshop at Code4Hope '25",
    category: "workshop",
    description:
      "At Code4Hope '25, our 2025 STEM hackathon, we ran a workshop on the basics of starting a company, for students who wanted to think past the code. For the hands-on part, we gave everyone a silly but relatable problem, melting ice cream, and one minute to pitch a startup that solves it. One team used real science and proposed endothermic phase change materials to keep the ice cream cold. Another leaned into the problem and pitched melted ice cream as a nostalgic dessert drink. There was a lot of laughing, and a good conversation about how even a ridiculous problem can lead to a real business idea.",
    date: "July 10, 2025",
  },
  {
    id: 3,
    src: "/angel@c4h.JPG",
    alt: "Angel Rodriguez at Code4Hope '25",
    category: "workshop",
    description:
      "College professor and Microsoft Technology Strategist Abel Angel Rodriguez ran a workshop on DevOps and cloud computing, covering the tools and practices behind modern software development. He ran it as a discussion instead of a lecture, with questions and back-and-forth throughout, and participants really enjoyed that format. Students left with a practical picture of how professional developers ship code and keep it reliable in real projects.",
    date: "July 10, 2025",
  },
  {
    id: 4,
    src: "/c4h2025round2.JPG",
    alt: "Round 2 finalists at Code4Hope '25",
    category: "hackathon",
    description:
      "About 40 finalists joined us, in person and online, for the second round of Code4Hope '25, our 2025 STEM hackathon. Each team gave a 10-minute pitch to the judges on their solution to a real-world problem in health, sustainability, education, or finance, walking through their prototype, research, and impact. You could see weeks of work in the presentations.",
    date: "July 10, 2025",
  },
  {
    id: 5,
    src: "/ProjectCARE@c4h25.JPG",
    alt: "Card-making with Project CARE at Code4Hope '25",
    category: "community",
    description:
      "Project CARE ran a workshop at Code4Hope '25 that started with their mission: supporting children with cancer through acts of kindness and community engagement. After sharing their story, they had participants make handmade cards, with encouraging messages and colorful designs, for kids going through treatment.",
    date: "July 10, 2025",
  },
  {
    id: 6,
    src: "/limitdigital@c4h25.JPG",
    alt: "Healthy digital habits with Limit Digital",
    category: "community",
    description:
      "Limit Digital led a workshop at Code4Hope '25 on healthy digital habits. They talked about their mission of helping students build a balanced relationship with technology, with a focus on mindfulness, screen time awareness, and mental wellness. The discussion had everyone look honestly at their own tech use, and participants left with practical ways to make it healthier.",
    date: "July 10, 2025",
  },
  {
    id: 7,
    src: "/c4hxdivergent-team.JPG",
    alt: "Code4Hope x Divergent Teams 2025",
    category: "hackathon",
    description:
      "Coming back to New York for Code4Hope and Divergent Teams 2025 felt like a homecoming for our team. 125 students spent the day at Microsoft's Times Square office in a one-day sprint hackathon, building products and pitches fast before presenting to a panel of Microsoft judges. With only hours to work, teams had to settle on an idea, get feedback from mentors, and show how their technology could address a challenge in their community.",
    date: "November 11, 2025",
  },
  {
    id: 8,
    src: "/c4hxdivergent-speech.JPG",
    alt: "Code4Hope's opening speech at C4H x Divergent 2025",
    category: "community",
    description:
      "Before judging started, Code4Hope opened the day. Founder Aryan Mittal and the Code4Hope executive board gave a speech to get everyone ready for a day of building.",
    date: "November 11, 2025",
  },
  {
    id: 9,
    src: "/c4hxdivergent-workshop.JPG",
    alt: "\"Hack to Business\" workshop at C4H x Divergent 2025",
    category: "workshop",
    description:
      "Our \"Hack to Business\" workshop debuted at C4H'25 and came back for Divergent Teams, adapted for a new crowd. Participants, judges, and volunteers pulled their chairs into a tight circle while we talked through validating users, prototyping quickly, and pitching like founders. The live exercise was the same as before, take a playful problem and come up with a market-ready fix in minutes, but the conversation went somewhere new. Students and volunteers raced to come up with ideas, then presented them to our board, who gave feedback and advice on each product.",
    date: "November 11, 2025",
  },
  {
    id: 10,
    src: "/c4hworkshophackjps.jpeg",
    alt: "Code4Hope talk at HackJPS",
    category: "workshop",
    description:
      "Another photo from our 30-minute talk at HackJPS, JPS Robotics Team 2554's annual hackathon, on taking a hackathon project past the weekend: validating the idea, building an MVP, and pitching it to investors.",
    date: "June 15, 2025",
  },
]

// Newest first
const galleryImages = [...rawGalleryImages].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
)

const categories = [
  { id: "all", label: "All" },
  { id: "hackathon", label: "Hackathons" },
  { id: "workshop", label: "Workshops" },
  { id: "community", label: "Community" },
] as const

// Photos get a faint black hairline so light edges don't bleed into the page.
const PHOTO_OUTLINE = "outline outline-1 -outline-offset-1 outline-black/10"

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [isGridView, setIsGridView] = useState(true)

  const filteredImages = useMemo(() => {
    let result = galleryImages
    if (selectedCategory !== "all") {
      result = result.filter((image) => image.category === selectedCategory)
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (image) =>
          image.alt.toLowerCase().includes(query) ||
          image.description.toLowerCase().includes(query) ||
          image.date.toLowerCase().includes(query),
      )
    }
    return result
  }, [selectedCategory, searchQuery])

  const selectedImage = selectedIndex !== null ? filteredImages[selectedIndex] ?? null : null

  const resetFilters = () => {
    setSelectedCategory("all")
    setSearchQuery("")
  }

  const showStep = (step: number) => {
    setSelectedIndex((i) =>
      i === null ? i : (i + step + filteredImages.length) % filteredImages.length,
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <main className="flex-grow">
          {/* Page header */}
          <section className="pb-12 pt-20 md:pb-16 md:pt-24">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="container mx-auto max-w-3xl px-4 text-center"
            >
              <h1 className="mb-6 text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
                Gallery
              </h1>
              <p className="text-lg text-slate">
                Photos from our hackathons and workshops, and from the community groups who ran sessions with us.
              </p>
            </motion.div>
          </section>

          <section className="pb-20 md:pb-24">
            <div className="container mx-auto max-w-6xl px-4">
              {/* Controls */}
              <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setSelectedCategory(category.id)}
                      aria-pressed={selectedCategory === category.id}
                      className={cn(
                        "h-9 rounded-full px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep",
                        selectedCategory === category.id
                          ? "bg-primary text-primary-foreground"
                          : "border border-hairline bg-canvas text-slate hover:bg-surface hover:text-ink",
                      )}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative flex-grow md:w-64 md:flex-grow-0">
                    <label htmlFor="gallery-search" className="sr-only">
                      Search photos
                    </label>
                    <Search
                      aria-hidden
                      strokeWidth={1.5}
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate"
                    />
                    <input
                      id="gallery-search"
                      type="search"
                      placeholder="Search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="h-9 w-full rounded-full border border-hairline bg-canvas pl-9 pr-4 text-sm text-ink placeholder:text-slate focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep"
                    />
                  </div>

                  <div className="flex flex-shrink-0 rounded-full border border-hairline p-0.5" role="group" aria-label="Layout">
                    {[
                      { grid: true, label: "Grid view", Icon: LayoutGrid },
                      { grid: false, label: "List view", Icon: List },
                    ].map(({ grid, label, Icon }) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setIsGridView(grid)}
                        aria-pressed={isGridView === grid}
                        aria-label={label}
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep",
                          isGridView === grid ? "bg-surface text-ink" : "text-slate hover:text-ink",
                        )}
                      >
                        <Icon aria-hidden className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {filteredImages.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-hairline py-12 text-center">
                  <h2 className="text-lg font-medium text-ink">No photos match that</h2>
                  <p className="mt-1 text-slate">Try a different search or filter.</p>
                  <Button variant="secondary" size="sm" className="mt-4" onClick={resetFilters}>
                    Reset filters
                  </Button>
                </div>
              ) : isGridView ? (
                <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredImages.map((image, index) => (
                    <li key={image.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(index)}
                        className="group block w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-4"
                      >
                        <div className={cn("relative aspect-[4/3] overflow-hidden rounded-xl bg-surface", PHOTO_OUTLINE)}>
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-opacity duration-150 group-hover:opacity-90"
                          />
                        </div>
                        <p className="mt-3 text-base font-medium text-ink">{image.alt}</p>
                        <p className="mt-1 text-sm text-slate tabular-nums">{image.date}</p>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="space-y-6">
                  {filteredImages.map((image, index) => (
                    <li
                      key={image.id}
                      className="flex flex-col gap-4 rounded-2xl border border-hairline bg-canvas p-4 md:flex-row md:gap-6"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(index)}
                        aria-label={`Open photo: ${image.alt}`}
                        className={cn(
                          "relative h-56 flex-shrink-0 overflow-hidden rounded-lg bg-surface transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep md:h-auto md:min-h-[15rem] md:w-1/3",
                          PHOTO_OUTLINE,
                        )}
                      >
                        <Image
                          src={image.src}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </button>
                      <div className="flex flex-col md:w-2/3 md:py-2">
                        <h2 className="text-lg font-semibold text-ink md:text-xl">{image.alt}</h2>
                        <p className="mt-1 text-sm text-slate tabular-nums">{image.date}</p>
                        <p className="mt-3 flex-grow text-sm leading-relaxed text-slate md:text-base">{image.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </main>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <Lightbox
            key="lightbox"
            image={selectedImage}
            position={(selectedIndex ?? 0) + 1}
            total={filteredImages.length}
            onClose={() => setSelectedIndex(null)}
            onPrev={() => showStep(-1)}
            onNext={() => showStep(1)}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}

function Lightbox({
  image,
  position,
  total,
  onClose,
  onPrev,
  onNext,
}: {
  image: GalleryImage
  position: number
  total: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const handlers = useRef({ onClose, onPrev, onNext })
  const titleId = useId()

  useEffect(() => {
    handlers.current = { onClose, onPrev, onNext }
  }, [onClose, onPrev, onNext])

  // Escape closes, arrows step through photos, focus stays inside, page doesn't scroll.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        handlers.current.onClose()
      } else if (e.key === "ArrowLeft") {
        handlers.current.onPrev()
      } else if (e.key === "ArrowRight") {
        handlers.current.onNext()
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]")
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [])

  const navButton =
    "flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors duration-150 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.25, ease: EASE_OUT } }}
      exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_OUT } }}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2 md:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-full w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-canvas"
      >
        <div className="relative h-[55vh] bg-black md:h-[70vh]">
          <Image key={image.id} src={image.src} alt={image.alt} fill sizes="100vw" className="object-contain" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo"
            className={cn(navButton, "absolute right-3 top-3")}
          >
            <X aria-hidden className="h-5 w-5" strokeWidth={1.5} />
          </button>
          {total > 1 && (
            <>
              <button type="button" onClick={onPrev} aria-label="Previous photo" className={cn(navButton, "absolute left-3 top-1/2 -translate-y-1/2")}>
                <ChevronLeft aria-hidden className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <button type="button" onClick={onNext} aria-label="Next photo" className={cn(navButton, "absolute right-3 top-1/2 -translate-y-1/2")}>
                <ChevronRight aria-hidden className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </>
          )}
        </div>
        <div className="max-h-[30vh] overflow-y-auto p-5 md:p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id={titleId} className="text-lg font-semibold text-ink md:text-xl">
              {image.alt}
            </h2>
            {total > 1 && (
              <p className="flex-shrink-0 text-sm text-slate tabular-nums" aria-live="polite">
                {position} of {total}
              </p>
            )}
          </div>
          <p className="mt-1 text-sm text-slate tabular-nums">{image.date}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate md:text-base">{image.description}</p>
        </div>
      </div>
    </motion.div>
  )
}
