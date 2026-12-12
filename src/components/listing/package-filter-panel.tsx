"use client";

import {
  DURATION_OPTIONS,
  PACKAGE_PRICE_BOUNDS,
  PACKAGE_THEMES,
  REGION_OPTIONS,
  packageFiltersHref,
  type DurationSlug,
  type PackageFilters,
} from "@/lib/package-params";
import type { Region } from "@/data/types";
import { cn } from "@/lib/utils";
import { Checkbox, PriceRange, Section } from "./filter-panel";
import { useListing } from "./listing-provider";

type DestinationOption = { slug: string; name: string; region: Region };

export function PackageFilterPanel({
  filters,
  basePath,
  destinations,
}: {
  filters: PackageFilters;
  basePath: string;
  destinations: DestinationOption[];
}) {
  const { navigate } = useListing();
  const apply = (changes: Partial<PackageFilters>) => navigate(packageFiltersHref(basePath, filters, changes));

  function toggle<T extends string>(list: T[], value: T) {
    return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
  }

  const visibleDestinations = filters.region ? destinations.filter((d) => d.region === filters.region) : destinations;

  return (
    <div className="divide-y divide-line">
      <Section title="Where">
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="India or international">
          {[{ value: null, label: "All" }, ...REGION_OPTIONS].map((option) => {
            const selected = filters.region === option.value;
            return (
              <button
                key={option.label}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  const region = option.value as Region | null;
                  const keepDestination = destinations.find((d) => d.slug === filters.destination)?.region === region;
                  apply({ region, destination: region && !keepDestination ? null : filters.destination });
                }}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                  selected ? "border-ocean bg-ocean text-white" : "border-line text-charcoal hover:border-ocean",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <label className="mt-4 block text-xs font-medium text-charcoal/70">
          Destination
          <select
            value={filters.destination ?? ""}
            onChange={(e) => apply({ destination: e.target.value || null })}
            className="mt-1 h-11 w-full cursor-pointer rounded-xl border border-line bg-white px-3 text-sm text-charcoal focus:border-ocean focus:outline-none"
          >
            <option value="">All destinations</option>
            {visibleDestinations.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
      </Section>

      <Section title="Duration">
        <div className="space-y-2.5">
          {DURATION_OPTIONS.map((d) => (
            <Checkbox
              key={d.slug}
              label={d.label}
              checked={filters.durations.includes(d.slug)}
              onChange={() => apply({ durations: toggle<DurationSlug>(filters.durations, d.slug) })}
            />
          ))}
        </div>
      </Section>

      <Section title="Price per person">
        <PriceRange
          key={`${filters.minPrice}-${filters.maxPrice}`}
          min={filters.minPrice}
          max={filters.maxPrice}
          bounds={PACKAGE_PRICE_BOUNDS}
          unitLabel="per person"
          onCommit={(minPrice, maxPrice) => apply({ minPrice, maxPrice })}
        />
        <p className="mt-3 text-xs text-charcoal/60">Starting prices, before GST.</p>
      </Section>

      <Section title="Theme">
        <div className="space-y-2.5">
          {PACKAGE_THEMES.map((t) => (
            <Checkbox
              key={t.slug}
              label={t.label}
              checked={filters.themes.includes(t.slug)}
              onChange={() => apply({ themes: toggle(filters.themes, t.slug) })}
            />
          ))}
        </div>
      </Section>
    </div>
  );
}

export function PackageSortSelect({
  filters,
  basePath,
  options,
}: {
  filters: PackageFilters;
  basePath: string;
  options: readonly { value: string; label: string }[];
}) {
  const { navigate } = useListing();
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="hidden text-charcoal/70 sm:inline">Sort by</span>
      <span className="sr-only sm:hidden">Sort by</span>
      <select
        value={filters.sort}
        onChange={(e) =>
          navigate(packageFiltersHref(basePath, filters, { sort: e.target.value as PackageFilters["sort"] }))
        }
        className="h-10 cursor-pointer rounded-full border border-line bg-white pl-4 pr-8 text-sm font-semibold text-charcoal shadow-sm hover:border-ocean focus:border-ocean focus:outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
