import { describe, expect, it } from "vitest"

import { eventSeries, events, formatEventDate, isUpcoming, validateEvents, type EventType } from "@/lib/data/events-data"
import { llmsFull, llmsIndex } from "@/lib/llms"

const base = events[0]
const withDates = (overrides: Partial<EventType>): EventType => ({ ...base, ...overrides })

describe("formatEventDate", () => {
  it.each([
    ["2025-12-05", "2025-12-05", "short", "Dec 5, 2025"],
    ["2025-12-05", "2025-12-07", "short", "Dec 5–7, 2025"],
    ["2025-06-27", "2025-07-10", "long", "June 27 – July 10, 2025"],
    ["2025-12-30", "2026-01-02", "short", "Dec 30, 2025 – Jan 2, 2026"],
  ] as const)("%s to %s (%s) reads %s", (start, end, month, expected) => {
    expect(formatEventDate(start, end, month)).toBe(expected)
  })
})

describe("isUpcoming", () => {
  const event = withDates({ startDate: "2027-07-10", endDate: "2027-07-12" })

  it("is upcoming until its last day ends", () => {
    expect(isUpcoming(event, "2027-07-01")).toBe(true)
    expect(isUpcoming(event, "2027-07-12")).toBe(true)
  })

  it("is past the day after it ends", () => {
    expect(isUpcoming(event, "2027-07-13")).toBe(false)
  })
})

describe("validateEvents", () => {
  it("accepts the published events", () => {
    expect(() => validateEvents(events)).not.toThrow()
  })

  it.each([
    ["an end before the start", [withDates({ startDate: "2027-07-12", endDate: "2027-07-10" })], /endDate is before startDate/],
    ["an impossible date", [withDates({ startDate: "2027-02-30", endDate: "2027-03-01" })], /not a real YYYY-MM-DD date/],
    ["a duplicate id", [base, base], /duplicate id/],
    ["no locations", [withDates({ locations: [] })], /needs at least one location/],
    ["no social images", [withDates({ socialImages: [] })], /needs at least one social image/],
    ["oldest first", [...events].reverse(), /newest first/],
    [
      "a round outside the event",
      [withDates({ rounds: [{ name: "Finals", startDate: "2027-08-01", endDate: "2027-08-01" }] })],
      /falls outside/,
    ],
  ] as const)("rejects %s", (_label, list, message) => {
    expect(() => validateEvents(list)).toThrow(message)
  })
})

describe("llms text", () => {
  const index = llmsIndex()
  const full = llmsFull()

  it.each(events.map((event) => [event.name, event] as const))("lists %s with its dates and status", (_name, event) => {
    expect(index).toContain(`[${event.name}](https://code4hope.net/events?event=${event.id})`)
    expect(full).toContain(`**${event.name}** (id \`${event.id}\`) - ${isUpcoming(event) ? "UPCOMING" : "completed"}`)
    expect(full).toContain(formatEventDate(event.rounds?.[0]?.startDate ?? event.startDate, event.rounds?.[0]?.endDate ?? event.endDate, "long"))
  })
})

describe("eventSeries", () => {
  const named = (name: string) => withDates({ name })
  it("groups years and partner editions under one series", () => {
    expect(eventSeries(named("ImpactX'24"))).toBe("ImpactX")
    expect(eventSeries(named("Code4Hope Hackathon 2025"))).toBe("Code4Hope Hackathon")
    expect(eventSeries(named("Divergent Teams and Code4Hope Hackathon 2025"))).toBe("Code4Hope Hackathon")
    expect(eventSeries(named("Divergent Summit"))).toBe("Divergent Summit")
  })
})
