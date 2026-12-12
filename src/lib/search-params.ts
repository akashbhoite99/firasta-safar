/**
 * Stay search filters and how they are stored in the page address (URL query string).
 * Pure functions with no data access, so both server and client components can use them.
 */
import type { PropertyCategory } from "@/data/types";

export const PAGE_SIZE = 9;

export const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;
export type SortOption = (typeof SORT_OPTIONS)[number]["value"];

export const PROPERTY_TYPES: { slug: string; label: PropertyCategory }[] = [
  { slug: "luxury-villa", label: "Luxury Villa" },
  { slug: "private-pool-villa", label: "Private Pool Villa" },
  { slug: "lakeside-cottage", label: "Lakeside Cottage" },
  { slug: "farmhouse", label: "Farmhouse" },
  { slug: "boutique-resort", label: "Boutique Resort" },
  { slug: "mountain-retreat", label: "Mountain Retreat" },
];

/** Amenity filters. Each matches one or more amenity names used in the property data. */
export const AMENITY_FILTERS = [
  { slug: "pool", label: "Swimming pool", matches: ["Private pool", "Shared pool", "Rooftop pool"] },
  { slug: "pet-friendly", label: "Pet-friendly", matches: ["Pet-friendly"] },
  { slug: "wifi", label: "Wi-Fi", matches: ["Wi-Fi"] },
  { slug: "air-conditioning", label: "Air conditioning", matches: ["Air conditioning"] },
  { slug: "meals", label: "Chef or meals", matches: ["Chef on request", "Seafood chef", "Home-cooked meals", "Restaurant"] },
  { slug: "breakfast", label: "Breakfast included", matches: ["Breakfast included"] },
  { slug: "waterfront", label: "Beach or lake", matches: ["Beach access", "Lake access", "Lake view"] },
  { slug: "bonfire", label: "Bonfire", matches: ["Bonfire"] },
] as const;

export const RATING_OPTIONS = [4.5, 4.7, 4.8] as const;

export const PRICE_BOUNDS = { min: 5000, max: 30000, step: 500 } as const;

export type StayFilters = {
  location: string;
  checkin: string | null;
  checkout: string | null;
  guests: number | null;
  minPrice: number | null;
  maxPrice: number | null;
  types: string[];
  amenities: string[];
  minRating: number | null;
  sort: SortOption;
  view: "grid" | "map";
  show: number;
};

export type RawSearchParams = Record<string, string | string[] | undefined>;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function toInt(value: string | undefined, min: number, max: number) {
  if (!value) return null;
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : null;
}

function toList(value: string | undefined, allowed: readonly string[]) {
  if (!value) return [];
  return [...new Set(value.split(","))].filter((v) => allowed.includes(v));
}

function isValidDate(value: string | undefined): value is string {
  return Boolean(value && ISO_DATE.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`)));
}

export function parseStayFilters(params: RawSearchParams): StayFilters {
  let checkin = first(params.checkin);
  let checkout = first(params.checkout);
  if (!isValidDate(checkin) || !isValidDate(checkout) || checkout <= checkin) {
    checkin = undefined;
    checkout = undefined;
  }

  let minPrice = toInt(first(params.minPrice), PRICE_BOUNDS.min, PRICE_BOUNDS.max);
  let maxPrice = toInt(first(params.maxPrice), PRICE_BOUNDS.min, PRICE_BOUNDS.max);
  if (minPrice === PRICE_BOUNDS.min) minPrice = null;
  if (maxPrice === PRICE_BOUNDS.max) maxPrice = null;
  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) [minPrice, maxPrice] = [maxPrice, minPrice];

  const rating = Number(first(params.rating));
  const sort = first(params.sort);

  return {
    location: (first(params.location) ?? "").trim().slice(0, 80),
    checkin: checkin ?? null,
    checkout: checkout ?? null,
    guests: toInt(first(params.guests), 1, 30),
    minPrice,
    maxPrice,
    types: toList(first(params.type), PROPERTY_TYPES.map((t) => t.slug)),
    amenities: toList(first(params.amenities), AMENITY_FILTERS.map((a) => a.slug)),
    minRating: (RATING_OPTIONS as readonly number[]).includes(rating) ? rating : null,
    sort: SORT_OPTIONS.some((o) => o.value === sort) ? (sort as SortOption) : "recommended",
    view: first(params.view) === "map" ? "map" : "grid",
    show: toInt(first(params.show), PAGE_SIZE, 300) ?? PAGE_SIZE,
  };
}

/** Turn filters back into a query string. Defaults are left out to keep URLs short. */
export function serializeStayFilters(filters: StayFilters): string {
  const q = new URLSearchParams();
  if (filters.location) q.set("location", filters.location);
  if (filters.checkin && filters.checkout) {
    q.set("checkin", filters.checkin);
    q.set("checkout", filters.checkout);
  }
  if (filters.guests) q.set("guests", String(filters.guests));
  if (filters.minPrice !== null) q.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice !== null) q.set("maxPrice", String(filters.maxPrice));
  if (filters.types.length) q.set("type", filters.types.join(","));
  if (filters.amenities.length) q.set("amenities", filters.amenities.join(","));
  if (filters.minRating !== null) q.set("rating", String(filters.minRating));
  if (filters.sort !== "recommended") q.set("sort", filters.sort);
  if (filters.view === "map") q.set("view", "map");
  if (filters.show > PAGE_SIZE) q.set("show", String(filters.show));
  return q.toString();
}

/** Build a link to `basePath` with some filters changed. Changing a filter resets "load more". */
export function stayFiltersHref(basePath: string, filters: StayFilters, changes: Partial<StayFilters> = {}) {
  const resetsPaging = Object.keys(changes).some((k) => k !== "show" && k !== "view");
  const next = { ...filters, ...changes, ...(resetsPaging && !("show" in changes) ? { show: PAGE_SIZE } : {}) };
  const qs = serializeStayFilters(next);
  return qs ? `${basePath}?${qs}` : basePath;
}

export function countNights(checkin: string | null, checkout: string | null) {
  if (!checkin || !checkout) return null;
  const ms = Date.parse(`${checkout}T00:00:00Z`) - Date.parse(`${checkin}T00:00:00Z`);
  return Math.round(ms / 86_400_000);
}

/** Query string that carries the trip details (dates, guests) onto a property page. */
export function tripQuery(filters: Pick<StayFilters, "checkin" | "checkout" | "guests">) {
  const q = new URLSearchParams();
  if (filters.checkin && filters.checkout) {
    q.set("checkin", filters.checkin);
    q.set("checkout", filters.checkout);
  }
  if (filters.guests) q.set("guests", String(filters.guests));
  const s = q.toString();
  return s ? `?${s}` : "";
}

export function activeFilterCount(filters: StayFilters, { ignoreLocation = false } = {}) {
  return (
    (filters.location && !ignoreLocation ? 1 : 0) +
    (filters.checkin ? 1 : 0) +
    (filters.guests ? 1 : 0) +
    (filters.minPrice !== null || filters.maxPrice !== null ? 1 : 0) +
    filters.types.length +
    filters.amenities.length +
    (filters.minRating !== null ? 1 : 0)
  );
}

/** Format an ISO date as "19 Dec" for chips and summaries (timezone-safe). */
export function shortDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
}
