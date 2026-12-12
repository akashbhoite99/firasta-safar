/**
 * Data-access layer. Every page reads data through these functions, never from /data directly,
 * so switching from mock data to Supabase only changes this file.
 */
import { collections } from "@/data/collections";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { packages } from "@/data/packages";
import { propertyDetails } from "@/data/property-details";
import { weekendGetaways } from "@/data/getaways";
import { properties } from "@/data/properties";
import { testimonials } from "@/data/testimonials";
import type { Destination, Property, Region, TourPackage, WeekendGetaway } from "@/data/types";
import { DURATION_OPTIONS, PACKAGE_THEMES, type PackageFilters } from "@/lib/package-params";
import { AMENITY_FILTERS, PROPERTY_TYPES, type StayFilters } from "@/lib/search-params";

export type DestinationWithStats = Destination & {
  stayCount: number;
  /** Lowest nightly rate among the destination's stays */
  startingPrice: number | null;
  packageCount: number;
};

function withStats(d: Destination): DestinationWithStats {
  const stays = propertiesIn(d.slug);
  return {
    ...d,
    stayCount: stays.length,
    startingPrice: lowestPrice(stays),
    packageCount: packages.filter((p) => p.destinationSlugs.includes(d.slug)).length,
  };
}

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
  return destinations.filter((d) => d.featured).map(withStats);
}

/** Names for the stay search suggestions: only destinations that actually have stays */
export async function getDestinationNames(): Promise<string[]> {
  return destinations.filter((d) => propertiesIn(d.slug).length > 0).map((d) => d.name);
}

/**
 * A destination with no stays whose name matches a stay search, e.g. "Bali",
 * so /stays can point to its packages instead of "no matches".
 */
export async function findStaylessDestination(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  const match = destinations.find((d) => d.name.toLowerCase() === q || d.slug.replace(/-/g, " ") === q);
  return match && propertiesIn(match.slug).length === 0 ? match : null;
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
  return destination ? withStats(destination) : null;
}

export async function getAllDestinations(): Promise<DestinationWithStats[]> {
  return destinations.map(withStats);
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
  };
}

export async function getPopularDestinationLinks(limit = 6) {
  return destinations.slice(0, limit).map((d) => ({ label: d.name, href: `/destinations/${d.slug}` }));
}

/* ---------- Stay detail pages ---------- */

export async function getProperty(slug: string): Promise<Property | null> {
  return properties.find((p) => p.slug === slug) ?? null;
}

export async function getPropertySlugs() {
  return properties.map((p) => p.slug);
}

export async function getPropertyDetails(propertyId: string) {
  return propertyDetails.find((d) => d.propertyId === propertyId) ?? null;
}

/** Same destination first, then the same type, best rated first */
export async function getSimilarProperties(property: Property, limit = 4): Promise<Property[]> {
  const score = (p: Property) =>
    (p.destinationSlug === property.destinationSlug ? 2 : 0) + (p.category === property.category ? 1 : 0);
  return properties
    .filter((p) => p.id !== property.id)
    .sort((a, b) => score(b) - score(a) || b.rating - a.rating)
    .slice(0, limit);
}

/* ---------- Tour packages ---------- */

function packageRegion(pkg: TourPackage): Region {
  const regions = pkg.destinationSlugs.map((slug) => destinations.find((d) => d.slug === slug)?.region);
  return regions.includes("international") ? "international" : "india";
}

export type PackageWithDestinations = TourPackage & { region: Region; destinationNames: string[] };

function withDestinations(pkg: TourPackage): PackageWithDestinations {
  return {
    ...pkg,
    region: packageRegion(pkg),
    destinationNames: pkg.destinationSlugs.flatMap((slug) => destinations.find((d) => d.slug === slug)?.name ?? []),
  };
}

export async function getFeaturedPackages(limit = 4): Promise<PackageWithDestinations[]> {
  return packages.filter((p) => p.featured).slice(0, limit).map(withDestinations);
}

export async function getPackage(slug: string): Promise<PackageWithDestinations | null> {
  const pkg = packages.find((p) => p.slug === slug);
  return pkg ? withDestinations(pkg) : null;
}

export async function getPackageSlugs() {
  return packages.map((p) => p.slug);
}

export async function getPackagesForDestination(destinationSlug: string): Promise<PackageWithDestinations[]> {
  return packages.filter((p) => p.destinationSlugs.includes(destinationSlug)).map(withDestinations);
}

/** Destinations that have at least one package, for the destination filter */
export async function getPackageDestinations() {
  return destinations
    .filter((d) => packages.some((p) => p.destinationSlugs.includes(d.slug)))
    .map((d) => ({ slug: d.slug, name: d.name, region: d.region }));
}

/** Other packages in the same destinations first, then any others */
export async function getRelatedPackages(pkg: TourPackage, limit = 3): Promise<PackageWithDestinations[]> {
  const others = packages.filter((p) => p.slug !== pkg.slug);
  const sameDestination = others.filter((p) => p.destinationSlugs.some((s) => pkg.destinationSlugs.includes(s)));
  const rest = others.filter((p) => !sameDestination.includes(p));
  return [...sameDestination, ...rest].slice(0, limit).map(withDestinations);
}

/** Stays in the package's destinations, best rated first */
export async function getStaysNearPackage(pkg: TourPackage, limit = 4): Promise<Property[]> {
  return properties
    .filter((p) => pkg.destinationSlugs.includes(p.destinationSlug))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

export type PackageSearchResult = { packages: PackageWithDestinations[]; total: number };

export async function searchPackages(filters: PackageFilters): Promise<PackageSearchResult> {
  const themeLabels = PACKAGE_THEMES.filter((t) => filters.themes.includes(t.slug)).map((t) => t.label);
  const durations = DURATION_OPTIONS.filter((d) => filters.durations.includes(d.slug));

  const matches = packages.map(withDestinations).filter((p) => {
    if (filters.destination && !p.destinationSlugs.includes(filters.destination)) return false;
    if (filters.region && p.region !== filters.region) return false;
    const nights = p.durationNights;
    // Packages without a confirmed duration don't match a duration filter.
    if (durations.length && (nights === null || !durations.some((d) => nights >= d.min && nights <= d.max))) return false;
    if (filters.minPrice !== null && p.priceFrom < filters.minPrice) return false;
    if (filters.maxPrice !== null && p.priceFrom > filters.maxPrice) return false;
    if (themeLabels.length && !themeLabels.some((t) => p.themes.includes(t))) return false;
    return true;
  });

  // Unknown durations sort after known ones, whichever direction is chosen.
  const nightsOrLast = (p: TourPackage, dir: 1 | -1) => p.durationNights ?? dir * Infinity;
  const sorted = matches.sort((a, b) => {
    switch (filters.sort) {
      case "price-asc":
        return a.priceFrom - b.priceFrom;
      case "price-desc":
        return b.priceFrom - a.priceFrom;
      case "duration-asc":
        return byNumber(nightsOrLast(a, 1), nightsOrLast(b, 1)) || a.priceFrom - b.priceFrom;
      case "duration-desc":
        return byNumber(nightsOrLast(b, -1), nightsOrLast(a, -1)) || a.priceFrom - b.priceFrom;
      default:
        return Number(b.featured) - Number(a.featured);
    }
  });

  return { packages: sorted, total: sorted.length };
}

/** Compares numbers, treating equal infinities as equal (plain subtraction would give NaN) */
function byNumber(a: number, b: number) {
  return a === b ? 0 : a - b;
}

export type InterestOption = { value: string; label: string };

/**
 * Choices for "What are you interested in?" on the contact form, e.g. "package:goa-family-special".
 * The server action turns the value back into a package or destination.
 */
export async function getInterestOptions(): Promise<{ packages: InterestOption[]; destinations: InterestOption[] }> {
  return {
    packages: packages.map((p) => ({ value: `package:${p.slug}`, label: p.title })),
    destinations: [...destinations]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((d) => ({ value: `destination:${d.slug}`, label: d.name })),
  };
}
