"use client";

import Image from "next/image";
import { ExternalLink as ExternalLinkIcon } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { DialogShell } from "@/components/dialog-shell";
import { EventDates, EventFacts } from "@/components/events/event-facts";
import { YouTubeFacade } from "@/components/youtube-facade";
import type { EventType } from "@/lib/data/events-data";
import { isRemoteImage } from "@/lib/remote-image";

// The event detail dialog. Loaded on demand by <EventModal> the first time a
// visitor opens an event, so none of this is in the page's initial JavaScript.

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-3 text-lg font-semibold text-ink">{children}</h3>;
}

// --- Event detail modal ---
export function EventDetailDialog({
  event,
  exiting,
  onClose,
}: {
  event: EventType;
  exiting: boolean;
  onClose: () => void;
}) {
  return (
    <DialogShell
      title={event.name}
      meta={<EventDates event={event} className="text-sm text-ink tabular-nums md:text-base" />}
      description={event.tagline}
      closeLabel={`Close ${event.name} details`}
      width="max-w-4xl"
      exiting={exiting}
      onClose={onClose}
    >
          <div className="grid grid-cols-1 gap-8 p-5 md:p-6 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              {event.videoEmbed && (
                <YouTubeFacade src={event.videoEmbed} title={`${event.name} video`} />
              )}

              <section>
                <SectionHeading>About</SectionHeading>
                <p className="text-sm leading-relaxed text-slate md:text-base">{event.fullDescription}</p>
              </section>

              {event.links && event.links.length > 0 && (
                <section>
                  <SectionHeading>Links</SectionHeading>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {event.links.map((link) => (
                      <ExternalLink
                        key={link.name}
                        href={link.url}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-150 focus-ring md:text-base ${
                          link.type === "primary"
                            ? "bg-ink text-inverse hover:bg-charcoal"
                            : "border border-hairline bg-canvas text-ink hover:bg-surface"
                        }`}
                      >
                        <span>{link.name}</span>
                        <ExternalLinkIcon aria-hidden size={16} strokeWidth={1.5} className="flex-shrink-0" />
                      </ExternalLink>
                    ))}
                  </div>
                </section>
              )}

              {event.schedule && event.schedule.length > 0 && (
                <section>
                  <SectionHeading>Schedule</SectionHeading>
                  <div className="space-y-3">
                    {event.schedule.map((item) => (
                      <div key={item.event} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                        <div className="text-sm font-medium text-ink sm:min-w-[140px]">{item.time}</div>
                        <div className="text-sm text-slate sm:text-base">{item.event}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {event.faq.length > 0 && (
                <section>
                  <SectionHeading>FAQ</SectionHeading>
                  <dl className="space-y-4">
                    {event.faq.map((item) => (
                      <div key={item.question} className="space-y-1">
                        <dt className="text-sm font-medium text-ink md:text-base">{item.question}</dt>
                        <dd className="text-sm leading-relaxed text-slate">{item.answer}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6 lg:col-span-1">
              <section className="rounded-xl border border-hairline p-4">
                <h3 className="mb-3 text-base font-semibold text-ink">At a glance</h3>
                <EventFacts event={event} />
              </section>

              {event.prizes.length > 0 && (
                <section className="rounded-xl bg-surface p-4">
                  <h3 className="mb-3 text-base font-semibold text-ink">Prizes</h3>
                  <ul className="space-y-3">
                    {event.prizes.map((p) => (
                      <li key={p.tier} className="space-y-1">
                        <div className="text-sm font-medium text-ink">{p.tier}</div>
                        <div className="text-xs leading-relaxed text-slate">{p.value}</div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {event.judges && event.judges.length > 0 && (
                <section>
                  <h3 className="mb-3 text-base font-semibold text-ink">Judges</h3>
                  <ul className="space-y-3">
                    {event.judges.map((j) => (
                      <li key={j.name} className="flex items-center gap-3">
                        <Image
                          src={j.image}
                          unoptimized={isRemoteImage(j.image)}
                          alt=""
                          width={40}
                          height={40}
                          className="h-10 w-10 flex-shrink-0 rounded-full bg-surface object-cover outline outline-1 -outline-offset-1 outline-image-outline"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-ink">{j.name}</p>
                          <p className="text-xs leading-snug text-slate">{j.title}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {event.sponsors.length > 0 && (
                <section>
                  <h3 className="mb-3 text-base font-semibold text-ink">Sponsors</h3>
                  <ul className="space-y-3">
                    {event.sponsors.map((s) => (
                      <li key={s.name} className="flex items-center gap-3">
                        <div className="relative h-10 w-10 flex-shrink-0">
                          <Image
                            src={s.logo}
                            unoptimized={isRemoteImage(s.logo)}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-contain"
                          />
                        </div>
                        <span className="text-sm text-ink">{s.name}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
    </DialogShell>
  );
}
