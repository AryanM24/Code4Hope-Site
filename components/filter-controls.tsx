"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import clsx from "clsx";
import { Button } from "@/components/button-client";

export const ALL = "All";

export type FilterItem = { tab: string; searchText: string };

export function useFilters<T extends FilterItem>(items: readonly T[]) {
  const [tab, setTab] = useState(ALL);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const needle = query.toLowerCase();
    return items.filter(
      (item) => (tab === ALL || item.tab === tab) && (needle === "" || item.searchText.includes(needle))
    );
  }, [items, tab, query]);

  const reset = () => {
    setTab(ALL);
    setQuery("");
  };

  return { tab, setTab, query, setQuery, results, reset };
}

export function FilterTabs({
  label,
  options,
  active,
  onSelect,
}: {
  label: string;
  options: readonly { id: string; label: string }[];
  active: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => onSelect(option.id)}
          aria-pressed={active === option.id}
          className={clsx(
            "h-9 rounded-full px-4 text-sm font-medium transition-colors duration-150 focus-ring focus-visible:ring-offset-0",
            active === option.id
              ? "bg-ink text-inverse"
              : "border border-hairline bg-canvas text-slate hover:bg-surface hover:text-ink"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function SearchField({
  id,
  label,
  value,
  onChange,
  className,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div className={clsx("relative", className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search
        aria-hidden
        strokeWidth={1.5}
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate"
      />
      <input
        id={id}
        type="search"
        placeholder="Search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-full rounded-full border border-control bg-canvas pl-9 pr-4 text-sm text-ink placeholder:text-slate focus-ring focus-visible:ring-offset-0"
      />
    </div>
  );
}

export function NoMatches({
  title,
  headingLevel,
  onReset,
}: {
  title: string;
  headingLevel: "h2" | "h3";
  onReset: () => void;
}) {
  const Heading = headingLevel;
  return (
    <div className="rounded-2xl border border-dashed border-hairline py-12 text-center">
      <Heading className="text-lg font-medium text-ink">{title}</Heading>
      <p className="mt-1 text-slate">Try a different search or filter.</p>
      <Button variant="secondary" size="sm" className="mt-4" onClick={onReset}>
        Reset filters
      </Button>
    </div>
  );
}
