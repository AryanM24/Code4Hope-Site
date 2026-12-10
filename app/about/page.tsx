import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AboutTabs, type Tab } from "@/components/about-tabs"
import { Button } from "@/components/ui/button"
import { eventHref, events, formatEventDates, formatMonthYear, isUpcoming, pastEvents, type EventType } from "@/lib/data/events-data"
import { ORG } from "@/lib/seo"
import { cn } from "@/lib/utils"

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"

const textLink = cn(
  "group inline-flex items-center gap-2 rounded-sm font-medium text-brand-blue-deep underline-offset-4 hover:underline",
  focusRing,
)

const completedEvents = pastEvents().length
const founded = formatMonthYear(ORG.foundingDate)

const stats = [
  { value: founded, label: "Founded" },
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

const eventById = (id: EventType["id"]) => {
  const event = events.find((candidate) => candidate.id === id)
  if (!event) throw new Error(`Unknown event id ${id} in app/about/page.tsx`)
  return event
}

const eventMilestone = (id: EventType["id"], title: string, description: string): Milestone => {
  const event = eventById(id)
  const next = isUpcoming(event)
  return {
    date: formatEventDates(event, "long"),
    title,
    description,
    next,
    href: next ? eventHref(event) : undefined,
  }
}

const milestones: Milestone[] = [
  {
    date: founded,
    title: "Code4Hope starts",
    description:
      "We picked the name, drew the logo and wrote down what we wanted to do. The Discord server opened the next month, and planning for a first hackathon began.",
  },
  eventMilestone(
    "impactx-24",
    "ImpactX'24",
    "Our first hackathon, held online over a weekend. More than 130 students from around the world built projects on social issues, competing for over $25,000 in prizes from tech sponsors.",
  ),
  eventMilestone(
    "c4h-2025",
    "Code4Hope Hackathon 2025",
    "Our first hybrid event, in two rounds. Each team was assigned a fictional company and a track: sustainability, health, education or finance. Round 1 ran online for three days, and the top 12 teams pitched live to judges at the finals at the Microsoft office in Times Square.",
  ),
  eventMilestone(
    "divergent-c4h-2025",
    "Divergent Teams x Code4Hope",
    "A one-day hackathon co-hosted with Divergent Teams at the Microsoft office in New York City. 125 students worked alone or in teams of up to four on health and wellness, education and sustainability.",
  ),
  eventMilestone(
    "impactx-25",
    "ImpactX'25",
    "The second ImpactX, again a global virtual weekend, with tracks in sustainability, education, and health and wellness.",
  ),
  eventMilestone(
    "impactx-27",
    "ImpactX'27",
    "The third ImpactX. Fully virtual and open to high school students anywhere, at any experience level. Prizes, judges and registration will be announced ahead of the event.",
  ),
]

const tabs: [Tab, ...Tab[]] = [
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
          leads each area, an outreach team, and chapter leads who run Code4Hope in New Jersey, India and Singapore.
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
  return (
    <div className="flex min-h-screen flex-col">
      {/* Page header */}
      <header
        className="container mx-auto px-4 pb-12 pt-20 text-center md:px-6 md:pb-16 md:pt-24"
      >
        <h1 className="mb-6 text-balance text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
          About Code4Hope
        </h1>
        <p className="mx-auto max-w-2xl text-pretty text-lg text-slate">
          A student-run nonprofit that has hosted hackathons for high school students since {ORG.foundingDate.slice(0, 4)}, online and in
          New York City.
        </p>
      </header>

      {/* Key facts */}
      <section aria-label="Code4Hope at a glance" className="container mx-auto px-4 md:px-6">
        <dl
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
        </dl>
      </section>

      {/* Mission tabs */}
      <AboutTabs tabs={tabs} />

      {/* Milestones */}
      <section id="timeline" className="border-t border-hairline py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12 md:gap-12">
            <div className="reveal md:col-span-4">
              <div className="md:sticky md:top-24">
                <h2 className="mb-4 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                  Hackathons we&apos;ve run
                </h2>
                <p className="text-pretty text-slate">
                  {completedEvents} hackathons since {founded}, from weekends online to finals at the Microsoft
                  office in Times Square.
                </p>
              </div>
            </div>

            <ol className="md:col-span-8">
              {milestones.map((milestone, index) => (
                <li
                  key={milestone.title}
                  className="reveal relative pb-10 pl-10 last:pb-0"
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
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="pb-20 md:pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div
            className="reveal mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-12"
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
          </div>
        </div>
      </section>
    </div>
  )
}
