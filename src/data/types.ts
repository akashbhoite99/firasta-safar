/**
 * Shared data shapes. They mirror the tables planned for Supabase, so the mock data in this folder
 * can later be swapped for database queries without changing the UI components.
 */

export type ImageAsset = {
  src: string;
  alt: string;
};

export type PropertyCategory =
  | "Luxury Villa"
  | "Private Pool Villa"
  | "Lakeside Cottage"
  | "Farmhouse"
  | "Boutique Resort"
  | "Mountain Retreat";

export type Review = {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string; // ISO date, e.g. "2026-10-14"
  comment: string;
};

export type Property = {
  id: string;
  slug: string;
  name: string;
  destinationSlug: string;
  /** Neighbourhood or village shown on cards, e.g. "Tungarli, Lonavala" */
  location: string;
  state: string;
  /** Approximate map position (not the exact address) */
  coordinates: { lat: number; lng: number };
  category: PropertyCategory;
  collectionSlugs: string[];
  shortDescription: string;
  description: string;
  images: ImageAsset[];
  /** Base price per night in INR, before taxes */
  pricePerNight: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  featured: boolean;
};

/**
 * A period when a property can't be booked. `start` is the first booked night and `end` is the
 * checkout day (exclusive), both ISO dates. Mirrors a future Supabase `blocked_dates` table.
 */
export type BlockedDateRange = {
  propertyId: string;
  start: string;
  end: string;
};

export type Destination = {
  slug: string;
  name: string;
  state: string;
  tagline: string;
  description: string;
  image: ImageAsset;
  featured: boolean;
};

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: ImageAsset;
  /** Brand accent used for the collection's badge and highlights */
  accent: "ocean" | "nature" | "sunshine" | "adventure";
};

export type Experience = {
  slug: string;
  name: string;
  description: string;
  image: ImageAsset;
  icon:
    | "dining"
    | "bonfire"
    | "trail"
    | "adventure"
    | "spa"
    | "local"
    | "celebration";
};

export type WeekendGetaway = {
  id: string;
  fromCity: string;
  destinationSlug: string;
  travelTime: string;
  inspiration: string;
};

export type Testimonial = {
  id: string;
  name: string;
  city: string;
  rating: number;
  quote: string;
  propertySlug: string;
  stayMonth: string;
};
