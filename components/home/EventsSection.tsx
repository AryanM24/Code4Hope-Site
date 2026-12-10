import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import { events } from "@/lib/data/events-data"

;
import { eventHref, formatEventDates, isUpcoming } from "@/lib/events"

;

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
  const sorted = [...events].sort((a, b) => a.startDate.localeCompare(b.startDate));
  const upcoming = sorted.filter((event) => isUpcoming(event));
  const past = sorted.filter((event) => !isUpcoming(event));
  const shown = [...past.slice(-(3 - Math.min(upcoming.length, 3))), ...upcoming].slice(-3);

  if (shown.length === 0) return null;

  return (
    <ScrollReveal>
      <section id="events" aria-labelledby="events-heading" className="section-y w-full">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            id="events-heading"
            title="Upcoming and past events"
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
            className={`grid grid-cols-1 gap-6 ${GRID_BY_COUNT[shown.length] ?? GRID_BY_COUNT[3]}`}
          >
            {shown.map((event) => {
              const over = !isUpcoming(event);
              return (
              <li
                key={event.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-canvas"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <Image
                    src={event.thumbnail ?? event.logo}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium ${
                      over ? "bg-canvas text-charcoal" : "bg-accent-strong text-inverse"
                    }`}
                  >
                    {over ? "Finished" : "Upcoming"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-ink">{event.name}</h3>
                  <dl className="mt-2 space-y-1 text-sm text-slate">
                    <div className="flex items-center gap-2">
                      <dt className="sr-only">Date</dt>
                      <CalendarDays className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <dd>{formatEventDates(event)}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <dt className="sr-only">Location</dt>
                      <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <dd>{event.location ?? "Online"}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate">{event.cardDescription}</p>

                  <div className="mt-auto pt-5">
                    <Button
                      asChild
                      variant={over ? "secondary" : "default"}
                      className="w-full"
                    >
                      <Link href={eventHref(event)}>
                        {over ? "View event" : "Details and registration"}
                        <span className="sr-only">: {event.name}</span>
                      </Link>
                    </Button>
                  </div>
                </div>
              </li>
              );
            })}
          </ul>
        </div>
      </section>
    </ScrollReveal>
  );
}
