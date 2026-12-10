import { Suspense } from "react";
import Image from "next/image";
import { ExternalLink as ExternalLinkIcon } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/home/SectionHeader";
import { EventFacts } from "@/components/events/event-facts";
import { EventModal } from "@/components/events/event-modal";
import { PastEventsFilter } from "@/components/events/past-events-filter";
import { QueryParamButton } from "@/components/query-param-button";
import { firstEvent, formatEventDate, formatMonthYear, nextEvent, pastEvents, type EventType } from "@/lib/data/events-data";
import { isRemoteImage } from "@/lib/remote-image";

// The page is rendered on the server, so every card is in the HTML and the
// layout is final at first paint. Only three small pieces run in the browser:
// the "Event details" buttons, the past-events filter, and the detail dialog
// (which reads ?event= and is loaded on demand).

// --- Featured upcoming event ---
function FeaturedEvent({ event }: { event: EventType }) {
  const discord = event.links?.find((l) => l.url.includes("discord"));
  const tracks = event.prizes
    .filter((p) => /Track Prize|Wellness Prize/.test(p.tier))
    .map((p) => p.tier.replace(/ (Track )?Prize$/, ""));

  return (
    <article
      aria-labelledby={`${event.id}-title`}
      className="overflow-hidden rounded-3xl border border-hairline bg-canvas"
    >
      <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative aspect-[4/3] bg-surface md:aspect-auto">
          <Image
            src={event.logo}
            unoptimized={isRemoteImage(event.logo)}
            alt={`${event.name} cover`}
            fill
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-contain p-8"
          />
        </div>
        <div className="flex flex-col gap-6 p-6 md:p-10">
          <div className="space-y-3">
            <h3 id={`${event.id}-title`} className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              {event.name}
            </h3>
            <p className="text-xl text-ink tabular-nums md:text-2xl">
              {formatEventDate(event.startDate, event.endDate, "long")}
            </p>
          </div>

          <p className="max-w-prose text-base leading-relaxed text-slate">{event.cardDescription}</p>

          <dl className="grid gap-4 border-t border-hairline pt-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-slate">Format</dt>
              <dd className="mt-1 text-ink">{event.format === "Virtual" ? "Fully virtual" : event.format}</dd>
            </div>
            <div>
              <dt className="text-slate">Who can join</dt>
              <dd className="mt-1 text-ink">High school students, any experience level</dd>
            </div>
            <div>
              <dt className="text-slate">Tracks</dt>
              <dd className="mt-1 text-ink">{tracks.join(", ")}</dd>
            </div>
          </dl>

          <div className="flex flex-col gap-3 sm:flex-row">
            {discord && (
              <Button asChild size="lg">
                <ExternalLink href={discord.url}>
                  Get updates on Discord
                  <ExternalLinkIcon aria-hidden strokeWidth={1.5} />
                </ExternalLink>
              </Button>
            )}
            <QueryParamButton param="event" value={event.id} variant="secondary" size="lg">
              Event details
            </QueryParamButton>
          </div>
        </div>
      </div>
    </article>
  );
}

// --- Past event card ---
function EventCard({ event }: { event: EventType }) {
  return (
    <article
      aria-labelledby={`${event.id}-title`}
      className="overflow-hidden rounded-2xl border border-hairline bg-canvas transition-colors duration-150 hover:border-stone"
    >
      <div className="flex flex-col md:flex-row">
        <div className="relative flex h-48 w-full flex-shrink-0 items-center justify-center bg-surface md:h-auto md:min-h-[13rem] md:w-52">
          <Image
            src={event.logo}
            unoptimized={isRemoteImage(event.logo)}
            alt={`${event.name} logo`}
            width={200}
            height={200}
            className="max-h-full max-w-full object-contain p-4"
          />
        </div>
        <div className="flex flex-grow flex-col gap-4 p-5 md:p-6">
          <div className="space-y-1">
            <h3 id={`${event.id}-title`} className="text-lg font-semibold text-ink md:text-xl">
              {event.name}
            </h3>
            <p className="text-sm text-slate">{event.tagline}</p>
          </div>
          <EventFacts event={event} />
          <p className="text-sm leading-relaxed text-slate">{event.cardDescription}</p>
          <div className="mt-auto">
            <QueryParamButton param="event" value={event.id} variant="secondary" size="sm">
              Read more<span className="sr-only"> about {event.name}</span>
            </QueryParamButton>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function EventsPage() {
  const upcomingEvent = nextEvent();
  const past = pastEvents();

  return (
    <>
      {/* Reads ?event= in the browser. It renders nothing until an event is
          open, and the dialog is a fixed overlay, so a null fallback keeps
          the server HTML and the hydrated page identical. */}
      <Suspense fallback={null}>
        <EventModal />
      </Suspense>

      <div className="flex min-h-screen flex-col">
        <div className="flex-grow">
          {/* Page header */}
          <section className="pb-12 pt-20 md:pb-16 md:pt-24">
            <div className="container mx-auto max-w-3xl px-4 text-center">
              <h1 className="mb-6 text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
                Events
              </h1>
              <p className="text-lg text-slate">
                Hackathons for high school students, from our first in {formatMonthYear(firstEvent.startDate)}
                {upcomingEvent ? ` to the next one in ${formatMonthYear(upcomingEvent.startDate)}` : " to today"}.
              </p>
            </div>
          </section>

          {/* Next event */}
          {upcomingEvent && (
            <section aria-labelledby="next-event-heading" className="pb-16 md:pb-24">
              <div className="container mx-auto max-w-5xl px-4">
                <SectionHeader id="next-event-heading" title="Next event" className="mb-8 md:mb-8" />
                <FeaturedEvent event={upcomingEvent} />
              </div>
            </section>
          )}

          {/* Past events */}
          <section aria-labelledby="past-events-heading" className="pb-20 md:pb-24">
            <div className="container mx-auto max-w-5xl px-4">
              <SectionHeader
                id="past-events-heading"
                title="Past events"
                description="Every hackathon we've run so far, with dates, format, and where each one happened."
                className="mb-8 md:mb-8"
              />

              <PastEventsFilter
                events={past.map((event) => ({
                  id: event.id,
                  name: event.name,
                  searchText: [event.name, event.tagline, event.cardDescription, event.fullDescription]
                    .join(" ")
                    .toLowerCase(),
                }))}
                cards={Object.fromEntries(past.map((event) => [event.id, <EventCard key={event.id} event={event} />]))}
              />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
