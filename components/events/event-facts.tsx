import { CalendarDays, MapPin, Monitor, Users } from "lucide-react";
import { formatEventDate, type EventType } from "@/lib/data/events-data";

// Shared by the server-rendered event cards and the client-side detail dialog,
// so this file has no hooks and no client directive.

export function EventDates({ event, className = "" }: { event: EventType; className?: string }) {
  if (event.rounds) {
    return (
      <ul className={`space-y-1 ${className}`}>
        {event.rounds.map((r) => (
          <li key={r.name}>
            <span className="text-slate">{r.name}:</span> {formatEventDate(r.startDate, r.endDate)}
          </li>
        ))}
      </ul>
    );
  }
  if (event.startDate && event.endDate) {
    return <p className={className}>{formatEventDate(event.startDate, event.endDate)}</p>;
  }
  return null;
}

// Facts list used on cards and in the modal: when, how, where, how many.
export function EventFacts({ event }: { event: EventType }) {
  const rows = [
    { label: "Date", Icon: CalendarDays, value: <EventDates event={event} /> },
    { label: "Format", Icon: Monitor, value: event.format },
    event.location ? { label: "Location", Icon: MapPin, value: event.location } : null,
    event.participants ? { label: "Participants", Icon: Users, value: event.participants } : null,
  ].filter((row): row is NonNullable<typeof row> => row !== null);

  return (
    <dl className="grid gap-2 text-sm text-ink">
      {rows.map(({ label, Icon, value }) => (
        <div key={label} className="flex gap-2">
          <dt className="sr-only">{label}</dt>
          <Icon aria-hidden className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate" strokeWidth={1.5} />
          <dd className="tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
