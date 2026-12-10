import { afterAll, beforeAll, describe, expect, it, vi } from "vitest"

import { events } from "@/lib/data/events-data"
import {
  eventHref,
  eventSeries,
  formatEventDate,
  formatEventDates,
  formatMonthYear,
  isUpcoming,
  nextEvent,
  oldestEvent,
  pastEvents,
  resolveEventId,
  validateEvents,
  type EventType,
} from "@/lib/events"
import { llmsFull, llmsIndex } from "@/lib/llms"

const base = events[0]
const withDates = (overrides: Partial<EventType>): EventType => ({ ...base, ...overrides })

describe("formatEventDate", () => {
  it.each([
    ["2025-12-05", "2025-12-05", "short", "Dec 5, 2025"],
    ["2025-12-05", "2025-12-07", "short", "Dec 5–7, 2025"],
    ["2025-06-27", "2025-07-10", "long", "June 27 – July 10, 2025"],
    ["2025-12-30", "2026-01-02", "short", "Dec 30, 2025 – Jan 2, 2026"],
    ["2025-06-27", "2025-07-10", "short", "Jun 27 – Jul 10, 2025"],
  ] as const)("%s to %s (%s) reads %s", (start, end, month, expected) => {
    expect(formatEventDate(start, end, month)).toBe(expected)
  })

  it("uses short months by default", () => {
    expect(formatEventDate("2025-12-05", "2025-12-07")).toBe("Dec 5–7, 2025")
  })
})

describe("formatEventDates and formatMonthYear", () => {
  const rounds = [
    { name: "Online round", startDate: "2025-06-27", endDate: "2025-06-29" },
    { name: "Finals", startDate: "2025-07-10", endDate: "2025-07-10" },
  ] as const

  it("joins rounds with and", () => {
    const event = withDates({ startDate: "2025-06-27", endDate: "2025-07-10", rounds: [...rounds] })
    expect(formatEventDates(event)).toBe("Jun 27–29, 2025 and Jul 10, 2025")
    expect(formatEventDates(event, "long")).toBe("June 27–29, 2025 and July 10, 2025")
  })

  it("uses the event range when there are no rounds", () => {
    const event = withDates({ startDate: "2025-12-05", endDate: "2025-12-07", rounds: undefined })
    expect(formatEventDates(event)).toBe("Dec 5–7, 2025")
  })

  it("names the month and year", () => {
    expect(formatMonthYear("2024-12-14")).toBe("December 2024")
  })
})

describe("event lists", () => {
  const a = withDates({ id: "impactx-27", startDate: "2027-07-10", endDate: "2027-07-12" })
  const b = withDates({ id: "impactx-25", startDate: "2025-12-05", endDate: "2025-12-07" })
  const c = withDates({ id: "impactx-24", startDate: "2024-12-14", endDate: "2024-12-15" })
  const list = [a, b, c] as const

  it("splits past from upcoming on a given day", () => {
    expect(pastEvents(list, "2025-12-07").map((event) => event.id)).toEqual(["impactx-24"])
    expect(pastEvents(list, "2025-12-08").map((event) => event.id)).toEqual(["impactx-25", "impactx-24"])
  })

  it("picks the soonest upcoming event", () => {
    expect(nextEvent(list, "2024-12-01")?.id).toBe("impactx-24")
    expect(nextEvent(list, "2025-01-01")?.id).toBe("impactx-25")
    expect(nextEvent(list, "2028-01-01")).toBeUndefined()
  })

  it("finds the oldest event wherever it is listed", () => {
    expect(oldestEvent([b, c, a]).id).toBe("impactx-24")
    expect(oldestEvent([c, b]).id).toBe("impactx-24")
  })
})

describe("event links", () => {
  it("links to the event dialog", () => {
    expect(eventHref(base)).toBe(`/events?event=${base.id}`)
  })

  it("sends the retired impactx-26 id to ImpactX'27 and leaves others alone", () => {
    expect(resolveEventId("impactx-26")).toBe("impactx-27")
    expect(resolveEventId("impactx-24")).toBe("impactx-24")
    expect(resolveEventId(null)).toBeNull()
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
    ["a date in the wrong format", [withDates({ startDate: "2027-7-10", endDate: "2027-07-12" })], /2027-7-10 is not a real/],
    ["an impossible round date", [withDates({ startDate: "2027-07-10", endDate: "2027-07-12", rounds: [{ name: "Finals", startDate: "2027-07-10", endDate: "2027-07-32" }] })], /2027-07-32 is not a real/],
    ["a round that ends before it starts", [withDates({ startDate: "2027-07-10", endDate: "2027-07-12", rounds: [{ name: "Finals", startDate: "2027-07-12", endDate: "2027-07-11" }] })], /Finals ends before it starts/],
    ["a round that starts before the event", [withDates({ startDate: "2027-07-10", endDate: "2027-07-12", rounds: [{ name: "Finals", startDate: "2027-07-09", endDate: "2027-07-10" }] })], /Finals falls outside 2027-07-10\.\.2027-07-12/],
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

  it("lists every problem on its own line", () => {
    expect(() => validateEvents([withDates({ locations: [], socialImages: [] })])).toThrow(
      `Invalid events in lib/data/events-data.ts:\n- ${base.id}: needs at least one location\n- ${base.id}: needs at least one social image`,
    )
  })

  it("allows two events that start the same day", () => {
    const twin = withDates({ id: "impactx-24" })
    expect(() => validateEvents([base, twin])).not.toThrow()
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
    expect(eventSeries(named("ImpactX'24 Remix"))).toBe("ImpactX'24 Remix")
    expect(eventSeries(named("Hack 2025 Edition"))).toBe("Hack 2025 Edition")
    expect(eventSeries(named("Hack 5"))).toBe("Hack 5")
    expect(eventSeries(named("Hack abcd"))).toBe("Hack abcd")
  })
})

describe("llms text snapshot", () => {
  beforeAll(() => {
    vi.useFakeTimers({ now: new Date("2026-12-10T12:00:00Z") })
  })
  afterAll(() => {
    vi.useRealTimers()
  })

  it("matches the reviewed llms.txt", () => {
    expect(llmsIndex()).toMatchSnapshot()
  })

  it("matches the reviewed llms-full.txt", () => {
    expect(llmsFull()).toMatchSnapshot()
  })
})
