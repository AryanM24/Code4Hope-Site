import type { StaticImageData } from "next/image";

import { events } from "@/lib/data/events-data"

;

type IsoDate = `${number}-${number}-${number}`;
type EventLink = { name: string; url: string; type: "primary" | "secondary" };
type Round = { name: string; startDate: IsoDate; endDate: IsoDate };
export type EventLocation =
  | { kind: "virtual" }
  | { kind: "venue"; name: string; locality: string; region: string; country: string };

export interface EventType {
  id: "impactx-27" | "impactx-25" | "divergent-c4h-2025" | "c4h-2025" | "impactx-24";
  name: string;
  startDate: IsoDate;
  endDate: IsoDate;
  rounds?: Round[];
  format: "Virtual" | "In person" | "Hybrid";
  locations: EventLocation[];
  location?: string;
  participants?: string;
  tagline: string;
  cardDescription: string;
  logo: string | StaticImageData;
  thumbnail?: string | StaticImageData;
  socialImages: string[];
  summary: string;
  profile: string[];
  registrationFeeUsd?: number;
  fullDescription: string;
  prizes: { tier: string; value: string }[];
  judges?: { name: string; title: string; image: string }[];
  schedule?: { time: string; event: string }[];
  sponsors: { name: string; logo: string }[];
  links?: EventLink[];
  faq: { question: string; answer: string }[];
  videoEmbed?: string;
}

export function formatMonthYear(iso: string) {
  return new Date(iso).toLocaleString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
}

export function formatEventDate(start: string, end: string, month: "short" | "long" = "short") {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const monthOf = (d: Date) => d.toLocaleString("en-US", { month, timeZone: "UTC" });
  const startYear = startDate.getUTCFullYear();
  const endYear = endDate.getUTCFullYear();

  if (start === end) {
    return `${monthOf(startDate)} ${startDate.getUTCDate()}, ${endYear}`;
  }
  if (startYear !== endYear) {
    return `${monthOf(startDate)} ${startDate.getUTCDate()}, ${startYear} – ${monthOf(endDate)} ${endDate.getUTCDate()}, ${endYear}`;
  }
  if (startDate.getUTCMonth() === endDate.getUTCMonth()) {
    return `${monthOf(startDate)} ${startDate.getUTCDate()}–${endDate.getUTCDate()}, ${endYear}`;
  }
  return `${monthOf(startDate)} ${startDate.getUTCDate()} – ${monthOf(endDate)} ${endDate.getUTCDate()}, ${endYear}`;
}

export function formatEventDates(event: EventType, month: "short" | "long" = "short") {
  if (event.rounds) return event.rounds.map((round) => formatEventDate(round.startDate, round.endDate, month)).join(" and ");
  return formatEventDate(event.startDate, event.endDate, month);
}

const today = () => new Date().toISOString().slice(0, 10);

export function isUpcoming(event: EventType, on: string = today()) {
  return event.endDate >= on;
}

export function validateEvents(list: readonly EventType[]) {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const event of list) {
    if (ids.has(event.id)) problems.push(`${event.id}: duplicate id`);
    ids.add(event.id);
    const dates = [event.startDate, event.endDate, ...(event.rounds ?? []).flatMap((r) => [r.startDate, r.endDate])];
    for (const date of dates) {
      const parsed = new Date(`${date}T00:00:00Z`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
        problems.push(`${event.id}: ${date} is not a real YYYY-MM-DD date`);
      }
    }
    if (event.endDate < event.startDate) problems.push(`${event.id}: endDate is before startDate`);
    for (const round of event.rounds ?? []) {
      if (round.endDate < round.startDate) problems.push(`${event.id}: ${round.name} ends before it starts`);
      if (round.startDate < event.startDate || round.endDate > event.endDate) {
        problems.push(`${event.id}: ${round.name} falls outside ${event.startDate}..${event.endDate}`);
      }
    }
    if (event.locations.length === 0) problems.push(`${event.id}: needs at least one location`);
    if (event.socialImages.length === 0) problems.push(`${event.id}: needs at least one social image`);
  }
  list.forEach((event, index) => {
    const newer = list[index - 1];
    if (newer && event.startDate > newer.startDate) problems.push(`${event.id}: events must be listed newest first`);
  });
  if (problems.length > 0) throw new Error(`Invalid events in lib/data/events-data.ts:\n- ${problems.join("\n- ")}`);
}

validateEvents(events);

export const oldestEvent = (list: readonly [EventType, ...EventType[]]) =>
  list.reduce((oldest, event) => (event.startDate < oldest.startDate ? event : oldest));
export const firstEvent = oldestEvent(events);
export const pastEvents = (list: readonly EventType[] = events, on: string = today()) =>
  list.filter((event) => !isUpcoming(event, on));
export const nextEvent = (list: readonly EventType[] = events, on: string = today()) =>
  list.filter((event) => isUpcoming(event, on)).sort((a, b) => a.startDate.localeCompare(b.startDate))[0];

export function eventSeries(event: EventType) {
  const series = event.name.replace(/'\d{2}$| \d{4}$/, "");
  return series.includes("Code4Hope Hackathon") ? "Code4Hope Hackathon" : series;
}

export function eventHref(event: EventType) {
  return `/events?event=${event.id}`;
}

// Old links to the event before it moved to summer 2027 still resolve.
export function resolveEventId(rawId: string | null) {
  return rawId === "impactx-26" ? "impactx-27" : rawId;
}
