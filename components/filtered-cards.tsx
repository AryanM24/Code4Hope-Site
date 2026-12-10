"use client";

import type React from "react";
import { Fragment } from "react";
import { ALL, FilterTabs, NoMatches, SearchField, useFilters, type FilterItem } from "@/components/filter-controls";

export type FilterableCard = FilterItem & { id: string };

export function FilteredCards({
  items,
  tabs,
  cards,
  filterLabel,
  searchId,
  searchLabel,
  emptyTitle,
  emptyHeadingLevel,
}: {
  items: FilterableCard[];
  tabs: string[];
  cards: Record<string, React.ReactNode>;
  filterLabel: string;
  searchId: string;
  searchLabel: string;
  emptyTitle: string;
  emptyHeadingLevel: "h2" | "h3";
}) {
  const { tab, setTab, query, setQuery, results, reset } = useFilters(items);

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <FilterTabs
          label={filterLabel}
          options={[ALL, ...tabs].map((name) => ({ id: name, label: name }))}
          active={tab}
          onSelect={setTab}
        />
        <SearchField id={searchId} label={searchLabel} value={query} onChange={setQuery} className="w-full md:w-64" />
      </div>

      {results.length === 0 ? (
        <NoMatches title={emptyTitle} headingLevel={emptyHeadingLevel} onReset={reset} />
      ) : (
        <div className="space-y-6">
          {results.map((item) => (
            <Fragment key={item.id}>{cards[item.id]}</Fragment>
          ))}
        </div>
      )}
    </>
  );
}
