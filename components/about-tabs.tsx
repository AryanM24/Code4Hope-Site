"use client"

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import clsx from "clsx"

export type Tab = {
  id: string
  label: string
  title: string
  body: ReactNode
  image: { src: string; alt: string }
  link?: { href: string; label: string }
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"

const imageOutline = "outline outline-1 -outline-offset-1 outline-black/10"

const textLink = clsx(
  "group inline-flex items-center gap-2 rounded-sm font-medium text-brand-blue-deep underline-offset-4 hover:underline",
  focusRing,
)

// The "What Code4Hope is for" section on /about: a vertical tab list beside one
// panel. The only interactive part of the page, so the only part that ships
// JavaScript. The panel fades in with a CSS animation when the tab changes
// (not on first load).
export function AboutTabs({ tabs }: { tabs: [Tab, ...Tab[]] }) {
  const [activeId, setActiveId] = useState(tabs[0].id)
  const [changed, setChanged] = useState(false)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const baseId = useId()
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0]

  const select = (id: string) => {
    setChanged(true)
    setActiveId(id)
  }

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: tabs.length - 1,
    }
    const target = keys[event.key]
    if (target === undefined) return
    event.preventDefault()
    const next = (target + tabs.length) % tabs.length
    const tab = tabs[next]
    if (!tab) return
    select(tab.id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="mission" className="py-20 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-12 md:gap-12">
          <div className="reveal md:col-span-4">
            <div className="md:sticky md:top-24">
              <h2 className="mb-6 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                What Code4Hope is for
              </h2>
              <div
                role="tablist"
                aria-label="About Code4Hope"
                aria-orientation="vertical"
                className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1 pb-1 md:mx-0 md:flex-col md:overflow-visible md:px-0 md:pb-0"
              >
                {tabs.map((tab, index) => {
                  const selected = tab.id === activeId
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[index] = el
                      }}
                      id={`${baseId}-tab-${tab.id}`}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      aria-controls={`${baseId}-panel`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => select(tab.id)}
                      onKeyDown={(event) => onTabKeyDown(event, index)}
                      className={clsx(
                        "flex h-10 shrink-0 items-center gap-3 whitespace-nowrap rounded-lg px-3 text-left text-sm font-medium transition-colors duration-150 md:text-base",
                        focusRing,
                        selected ? "bg-surface text-ink" : "text-slate hover:bg-surface hover:text-ink",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={clsx(
                          "hidden h-1.5 w-1.5 rounded-full transition-colors duration-150 md:block",
                          selected ? "bg-brand-blue" : "bg-hairline",
                        )}
                      />
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active.id}`}
            tabIndex={0}
            className={clsx("rounded-3xl md:col-span-8", focusRing)}
          >
            <div
              key={active.id}
              className={clsx(
                "rounded-3xl border border-hairline bg-canvas p-3 shadow-subtle",
                changed && "panel-enter",
              )}
            >
              <div className={clsx("relative aspect-video overflow-hidden rounded-xl", imageOutline)}>
                <Image
                  src={active.image.src}
                  alt={active.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 760px"
                  className="object-cover"
                />
              </div>
              <div className="p-5 md:p-8">
                <h3 className="mb-4 text-balance text-2xl font-semibold tracking-tight text-ink">
                  {active.title}
                </h3>
                <div className="space-y-4 text-pretty leading-relaxed text-slate">{active.body}</div>
                {active.link && (
                  <Link href={active.link.href} className={clsx("mt-6", textLink)}>
                    {active.link.label}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
