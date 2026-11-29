"use client";

import Image from "next/image";
import { ExternalLink, X } from "lucide-react";
import { useId } from "react";
import { useDialog } from "@/components/overlay";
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
export default function EventDetailDialog({
  event,
  exiting,
  onClose,
}: {
  event: EventType;
  exiting: boolean;
  onClose: () => void;
}) {
  const { dialogRef, closeRef } = useDialog(onClose);
  const titleId = useId();
  const descId = useId();

  return (
    <div
      data-lenis-prevent
      className={`${exiting ? "overlay-exit pointer-events-none" : "overlay-enter"} fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className={`${exiting ? "dialog-exit" : "dialog-enter"} flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl bg-canvas shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:rounded-2xl`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-hairline p-5 md:p-6">
          <div className="min-w-0 space-y-2">
            <h2 id={titleId} className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              {event.name}
            </h2>
            <EventDates event={event} className="text-sm text-ink tabular-nums md:text-base" />
            <p id={descId} className="text-sm text-slate md:text-base">
              {event.tagline}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${event.name} details`}
            className="-mr-2 -mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-slate transition-colors duration-150 hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep"
          >
            <X aria-hidden className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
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
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2 md:text-base ${
                          link.type === "primary"
                            ? "bg-primary text-primary-foreground hover:bg-charcoal"
                            : "border border-hairline bg-canvas text-ink hover:bg-surface"
                        }`}
                      >
                        <span>
                          {link.name}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </span>
                        <ExternalLink aria-hidden size={16} strokeWidth={1.5} className="flex-shrink-0" />
                      </a>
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
                          className="h-10 w-10 flex-shrink-0 rounded-full bg-surface object-cover outline outline-1 -outline-offset-1 outline-black/10"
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
        </div>
      </div>
    </div>
  );
}
