"use client";

import dynamic from "next/dynamic";
import { useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { usePresence, setQueryParam } from "@/components/overlay";
import { events } from "@/lib/data/events-data"

;
import { resolveEventId } from "@/lib/events"

;

// The dialog's code is only fetched when a visitor opens an event.
const EventDetailDialog = dynamic(() => import("./event-detail-dialog").then((module) => module.EventDetailDialog), { ssr: false });

// Shows the detail dialog for ?event=<id>. Reading the query string is the only
// thing on /events that has to wait for the browser, so it lives in this small
// component (under its own Suspense boundary on the page) and renders nothing
// in the server HTML: the dialog is a fixed overlay, so the page layout never
// moves when it appears.
export function EventModal() {
  const searchParams = useSearchParams();
  const eventId = resolveEventId(searchParams.get("event"));
  const selected = (eventId && events.find((e) => e.id === eventId)) || null;
  const { item, exiting } = usePresence(selected);

  const close = useCallback(() => setQueryParam("event", null), []);

  if (!item) return null;
  return <EventDetailDialog key={item.id} event={item} exiting={exiting} onClose={close} />;
}
