"use client"

import { useCallback, useId, useMemo, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, LayoutGrid, List, Search, X } from "lucide-react"
import { Button } from "@/components/button-client"
import { useDialog, usePresence } from "@/components/overlay"
import type { GalleryImage } from "@/lib/data/gallery-data"
import clsx from "clsx"

// Filters, grid/list views and the lightbox for /gallery. Server-rendered with
// the page (so every photo is in the HTML), then interactive once hydrated.

const categories = [
  { id: "all", label: "All" },
  { id: "hackathon", label: "Hackathons" },
  { id: "workshop", label: "Workshops" },
  { id: "community", label: "Community" },
] as const

// Photos get a faint black hairline so light edges don't bleed into the page.
const PHOTO_OUTLINE = "outline outline-1 -outline-offset-1 outline-black/10"

export function GalleryBrowser({ images: galleryImages }: { images: GalleryImage[] }) {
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
  }, [selectedCategory, searchQuery, galleryImages])

  const selectedImage = selectedIndex !== null ? filteredImages[selectedIndex] ?? null : null
  const lightboxState = useMemo(
    () =>
      selectedImage
        ? { image: selectedImage, position: (selectedIndex ?? 0) + 1, total: filteredImages.length }
        : null,
    [selectedImage, selectedIndex, filteredImages.length],
  )
  const shown = usePresence(lightboxState)
  const close = useCallback(() => setSelectedIndex(null), [])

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
    <>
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
                  className={clsx(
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
                    className={clsx(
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
                    <div className={clsx("relative aspect-[4/3] overflow-hidden rounded-xl bg-surface", PHOTO_OUTLINE)}>
                      <Image
                        src={image.src}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        // The first photo is the largest paint on phones: fetch it first.
                        // The rest lazy-load so they do not compete with it.
                        fetchPriority={index === 0 ? "high" : undefined}
                        loading={index === 0 ? "eager" : "lazy"}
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
                    className={clsx(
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

      {shown.item && (
        <Lightbox
          image={shown.item.image}
          position={shown.item.position}
          total={shown.item.total}
          exiting={shown.exiting}
          onClose={close}
          onPrev={() => showStep(-1)}
          onNext={() => showStep(1)}
        />
      )}
    </>
  )
}

function Lightbox({
  image,
  position,
  total,
  exiting,
  onClose,
  onPrev,
  onNext,
}: {
  image: GalleryImage
  position: number
  total: number
  exiting: boolean
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const titleId = useId()
  // Escape closes, arrows step through photos, focus stays inside, page doesn't scroll.
  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onPrev()
      else if (e.key === "ArrowRight") onNext()
    },
    [onPrev, onNext],
  )
  const { dialogRef, closeRef } = useDialog(onClose, onKey)

  const navButton =
    "flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors duration-150 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"

  return (
    <div
      data-lenis-prevent
      className={clsx(exiting ? "overlay-exit pointer-events-none" : "overlay-enter", "fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2 md:p-4")}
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
            className={clsx(navButton, "absolute right-3 top-3")}
          >
            <X aria-hidden className="h-5 w-5" strokeWidth={1.5} />
          </button>
          {total > 1 && (
            <>
              <button type="button" onClick={onPrev} aria-label="Previous photo" className={clsx(navButton, "absolute left-3 top-1/2 -translate-y-1/2")}>
                <ChevronLeft aria-hidden className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <button type="button" onClick={onNext} aria-label="Next photo" className={clsx(navButton, "absolute right-3 top-1/2 -translate-y-1/2")}>
                <ChevronRight aria-hidden className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </>
          )}
        </div>
        <div tabIndex={0} aria-labelledby={titleId} className="max-h-[30vh] overflow-y-auto p-5 md:p-6">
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
    </div>
  )
}
