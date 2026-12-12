"use client";

import Link from "next/link";
import { LayoutGrid, Map as MapIcon } from "lucide-react";
import { SORT_OPTIONS, stayFiltersHref, type SortOption, type StayFilters } from "@/lib/search-params";
import { cn } from "@/lib/utils";
import { useListing } from "./listing-provider";

export function SortSelect({ filters, basePath }: { filters: StayFilters; basePath: string }) {
  const { navigate } = useListing();
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="hidden text-charcoal/70 sm:inline">Sort by</span>
      <span className="sr-only sm:hidden">Sort by</span>
      <select
        value={filters.sort}
        onChange={(e) => navigate(stayFiltersHref(basePath, filters, { sort: e.target.value as SortOption }))}
        className="h-10 cursor-pointer rounded-full border border-line bg-white pl-4 pr-8 text-sm font-semibold text-charcoal shadow-sm hover:border-ocean focus:border-ocean focus:outline-none"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ViewToggle({ filters, basePath }: { filters: StayFilters; basePath: string }) {
  const options = [
    { view: "grid" as const, label: "Grid", Icon: LayoutGrid },
    { view: "map" as const, label: "Map", Icon: MapIcon },
  ];
  return (
    <div className="flex rounded-full border border-line bg-white p-1 shadow-sm" role="group" aria-label="Results view">
      {options.map(({ view, label, Icon }) => {
        const active = filters.view === view;
        return (
          <Link
            key={view}
            href={stayFiltersHref(basePath, filters, { view })}
            scroll={false}
            replace
            aria-current={active ? "true" : undefined}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors",
              active ? "bg-ocean text-white" : "text-charcoal hover:bg-surface",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </Link>
        );
      })}
    </div>
  );
}
