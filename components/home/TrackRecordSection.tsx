import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import { upcomingEvents } from "@/lib/data/home-data";

// Every number here is already stated elsewhere on the site (events page,
// about page timeline, gallery). Keep it that way: no estimates.
const stats = [
  { value: "4", label: "hackathons run since August 2024" },
  { value: "130+", label: "participants at ImpactX '24, our first event" },
  { value: "$25,000+", label: "in prizes at ImpactX '24" },
  { value: "125", label: "students at Divergent Teams x Code4Hope 2025" },
];

const pastEvents = [
  {
    when: "Dec 2024",
    name: "ImpactX '24",
    format: "Virtual",
    note: "Our first hackathon. 130+ participants and more than $25,000 in prizes.",
  },
  {
    when: "Jun–Jul 2025",
    name: "Code4Hope Hackathon 2025",
    format: "Hybrid",
    note: "Three days online, then in-person finals at the Microsoft office in Times Square.",
  },
  {
    when: "Nov 2025",
    name: "Divergent Teams x Code4Hope 2025",
    format: "In person",
    note: "A one-day hackathon for 125 students, co-hosted with Divergent Teams at the Microsoft office in New York City.",
  },
  {
    when: "Dec 2025",
    name: "ImpactX '25",
    format: "Virtual",
    note: "The second ImpactX, built around health, wellness, and education.",
  },
];

export function TrackRecordSection() {
  const next = [...upcomingEvents]
    .filter((event) => !event.isOver)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))[0];

  return (
    <ScrollReveal>
      <section
        id="track-record"
        aria-labelledby="track-record-heading"
        className="section-y w-full border-b border-hairline"
      >
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            id="track-record-heading"
            eyebrow="Track record"
            title="Four hackathons since August 2024"
            description="Every event we have run so far, oldest first. The next one is already on the calendar."
          />

          {/* Figures: one row of four on desktop, 2x2 on phones, separated by
              hairlines rather than boxed cards. */}
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-2 bg-canvas p-5 md:p-6">
                <dt className="order-2 text-sm leading-5 text-slate">{stat.label}</dt>
                <dd className="order-1 text-3xl font-semibold tabular-nums tracking-[-0.03em] text-ink md:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Event ledger: date, name, format, one line of context. */}
          <ol className="mt-12 divide-y divide-hairline border-y border-hairline">
            {pastEvents.map((event) => (
              <li
                key={event.name}
                className="grid gap-1 py-4 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <p className="text-sm tabular-nums text-slate md:col-span-2">{event.when}</p>
                <p className="font-medium text-ink md:col-span-4">
                  {event.name}
                  <span className="ml-2 text-sm font-normal text-slate">{event.format}</span>
                </p>
                <p className="text-sm leading-6 text-slate md:col-span-6">{event.note}</p>
              </li>
            ))}
            {next ? (
              <li className="grid gap-1 py-4 md:grid-cols-12 md:items-baseline md:gap-6">
                <p className="text-sm font-medium tabular-nums text-brand-blue-700 md:col-span-2">
                  Next: {next.date}
                </p>
                <p className="font-medium text-ink md:col-span-4">
                  {next.title}
                  <span className="ml-2 text-sm font-normal text-slate">{next.location}</span>
                </p>
                <p className="text-sm leading-6 md:col-span-6">
                  <Link
                    href={next.link}
                    className="inline-flex items-center gap-1 rounded-sm font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    Event details
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </p>
              </li>
            ) : null}
          </ol>
        </div>
      </section>
    </ScrollReveal>
  );
}
