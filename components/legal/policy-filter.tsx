"use client";

import type React from "react";
import { Fragment, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/button-client";
import clsx from "clsx";

export type FilterablePolicy = {
  id: string;
  category: string;
  searchText: string;
};

// Category tabs and search for /legal. The cards are rendered on the server
// and passed in, so only this filter ships JavaScript.
export function PolicyFilter({
  policies,
  cards,
}: {
  policies: FilterablePolicy[];
  cards: Record<string, React.ReactNode>;
}) {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const policyCategories = useMemo(
    () => ["All", ...Array.from(new Set(policies.map((policy) => policy.category)))],
    [policies]
  );

  const filteredPolicies = useMemo(() => {
    let result = policies;
    if (activeTab !== "All") {
      result = result.filter((policy) => policy.category === activeTab);
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter((policy) => policy.searchText.includes(query));
    }
    return result;
  }, [activeTab, searchQuery, policies]);

  const resetFilters = () => {
    setActiveTab("All");
    setSearchQuery("");
  };

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter policies">
          {policyCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveTab(category)}
              aria-pressed={activeTab === category}
              className={clsx(
                "h-9 rounded-full px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep",
                activeTab === category
                  ? "bg-primary text-primary-foreground"
                  : "border border-hairline bg-canvas text-slate hover:bg-surface hover:text-ink"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <label htmlFor="policy-search" className="sr-only">
            Search policies
          </label>
          <Search
            aria-hidden
            strokeWidth={1.5}
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate"
          />
          <input
            id="policy-search"
            type="search"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 w-full rounded-full border border-hairline bg-canvas pl-9 pr-4 text-sm text-ink placeholder:text-slate focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep"
          />
        </div>
      </div>

      {filteredPolicies.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-hairline py-12 text-center">
          <h2 className="text-lg font-medium text-ink">No policies match that</h2>
          <p className="mt-1 text-slate">Try a different search or filter.</p>
          <Button variant="secondary" size="sm" className="mt-4" onClick={resetFilters}>
            Reset filters
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredPolicies.map((policy) => (
            <Fragment key={policy.id}>{cards[policy.id]}</Fragment>
          ))}
        </div>
      )}
    </>
  );
}
