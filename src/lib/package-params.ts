/**
 * Package search filters and how they are stored in the page address.
 * Pure functions, safe for both server and client components.
 */
import type { PackageTheme, Region } from "@/data/types";
import type { RawSearchParams } from "./search-params";

export const PACKAGE_SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "duration-asc", label: "Duration: shortest first" },
  { value: "duration-desc", label: "Duration: longest first" },
] as const;
export type PackageSort = (typeof PACKAGE_SORT_OPTIONS)[number]["value"];

export const DURATION_OPTIONS = [
  { slug: "up-to-4", label: "Up to 4 nights", min: 1, max: 4 },
  { slug: "5-6", label: "5–6 nights", min: 5, max: 6 },
  { slug: "7-plus", label: "7+ nights", min: 7, max: Infinity },
] as const;
export type DurationSlug = (typeof DURATION_OPTIONS)[number]["slug"];

export const PACKAGE_THEMES: { slug: string; label: PackageTheme }[] = [
  { slug: "family", label: "Family" },
  { slug: "honeymoon", label: "Honeymoon" },
  { slug: "group", label: "Group" },
  { slug: "adventure", label: "Adventure" },
];

export const REGION_OPTIONS: { value: Region; label: string }[] = [
  { value: "india", label: "India" },
  { value: "international", label: "International" },
];

/** Starting price per person, in INR */
export const PACKAGE_PRICE_BOUNDS = { min: 10000, max: 60000, step: 1000 } as const;

export type PackageFilters = {
  destination: string | null;
  durations: DurationSlug[];
  minPrice: number | null;
  maxPrice: number | null;
  themes: string[];
  region: Region | null;
  sort: PackageSort;
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function toInt(value: string | undefined, min: number, max: number) {
  if (!value) return null;
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : null;
}

function toList<T extends string>(value: string | undefined, allowed: readonly T[]): T[] {
  if (!value) return [];
  return [...new Set(value.split(","))].filter((v): v is T => (allowed as readonly string[]).includes(v));
}

export function parsePackageFilters(params: RawSearchParams): PackageFilters {
  const { min, max } = PACKAGE_PRICE_BOUNDS;
  let minPrice = toInt(first(params.minPrice), min, max);
  let maxPrice = toInt(first(params.maxPrice), min, max);
  if (minPrice === min) minPrice = null;
  if (maxPrice === max) maxPrice = null;
  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) [minPrice, maxPrice] = [maxPrice, minPrice];

  const destination = first(params.destination);
  const region = first(params.region);
  const sort = first(params.sort);

  return {
    destination: destination && /^[a-z0-9-]{1,60}$/.test(destination) ? destination : null,
    durations: toList(first(params.duration), DURATION_OPTIONS.map((d) => d.slug)),
    minPrice,
    maxPrice,
    themes: toList(first(params.theme), PACKAGE_THEMES.map((t) => t.slug)),
    region: REGION_OPTIONS.some((r) => r.value === region) ? (region as Region) : null,
    sort: PACKAGE_SORT_OPTIONS.some((o) => o.value === sort) ? (sort as PackageSort) : "recommended",
  };
}

export function serializePackageFilters(filters: PackageFilters) {
  const q = new URLSearchParams();
  if (filters.destination) q.set("destination", filters.destination);
  if (filters.durations.length) q.set("duration", filters.durations.join(","));
  if (filters.minPrice !== null) q.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice !== null) q.set("maxPrice", String(filters.maxPrice));
  if (filters.themes.length) q.set("theme", filters.themes.join(","));
  if (filters.region) q.set("region", filters.region);
  if (filters.sort !== "recommended") q.set("sort", filters.sort);
  return q.toString();
}

export function packageFiltersHref(basePath: string, filters: PackageFilters, changes: Partial<PackageFilters> = {}) {
  const qs = serializePackageFilters({ ...filters, ...changes });
  return qs ? `${basePath}?${qs}` : basePath;
}

export function activePackageFilterCount(filters: PackageFilters) {
  return (
    (filters.destination ? 1 : 0) +
    filters.durations.length +
    (filters.minPrice !== null || filters.maxPrice !== null ? 1 : 0) +
    filters.themes.length +
    (filters.region ? 1 : 0)
  );
}

/** "5N/6D" */
/** "5N/6D", or null while the duration isn't confirmed */
export function durationLabel(nights: number | null, days: number | null) {
  return nights === null || days === null ? null : `${nights}N/${days}D`;
}

export const DETAILS_ON_ENQUIRY = "Details on enquiry";
