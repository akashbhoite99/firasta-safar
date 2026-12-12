/**
 * Data-access layer. Every page reads data through these functions, never from /data directly,
 * so switching from mock data to Supabase only changes this file.
 */
import { blockedDates } from "@/data/availability";
import { collections } from "@/data/collections";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { weekendGetaways } from "@/data/getaways";
import { properties } from "@/data/properties";
import { testimonials } from "@/data/testimonials";
import type { Destination, Property, WeekendGetaway } from "@/data/types";
import { AMENITY_FILTERS, PROPERTY_TYPES, countNights, type StayFilters } from "@/lib/search-params";

export type DestinationWithStats = Destination & { stayCount: number; startingPrice: number | null };

export type WeekendGetawayDetails = WeekendGetaway & {
  destination: Destination;
  startingPrice: number | null;
  featuredProperties: Property[];
};

function propertiesIn(destinationSlug: string) {
  return properties.filter((p) => p.destinationSlug === destinationSlug);
}

function lowestPrice(list: Property[]) {
  return list.length ? Math.min(...list.map((p) => p.pricePerNight)) : null;
}

export async function getFeaturedDestinations(): Promise<DestinationWithStats[]> {
  return destinations
    .filter((d) => d.featured)
    .map((d) => {
      const stays = propertiesIn(d.slug);
      return { ...d, stayCount: stays.length, startingPrice: lowestPrice(stays) };
    });
}

export async function getDestinationNames(): Promise<string[]> {
  return destinations.map((d) => d.name);
}

export async function getFeaturedProperties(limit = 8): Promise<Property[]> {
  return properties
    .filter((p) => p.featured)
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    .slice(0, limit);
}

export async function getCollections() {
  return collections.map((c) => ({
    ...c,
    stayCount: properties.filter((p) => p.collectionSlugs.includes(c.slug)).length,
  }));
}

export async function getExperiences() {
  return experiences;
}

export async function getWeekendGetaways(): Promise<WeekendGetawayDetails[]> {
  return weekendGetaways.flatMap((g) => {
    const destination = destinations.find((d) => d.slug === g.destinationSlug);
    if (!destination) return [];
    const stays = propertiesIn(g.destinationSlug).sort((a, b) => b.rating - a.rating);
    return [{ ...g, destination, startingPrice: lowestPrice(stays), featuredProperties: stays.slice(0, 2) }];
  });
}

export async function getTestimonials() {
  return testimonials.map((t) => ({
    ...t,
    property: properties.find((p) => p.slug === t.propertySlug) ?? null,
  }));
}

export async function getDestination(slug: string) {
  const destination = destinations.find((d) => d.slug === slug);
  if (!destination) return null;
  const stays = propertiesIn(slug);
  return { ...destination, stayCount: stays.length, startingPrice: lowestPrice(stays) };
}

export async function getAllDestinations(): Promise<DestinationWithStats[]> {
  return destinations.map((d) => {
    const stays = propertiesIn(d.slug);
    return { ...d, stayCount: stays.length, startingPrice: lowestPrice(stays) };
  });
}

export async function getDestinationSlugs() {
  return destinations.map((d) => d.slug);
}

export async function getCollection(slug: string) {
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) return null;
  return { ...collection, stayCount: properties.filter((p) => p.collectionSlugs.includes(slug)).length };
}

export async function getCollectionSlugs() {
  return collections.map((c) => c.slug);
}

/** Is the property free for every night from check-in up to (not including) check-out? */
function isAvailable(propertyId: string, checkin: string, checkout: string) {
  return !blockedDates.some((b) => b.propertyId === propertyId && checkin < b.end && b.start < checkout);
}

function matchesLocation(p: Property, query: string) {
  const q = query.toLowerCase();
  const destination = destinations.find((d) => d.slug === p.destinationSlug);
  return [p.name, p.location, p.state, destination?.name ?? "", p.destinationSlug.replace(/-/g, " ")].some((field) =>
    field.toLowerCase().includes(q),
  );
}

export type StaySearchScope = { destinationSlug?: string; collectionSlug?: string };

export type StaySearchResult = {
  /** Results for the current "load more" page */
  properties: Property[];
  /** Every match, for the map and counts */
  allMatches: Property[];
  total: number;
  /** Stays in scope before any filters, to tell "no stays here" apart from "no matches" */
  scopeTotal: number;
  nights: number | null;
};

export async function searchStays(filters: StayFilters, scope: StaySearchScope = {}): Promise<StaySearchResult> {
  const inScope = properties.filter(
    (p) =>
      (!scope.destinationSlug || p.destinationSlug === scope.destinationSlug) &&
      (!scope.collectionSlug || p.collectionSlugs.includes(scope.collectionSlug)),
  );

  const typeLabels = PROPERTY_TYPES.filter((t) => filters.types.includes(t.slug)).map((t) => t.label);
  const amenityGroups = AMENITY_FILTERS.filter((a) => filters.amenities.includes(a.slug));

  const matches = inScope.filter((p) => {
    if (filters.location && !matchesLocation(p, filters.location)) return false;
    if (filters.guests && p.maxGuests < filters.guests) return false;
    if (filters.minPrice !== null && p.pricePerNight < filters.minPrice) return false;
    if (filters.maxPrice !== null && p.pricePerNight > filters.maxPrice) return false;
    if (typeLabels.length && !typeLabels.includes(p.category)) return false;
    if (!amenityGroups.every((group) => group.matches.some((name) => p.amenities.includes(name)))) return false;
    if (filters.minRating !== null && p.rating < filters.minRating) return false;
    if (filters.checkin && filters.checkout && !isAvailable(p.id, filters.checkin, filters.checkout)) return false;
    return true;
  });

  const sorted = [...matches].sort((a, b) => {
    if (filters.sort === "price-asc") return a.pricePerNight - b.pricePerNight;
    if (filters.sort === "price-desc") return b.pricePerNight - a.pricePerNight;
    return Number(b.featured) - Number(a.featured) || b.rating - a.rating || b.reviewCount - a.reviewCount;
  });

  return {
    properties: sorted.slice(0, filters.show),
    allMatches: sorted,
    total: sorted.length,
    scopeTotal: inScope.length,
    nights: countNights(filters.checkin, filters.checkout),
  };
}

export async function getPopularDestinationLinks(limit = 6) {
  return destinations.slice(0, limit).map((d) => ({ label: d.name, href: `/destinations/${d.slug}` }));
}
