import Link from "next/link";
import { X } from "lucide-react";
import {
  AMENITY_FILTERS,
  PROPERTY_TYPES,
  shortDate,
  stayFiltersHref,
  type StayFilters,
} from "@/lib/search-params";
import { formatINR } from "@/lib/utils";

type Chip = { label: string; changes: Partial<StayFilters> };

/** Removable chips for every active filter, plus "Clear all" */
export function ActiveFilters({
  filters,
  basePath,
  showLocation,
  clearHref,
}: {
  filters: StayFilters;
  basePath: string;
  showLocation: boolean;
  clearHref: string;
}) {
  const chips: Chip[] = [];
  if (showLocation && filters.location) chips.push({ label: `“${filters.location}”`, changes: { location: "" } });
  if (filters.checkin && filters.checkout)
    chips.push({
      label: `${shortDate(filters.checkin)} – ${shortDate(filters.checkout)}`,
      changes: { checkin: null, checkout: null },
    });
  if (filters.guests) chips.push({ label: `${filters.guests}+ guests`, changes: { guests: null } });
  if (filters.minPrice !== null || filters.maxPrice !== null) {
    const label =
      filters.minPrice !== null && filters.maxPrice !== null
        ? `${formatINR(filters.minPrice)} – ${formatINR(filters.maxPrice)}`
        : filters.minPrice !== null
          ? `From ${formatINR(filters.minPrice)}`
          : `Up to ${formatINR(filters.maxPrice!)}`;
    chips.push({ label, changes: { minPrice: null, maxPrice: null } });
  }
  for (const slug of filters.types) {
    const type = PROPERTY_TYPES.find((t) => t.slug === slug);
    if (type) chips.push({ label: type.label, changes: { types: filters.types.filter((t) => t !== slug) } });
  }
  for (const slug of filters.amenities) {
    const amenity = AMENITY_FILTERS.find((a) => a.slug === slug);
    if (amenity) chips.push({ label: amenity.label, changes: { amenities: filters.amenities.filter((a) => a !== slug) } });
  }
  if (filters.minRating !== null) chips.push({ label: `Rated ${filters.minRating}+`, changes: { minRating: null } });

  if (chips.length === 0) return null;

  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Active filters">
      {chips.map((chip) => (
        <li key={chip.label}>
          <Link
            href={stayFiltersHref(basePath, filters, chip.changes)}
            scroll={false}
            replace
            className="inline-flex items-center gap-1.5 rounded-full bg-ocean/10 py-1.5 pl-3 pr-2 text-sm font-medium text-ocean-deep transition-colors hover:bg-ocean/20"
          >
            {chip.label}
            <X className="size-3.5" aria-hidden />
            <span className="sr-only">Remove filter</span>
          </Link>
        </li>
      ))}
      <li>
        <Link href={clearHref} scroll={false} replace className="px-2 text-sm font-semibold text-charcoal underline hover:text-ocean">
          Clear all
        </Link>
      </li>
    </ul>
  );
}
