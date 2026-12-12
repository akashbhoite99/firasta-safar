/**
 * Data-access layer. Every page reads data through these functions, never from /data directly,
 * so switching from mock data to Supabase only changes this file.
 */
import { collections } from "@/data/collections";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { weekendGetaways } from "@/data/getaways";
import { properties } from "@/data/properties";
import { testimonials } from "@/data/testimonials";
import type { Destination, Property, WeekendGetaway } from "@/data/types";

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

export async function getPopularDestinationLinks(limit = 6) {
  return destinations.slice(0, limit).map((d) => ({ label: d.name, href: `/destinations/${d.slug}` }));
}
