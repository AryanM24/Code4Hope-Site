"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import { upcomingEvents } from "@/lib/data/home-data";
import { isRemoteImage } from "@/lib/utils";

// Layout adapts to how many events we actually have, so a single event is
// not stranded in the left third of a 3-column grid.
const GRID_BY_COUNT: Record<number, string> = {
  1: "md:grid-cols-1 max-w-sm",
  2: "md:grid-cols-2 max-w-3xl",
  3: "md:grid-cols-2 lg:grid-cols-3 max-w-none",
};

export function EventsSection() {
  // Upcoming events first, then the most recent finished ones, capped at
  // three. Picking by status rather than calendar year keeps the section from
  // going empty when the next event falls in a later year.
  const sorted = [...upcomingEvents].sort((a, b) => a.startDate.localeCompare(b.startDate));
  const upcoming = sorted.filter((event) => !event.isOver);
  const past = sorted.filter((event) => event.isOver);
  const events = [...past.slice(-(3 - Math.min(upcoming.length, 3))), ...upcoming].slice(-3);

  if (events.length === 0) return null;

  return (
    <ScrollReveal>
      <section id="events" aria-labelledby="events-heading" className="section-y w-full">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            id="events-heading"
            eyebrow="Events"
            title="What's coming up, and what just happened"
            description="We run hackathons through the year, some online and some in person. Each one asks teams to build for a real problem in areas like health, education, or sustainability."
            action={
              <Button asChild variant="secondary">
                <Link href="/events">
                  All events
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            }
          />

          <ul
            className={`grid grid-cols-1 gap-6 ${GRID_BY_COUNT[events.length] ?? GRID_BY_COUNT[3]}`}
          >
            {events.map((event) => (
              <li
                key={event.title}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-canvas"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <Image
                    src={event.image}
                    unoptimized={isRemoteImage(event.image)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium ${
                      event.isOver ? "bg-canvas/90 text-charcoal" : "bg-brand-blue-700 text-white"
                    }`}
                  >
                    {event.isOver ? "Finished" : "Upcoming"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-ink">{event.title}</h3>
                  <dl className="mt-2 space-y-1 text-sm text-slate">
                    <div className="flex items-center gap-2">
                      <dt className="sr-only">Date</dt>
                      <CalendarDays className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <dd>{event.date}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <dt className="sr-only">Location</dt>
                      <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <dd>{event.location}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate">{event.description}</p>

                  <div className="mt-auto pt-5">
                    <Button
                      asChild
                      variant={event.isOver ? "secondary" : "default"}
                      className="w-full"
                    >
                      <Link href={event.link}>
                        {event.isOver ? "View event" : "Details and registration"}
                        <span className="sr-only">: {event.title}</span>
                      </Link>
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ScrollReveal>
  );
}
