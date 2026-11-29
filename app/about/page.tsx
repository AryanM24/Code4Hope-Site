"use client"

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, MotionConfig, motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EVENTS, ORG } from "@/lib/seo"
import { cn } from "@/lib/utils"

const EASE = [0.22, 1, 0.36, 1] as const

const reveal = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.4, ease: EASE },
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"

const imageOutline = "outline outline-1 -outline-offset-1 outline-black/10"

const textLink = cn(
  "group inline-flex items-center gap-2 rounded-sm font-medium text-brand-blue-deep underline-offset-4 hover:underline",
  focusRing,
)

const completedEvents = EVENTS.filter((event) => event.status === "Completed").length

const stats = [
  { value: "August 2024", label: "Founded" },
  { value: String(completedEvents), label: "Hackathons run so far" },
  { value: "130+", label: "Participants at ImpactX'24" },
  { value: "$25,000+", label: "In prizes at ImpactX'24" },
]

type Milestone = {
  date: string
  title: string
  description: string
  next?: boolean
  href?: string
}

const milestones: Milestone[] = [
  {
    date: "August 2024",
    title: "Code4Hope starts",
    description:
      "We picked the name, drew the logo and wrote down what we wanted to do. The Discord server opened the next month, and planning for a first hackathon began.",
  },
  {
    date: "December 13-15, 2024",
    title: "ImpactX'24",
    description:
      "Our first hackathon, held online over a weekend. More than 130 students from around the world built projects on social issues, competing for over $25,000 in prizes from tech sponsors.",
  },
  {
    date: "June 27 - July 10, 2025",
    title: "Code4Hope Hackathon 2025",
    description:
      "Our first hybrid event, in two rounds. Each team was assigned a fictional company and a track: sustainability, health, education or finance. Round 1 ran online for three days, and the top 12 teams pitched live to judges at the finals at the Microsoft office in Times Square.",
  },
  {
    date: "November 11, 2025",
    title: "Divergent Teams x Code4Hope",
    description:
      "A one-day hackathon co-hosted with Divergent Teams at the Microsoft office in New York City. 125 students worked alone or in teams of up to four on health and wellness, education and sustainability.",
  },
  {
    date: "December 5-7, 2025",
    title: "ImpactX'25",
    description:
      "The second ImpactX, again a global virtual weekend, with tracks in sustainability, education, and health and wellness.",
  },
  {
    date: "July 23-25, 2027",
    title: "ImpactX'27",
    description:
      "The third ImpactX. Fully virtual and open to high school students anywhere, at any experience level. Prizes, judges and registration will be announced ahead of the event.",
    next: true,
    href: "/events?event=impactx-27",
  },
]

type Tab = {
  id: string
  label: string
  title: string
  body: ReactNode
  image: { src: string; alt: string }
  link?: { href: string; label: string }
}

const tabs: Tab[] = [
  {
    id: "mission",
    label: "Mission",
    title: "Hackathons for students who want their code to matter",
    body: (
      <>
        <p>
          Code4Hope runs hackathons for high school students. Every event is open to any experience level, and
          proceeds are donated to charitable organizations.
        </p>
        <p>
          The tracks come from real problems: sustainability, education, and health and wellness, plus finance at
          Code4Hope Hackathon 2025. Participants get mentorship and workshops along the way, and the strongest
          projects win prizes put up by our sponsors.
        </p>
      </>
    ),
    image: { src: "/c4h@hackjps25/c4h@hackjps15.jpeg", alt: "Students working together at a Code4Hope hackathon" },
  },
  {
    id: "who",
    label: "Who we are",
    title: "A nonprofit run by students",
    body: (
      <>
        <p>
          Code4Hope is run entirely by student volunteers. The team is split three ways: an executive board that
          leads each area, an outreach team, and an operations team that looks after the technical side.
        </p>
        <p>
          We are fiscally sponsored by {ORG.fiscalSponsor}.
        </p>
      </>
    ),
    image: { src: "/c4h@hackjps25/c4h@hackjps14.jpeg", alt: "Code4Hope team members at an event" },
    link: { href: "/team", label: "Meet the team" },
  },
  {
    id: "what",
    label: "What we do",
    title: "Online weekends and in-person days in New York",
    body: (
      <>
        <p>
          ImpactX is our annual virtual weekend hackathon, open to students anywhere in the world. Our in-person
          events happen in New York City: the Code4Hope Hackathon 2025 finals and our hackathon with Divergent Teams
          were both held at Microsoft&apos;s offices there.
        </p>
        <p>
          Teams work on a problem within a track, get help from mentors and workshops, then present to judges.
        </p>
      </>
    ),
    image: { src: "/c4h@hackjps25/c4h@hackjps2.jpeg", alt: "Students building projects during a hackathon" },
    link: { href: "/events", label: "See all our events" },
  },
  {
    id: "outreach",
    label: "Outreach",
    title: "How students find us",
    body: (
      <>
        <p>
          Our outreach team connects with students, educational institutions and charitable
          organizations.
        </p>
        <p>Between events, the community stays in touch on our Discord server.</p>
      </>
    ),
    image: { src: "/c4h@hackjps25/c4h@hackjps5.jpeg", alt: "Code4Hope organizers talking with students" },
    link: { href: ORG.discordUrl, label: "Join the Discord" },
  },
]

export default function AboutPage() {
  const [activeId, setActiveId] = useState(tabs[0].id)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const baseId = useId()
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0]

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: tabs.length - 1,
    }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = (keys[event.key] + tabs.length) % tabs.length
    setActiveId(tabs[next].id)
    tabRefs.current[next]?.focus()
  }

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
          <p className="mb-4 text-sm font-medium text-brand-blue-deep">About Code4Hope</p>
          <h1 className="mb-6 text-balance text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
            About us
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-slate">
            A student-run nonprofit that has hosted hackathons for high school students since 2024, online and in
            New York City.
          </p>
        </motion.header>

        {/* Key facts */}
        <section aria-label="Code4Hope at a glance" className="container mx-auto px-4 md:px-6">
          <motion.dl
            {...reveal}
            className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline lg:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 bg-canvas p-5 md:p-6">
                <dt className="order-2 text-sm text-slate">{stat.label}</dt>
                <dd className="order-1 text-2xl font-semibold tabular-nums tracking-tight text-ink md:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </section>

        {/* Mission tabs */}
        <section id="mission" className="py-20 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-12 md:gap-12">
              <motion.div {...reveal} className="md:col-span-4">
                <div className="md:sticky md:top-24">
                  <h2 className="mb-6 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                    What Code4Hope is for
                  </h2>
                  <div
                    role="tablist"
                    aria-label="About Code4Hope"
                    aria-orientation="vertical"
                    className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 md:mx-0 md:flex-col md:overflow-visible md:px-0 md:pb-0"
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
                          onClick={() => setActiveId(tab.id)}
                          onKeyDown={(event) => onTabKeyDown(event, index)}
                          className={cn(
                            "flex h-10 shrink-0 items-center gap-3 whitespace-nowrap rounded-lg px-3 text-left text-sm font-medium transition-colors duration-150 md:text-base",
                            focusRing,
                            selected ? "bg-surface text-ink" : "text-slate hover:bg-surface hover:text-ink",
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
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
              </motion.div>

              <div
                id={`${baseId}-panel`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-${active.id}`}
                tabIndex={0}
                className={cn("rounded-3xl md:col-span-8", focusRing)}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } }}
                    exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE } }}
                    className="rounded-3xl border border-hairline bg-canvas p-3 shadow-subtle"
                  >
                    <div className={cn("relative aspect-video overflow-hidden rounded-xl", imageOutline)}>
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
                        <Link href={active.link.href} className={cn("mt-6", textLink)}>
                          {active.link.label}
                          <ArrowRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                          />
                        </Link>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* Milestones */}
        <section id="timeline" className="border-t border-hairline py-20 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12 md:gap-12">
              <motion.div {...reveal} className="md:col-span-4">
                <div className="md:sticky md:top-24">
                  <p className="mb-4 text-sm font-medium text-brand-blue-deep">Track record</p>
                  <h2 className="mb-4 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                    What we have run so far
                  </h2>
                  <p className="text-pretty text-slate">
                    {completedEvents} hackathons since August 2024, from weekends online to finals at the Microsoft
                    office in Times Square.
                  </p>
                </div>
              </motion.div>

              <ol className="md:col-span-8">
                {milestones.map((milestone, index) => (
                  <motion.li
                    key={milestone.title}
                    {...reveal}
                    transition={{ duration: 0.4, ease: EASE, delay: Math.min(index, 3) * 0.04 }}
                    className="relative pb-10 pl-10 last:pb-0"
                  >
                    {index < milestones.length - 1 && (
                      <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-6 w-px bg-hairline" />
                    )}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute left-0 top-1 h-4 w-4 rounded-full border-4 border-canvas",
                        milestone.next ? "bg-brand-blue ring-1 ring-brand-blue" : "bg-ink ring-1 ring-hairline",
                      )}
                    />
                    <p className="mb-1 flex flex-wrap items-center gap-2 text-sm tabular-nums text-slate">
                      <span>{milestone.date}</span>
                      {milestone.next && (
                        <span className="rounded-full bg-brand-blue-200 px-2 py-0.5 text-xs font-medium text-brand-blue-deep">
                          Next
                        </span>
                      )}
                    </p>
                    <h3 className="mb-2 text-xl font-semibold tracking-tight text-ink">{milestone.title}</h3>
                    <p className="max-w-prose text-pretty leading-relaxed text-slate">{milestone.description}</p>
                    {milestone.href && (
                      <Link href={milestone.href} className={cn("mt-3", textLink)}>
                        Event details
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        />
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="pb-20 md:pb-24">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              {...reveal}
              className="mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-12"
            >
              <div className="max-w-xl">
                <h2 className="mb-3 text-3xl font-semibold tracking-tight text-ink">Get involved</h2>
                <p className="text-pretty text-slate">
                  Want to compete, volunteer or sponsor an event? Write to us at{" "}
                  <a href={`mailto:${ORG.email}`} className={cn("rounded-sm text-ink underline underline-offset-4", focusRing)}>
                    {ORG.email}
                  </a>
                  .
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="transition-[background-color,transform] active:scale-[0.96]">
                  <a href={`mailto:${ORG.email}`}>Email us</a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="transition-[background-color,transform] active:scale-[0.96]"
                >
                  <Link href="/events">See upcoming events</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </MotionConfig>
  )
}
