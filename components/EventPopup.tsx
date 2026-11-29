"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { X, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { upcomingEvents } from "@/lib/data/home-data";

interface EventPopupProps {
  eventPageUrl?: string;
  eventName?: string;
  eventDate?: string;
}

const STORAGE_KEY = "eventPopupDismissed";
const EASE = [0.22, 1, 0.36, 1] as const;

// Defaults come from the next event in home-data, so the popup never
// advertises something vague like "Coming soon".
const nextEvent = [...upcomingEvents]
  .filter((event) => !event.isOver)
  .sort((a, b) => a.startDate.localeCompare(b.startDate))[0];

function wasDismissed() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "true");
  } catch {
    // Storage can be unavailable (private mode); the popup just shows again.
  }
}

const EventPopup: React.FC<EventPopupProps> = ({
  eventPageUrl = nextEvent?.link ?? "/events",
  eventName = nextEvent?.title ?? "Our next hackathon",
  eventDate = nextEvent?.date ?? "",
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    // Too intrusive on small screens.
    if (isMobile) return;

    const timer = setTimeout(() => {
      if (!wasDismissed()) setIsVisible(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, [isMobile]);

  useEffect(() => {
    if (!isVisible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isVisible]);

  function dismiss() {
    setIsVisible(false);
    rememberDismissal();
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4, transition: { duration: 0.15, ease: EASE } }}
          transition={{ duration: 0.25, ease: EASE }}
          className="fixed bottom-6 right-6 z-50 w-[min(24rem,calc(100vw-3rem))] rounded-2xl border border-hairline bg-canvas p-5 shadow-modal"
          role="dialog"
          aria-labelledby="event-popup-title"
          aria-describedby="event-popup-description"
        >
          <button
            type="button"
            onClick={dismiss}
            className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full text-slate transition-colors hover:bg-surface hover:text-ink"
            aria-label="Close"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>

          <p className="eyebrow">Next hackathon</p>
          <h2 id="event-popup-title" className="mt-1 pr-8 text-xl font-semibold text-ink">
            {eventName}
          </h2>
          {eventDate ? (
            <p className="mt-2 flex items-center gap-2 text-sm text-slate">
              <CalendarDays className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              {eventDate}
              {nextEvent?.location ? ` · ${nextEvent.location}` : null}
            </p>
          ) : null}
          <p id="event-popup-description" className="mt-3 text-sm leading-6 text-slate">
            Open to high school students at any experience level. Details and registration are on
            the event page.
          </p>
          <div className="mt-5 flex gap-2">
            <Button asChild>
              <Link href={eventPageUrl} onClick={dismiss}>
                See the event
              </Link>
            </Button>
            <Button variant="ghost" onClick={dismiss}>
              Not now
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EventPopup;
