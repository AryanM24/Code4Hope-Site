"use client";

import type React from "react";
import { Fragment, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/button-client";

export type FilterableEvent = {
  id: string;
  name: string;
  searchText: string;
};

// Series tabs and search for the past events list. The cards themselves are
// rendered on the server and passed in, so only this filter ships JavaScript.
export function PastEventsFilter({
  events,
  cards,
}: {
  events: FilterableEvent[];
  cards: Record<string, React.ReactNode>;
}) {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const eventTypes = useMemo(() => {
    const types = new Set(
      events.map((event) => {
        const cleanedName = event.name.replace(/'\d{2}$| \d{4}$/, "");
        // Group every Code4Hope Hackathon under one tab
        if (cleanedName.includes("Code4Hope Hackathon")) return "Code4Hope Hackathon";
        return cleanedName;
      })
    );
    return ["All", "ImpactX", ...Array.from(types).filter((t) => t !== "ImpactX")];
  }, [events]);

  const filteredEvents = useMemo(() => {
    let result = events;
    if (activeTab !== "All") {
      result = result.filter((event) => event.name.includes(activeTab));
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter((event) => event.searchText.includes(query));
    }
    return result;
  }, [activeTab, searchQuery, events]);

  const resetFilters = () => {
    setActiveTab("All");
    setSearchQuery("");
  };

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by event series">
          {eventTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setActiveTab(type)}
              aria-pressed={activeTab === type}
              className={`h-9 rounded-full px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep ${
                activeTab === type
                  ? "bg-primary text-primary-foreground"
                  : "border border-hairline bg-canvas text-slate hover:bg-surface hover:text-ink"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <label htmlFor="event-search" className="sr-only">
            Search past events
          </label>
          <Search
            aria-hidden
            strokeWidth={1.5}
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate"
          />
          <input
            id="event-search"
            type="search"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 w-full rounded-full border border-hairline bg-canvas pl-9 pr-4 text-sm text-ink placeholder:text-slate focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep"
          />
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-hairline py-12 text-center">
          <h3 className="text-lg font-medium text-ink">No events match that</h3>
          <p className="mt-1 text-slate">Try a different search or filter.</p>
          <Button variant="secondary" size="sm" className="mt-4" onClick={resetFilters}>
            Reset filters
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredEvents.map((event) => (
            <Fragment key={event.id}>{cards[event.id]}</Fragment>
          ))}
        </div>
      )}
    </>
  );
}
