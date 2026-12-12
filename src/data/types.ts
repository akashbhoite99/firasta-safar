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
  /** Starting price per night in INR, shown as "Starting from". The final quote is confirmed on enquiry. */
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

export type Room = {
  name: string;
  beds: string;
  bathroom: "Attached" | "Shared";
  features: string[];
};

export type Host = {
  name: string;
  /** e.g. "Owner" or "Caretaker" */
  role: string;
  languages: string[];
  /** Year the host started hosting with us */
  hostingSince: number;
  about: string;
};

/**
 * Extra content for a stay's detail page. Kept apart from `Property` so listing pages stay light.
 * Mirrors a future Supabase `property_details` table.
 */
export type PropertyDetails = {
  propertyId: string;
  rooms: Room[];
  host: Host;
  houseRules: string[];
  nearby: { name: string; distance: string }[];
  /** Property-specific questions; general ones are added automatically */
  faqs: { question: string; answer: string }[];
  /** Override the site-wide default times, e.g. "1 pm" */
  checkInTime?: string;
  checkOutTime?: string;
};

export type Region = "india" | "international";

export type Destination = {
  slug: string;
  name: string;
  /** State for Indian destinations; country or area for international ones */
  state: string;
  region: Region;
  /** Firasta Safar sells tour packages here (shows the packages section, or "coming soon") */
  offersPackages: boolean;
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

export type PackageTheme = "Family" | "Honeymoon" | "Group" | "Adventure";

export type ItineraryDay = {
  day: number;
  title: string;
  description: string;
  /** Where the night is spent, if known */
  stay?: string;
};

/**
 * A guided tour package, sold by enquiry (not by nightly availability).
 * Only facts supplied by the owner go here: leave a field empty rather than guess.
 * Mirrors a future Supabase `packages` table so the admin area can edit every field.
 */
export type TourPackage = {
  id: string;
  slug: string;
  title: string;
  /** Destination slugs this package belongs to (for destination pages and filters) */
  destinationSlugs: string[];
  /** Places visited, in order, as shown to travellers */
  places: string[];
  /** null while the owner hasn't confirmed the duration */
  durationNights: number | null;
  durationDays: number | null;
  themes: PackageTheme[];
  /** Extra descriptive tags that aren't filterable themes, e.g. "Offbeat" */
  tags: string[];
  summary: string;
  /** Starting price in INR, before GST */
  priceFrom: number;
  /** "per person", or null while the owner hasn't confirmed the price basis */
  priceUnit: "per person" | null;
  gstExtra: boolean;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  /** Things the owner hasn't confirmed yet; shown as "Ask us" rather than guessed */
  askUs: string[];
  itinerary: ItineraryDay[];
  hotels: string[];
  notes: string[];
  /** Best season, if the owner gave one */
  season: string | null;
  /** Shows a "Limited slots" badge. Only set to true when the owner confirms it is true. */
  limitedSlots: boolean;
  images: ImageAsset[];
  featured: boolean;
  /**
   * Only the starting price is known: the page shows "Details on enquiry" instead of duration,
   * places, inclusions and itinerary, and the images are generic.
   */
  detailsOnEnquiry: boolean;
};

/** Package enquiry as stored. Mirrors a future Supabase `enquiries` table. */
export type Enquiry = {
  id: string;
  createdAt: string; // ISO timestamp
  /** Package slug, or null for a general, destination or stay enquiry */
  packageSlug: string | null;
  /** Stay (property) slug for stay enquiries */
  propertySlug: string | null;
  /** What the enquiry is about, e.g. the package title or "Bali" */
  subject: string;
  name: string;
  phone: string;
  email: string | null;
  /** "YYYY-MM" or "flexible"; null when exact dates were given */
  travelMonth: string | null;
  /** Preferred dates for stay enquiries (not a reservation) */
  checkin: string | null;
  checkout: string | null;
  adults: number;
  children: number;
  message: string;
  status: "new" | "contacted" | "closed";
};
