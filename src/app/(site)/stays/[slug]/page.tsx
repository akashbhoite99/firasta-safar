import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Bath, BedDouble, ChevronRight, Clock, Home, Languages, MapPin, Users } from "lucide-react";
import { siteConfig } from "@/config/site";
import { reviewsConfig, SAMPLE_REVIEWS_LABEL } from "@/config/reviews";
import { stayPolicies } from "@/data/stay-policies";
import type { Property } from "@/data/types";
import { getDestination, getProperty, getPropertyDetails, getPropertySlugs, getSimilarProperties } from "@/lib/data";
import type { EnquiryValues } from "@/lib/enquiry";
import { parseStayFilters, type RawSearchParams } from "@/lib/search-params";
import { stayFaq } from "@/lib/stay-faq";
import { formatINR, initials, pluralize } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Rating, StarRow } from "@/components/ui/rating";
import { SectionHeading } from "@/components/ui/section-heading";
import { MapView } from "@/components/listing/map-view";
import { EnquiryActions } from "@/components/package/enquiry-actions";
import { DetailSection, Faq, IconList } from "@/components/package/package-sections";
import { PropertyCard } from "@/components/property/property-card";
import { WishlistButton } from "@/components/property/wishlist-button";
import { AmenityList } from "@/components/stay/amenity-list";
import { ShareButton } from "@/components/stay/share-button";
import { StayGallery } from "@/components/stay/stay-gallery";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return (await getPropertySlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/stays/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const property = await getProperty(slug);
  if (!property) return { title: "Stay not found" };
  return {
    title: `${property.name}, ${property.location}`,
    description: `${property.shortDescription} ${property.category} for up to ${property.maxGuests} guests, from ${formatINR(property.pricePerNight)} per night.`,
    alternates: { canonical: `/stays/${slug}` },
    openGraph: { images: [{ url: property.images[0].src, alt: property.images[0].alt }] },
  };
}

/** The slug and search details are read inside Suspense so the page frame can show instantly. */
export default function StayPage({ params, searchParams }: PageProps<"/stays/[slug]">) {
  return (
    <Suspense fallback={<StaySkeleton />}>
      <StayDetail params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function StayDetail({ params, searchParams }: { params: Params; searchParams: Promise<RawSearchParams> }) {
  const { slug } = await params;
  const property = await getProperty(slug);
  if (!property) notFound();

  const [details, destination, similar] = await Promise.all([
    getPropertyDetails(property.id),
    getDestination(property.destinationSlug),
    getSimilarProperties(property),
  ]);
  const faq = stayFaq(property, details);
  const checkIn = details?.checkInTime ?? stayPolicies.checkInTime;
  const checkOut = details?.checkOutTime ?? stayPolicies.checkOutTime;
  const showReviews = reviewsConfig.show && property.reviews.length > 0;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    name: property.name,
    description: property.shortDescription,
    image: property.images.map((i) => i.src),
    address: { "@type": "PostalAddress", addressLocality: property.location, addressRegion: property.state, addressCountry: "IN" },
    geo: { "@type": "GeoCoordinates", latitude: property.coordinates.lat, longitude: property.coordinates.lng },
    containsPlace: { "@type": "Accommodation", occupancy: { "@type": "QuantitativeValue", maxValue: property.maxGuests } },
    amenityFeature: property.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    priceRange: `From ${formatINR(property.pricePerNight)} per night`,
    // Sample ratings are never published to search engines.
    ...(reviewsConfig.show && !reviewsConfig.isSample
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: property.rating, reviewCount: property.reviewCount } }
      : {}),
    provider: { "@type": "TravelAgency", name: siteConfig.name, telephone: siteConfig.contact.phone },
  };

  const enquiry = {
    subject: property.name,
    propertySlug: property.slug,
    maxGuests: property.maxGuests,
    summary: <StayPriceSummary property={property} />,
    barPrice: (
      <>
        <span className="block text-xs text-charcoal/60">Starting from</span>
        <span className="whitespace-nowrap">
          <span className="font-bold text-ocean-deep">{formatINR(property.pricePerNight)}</span>
          <span className="text-charcoal/60"> / night</span>
        </span>
      </>
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Container className="py-8 sm:py-10">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-charcoal/60">
            <li>
              <Link href="/" className="hover:text-ocean">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight className="size-3.5" aria-hidden />
              <Link href="/stays" className="hover:text-ocean">
                Stays
              </Link>
            </li>
            {destination && (
              <li className="flex items-center gap-1">
                <ChevronRight className="size-3.5" aria-hidden />
                <Link href={`/destinations/${destination.slug}`} className="hover:text-ocean">
                  {destination.name}
                </Link>
              </li>
            )}
            <li className="flex items-center gap-1">
              <ChevronRight className="size-3.5" aria-hidden />
              <span aria-current="page" className="text-charcoal">
                {property.name}
              </span>
            </li>
          </ol>
        </nav>

        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-nature">{property.category}</p>
            <h1 className="mt-1 text-3xl font-extrabold leading-tight text-ocean-deep sm:text-4xl">{property.name}</h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-charcoal/75">
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4 text-ocean" aria-hidden />
                {destination ? (
                  <Link href={`/destinations/${destination.slug}`} className="hover:text-ocean hover:underline">
                    {property.location}
                  </Link>
                ) : (
                  property.location
                )}
              </span>
              {showReviews && (
                <a href="#reviews" className="hover:underline">
                  <Rating value={property.rating} count={property.reviewCount} />
                </a>
              )}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ShareButton title={property.name} />
            <WishlistButton propertyName={property.name} className="ring-1 ring-line" />
          </div>
        </header>

        <StayGallery images={property.images} name={property.name} />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="min-w-0">
            <div className="mb-8 rounded-card bg-surface p-5 lg:hidden">
              <StayPriceSummary property={property} />
            </div>

            <DetailSection id="overview" title="About this stay">
              <ul className="mb-5 flex flex-wrap gap-x-6 gap-y-2 text-charcoal/85">
                <li className="flex items-center gap-2">
                  <Users className="size-5 text-nature" aria-hidden />
                  Up to {property.maxGuests} guests
                </li>
                <li className="flex items-center gap-2">
                  <BedDouble className="size-5 text-nature" aria-hidden />
                  {pluralize(property.bedrooms, "bedroom")}
                </li>
                <li className="flex items-center gap-2">
                  <Bath className="size-5 text-nature" aria-hidden />
                  {pluralize(property.bathrooms, "bathroom")}
                </li>
                <li className="flex items-center gap-2">
                  <Home className="size-5 text-nature" aria-hidden />
                  {property.category}
                </li>
              </ul>
              <p className="text-lg leading-relaxed text-charcoal/85">{property.description}</p>
            </DetailSection>

            <DetailSection id="amenities" title="Amenities">
              <AmenityList amenities={property.amenities} />
            </DetailSection>

            {details && details.rooms.length > 0 && (
              <DetailSection id="rooms" title="Rooms">
                <ul className="grid gap-4 sm:grid-cols-2">
                  {details.rooms.map((room) => (
                    <li key={room.name} className="rounded-2xl p-4 ring-1 ring-line">
                      <BedDouble className="size-6 text-ocean" aria-hidden />
                      <h3 className="mt-2 font-semibold text-charcoal">{room.name}</h3>
                      <p className="text-sm text-charcoal/75">
                        {room.beds} · {room.bathroom} bathroom
                      </p>
                      {room.features.length > 0 && (
                        <p className="mt-1 text-sm text-charcoal/60">{room.features.join(" · ")}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </DetailSection>
            )}

            {details && (
              <DetailSection id="host" title="Your host">
                <div className="flex items-start gap-4">
                  <span
                    className="flex size-14 shrink-0 items-center justify-center rounded-full bg-ocean font-heading text-lg font-bold text-white"
                    aria-hidden
                  >
                    {initials(details.host.name)}
                  </span>
                  <div>
                    <p className="font-semibold text-charcoal">{details.host.name}</p>
                    <p className="text-sm text-charcoal/60">
                      {details.host.role} · Hosting with us since {details.host.hostingSince}
                    </p>
                    <p className="mt-2 text-charcoal/80">{details.host.about}</p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-charcoal/70">
                      <Languages className="size-4 text-ocean" aria-hidden />
                      Speaks {details.host.languages.join(", ")}
                    </p>
                  </div>
                </div>
              </DetailSection>
            )}

            <DetailSection id="policies" title="House rules and policies">
              <div className="mb-5 grid grid-cols-2 gap-4 sm:max-w-md">
                <div className="rounded-2xl bg-surface p-4">
                  <Clock className="size-5 text-ocean" aria-hidden />
                  <p className="mt-2 text-sm text-charcoal/60">Check-in</p>
                  <p className="font-semibold text-charcoal">From {checkIn}</p>
                </div>
                <div className="rounded-2xl bg-surface p-4">
                  <Clock className="size-5 text-ocean" aria-hidden />
                  <p className="mt-2 text-sm text-charcoal/60">Check-out</p>
                  <p className="font-semibold text-charcoal">By {checkOut}</p>
                </div>
              </div>
              <IconList
                items={[...(details?.houseRules ?? []), stayPolicies.idNote, stayPolicies.cancellation]}
                icon="info"
              />
            </DetailSection>

            <DetailSection id="location" title="Location">
              <p className="mb-4 text-charcoal/75">
                {property.location}, {property.state}. The map shows the approximate area; we share the exact address once
                your stay is confirmed.
              </p>
              <MapView
                className="h-80"
                stays={[
                  {
                    id: property.id,
                    name: property.name,
                    location: property.location,
                    href: `/stays/${property.slug}`,
                    price: property.pricePerNight,
                    rating: property.rating,
                    image: property.images[0],
                    lat: property.coordinates.lat,
                    lng: property.coordinates.lng,
                  },
                ]}
              />
              <p className="mt-2 text-xs text-charcoal/60">Approximate location</p>
              {details && details.nearby.length > 0 && (
                <>
                  <h3 className="mb-3 mt-6 font-semibold text-charcoal">Nearby</h3>
                  <ul className="divide-y divide-line rounded-2xl ring-1 ring-line">
                    {details.nearby.map((place) => (
                      <li key={place.name} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                        <span className="font-medium text-charcoal">{place.name}</span>
                        <span className="text-sm text-charcoal/60">{place.distance}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-charcoal/60">Travel times are approximate.</p>
                </>
              )}
            </DetailSection>

            {showReviews && (
              <DetailSection id="reviews" title="Guest reviews">
                {reviewsConfig.isSample && (
                  <p className="mb-4 inline-flex rounded-full bg-sunshine/15 px-3 py-1 text-xs font-semibold text-charcoal">
                    {SAMPLE_REVIEWS_LABEL}
                  </p>
                )}
                <p className="mb-5">
                  <Rating value={property.rating} count={property.reviewCount} className="text-base" />
                </p>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {property.reviews.map((review) => (
                    <li key={review.id} className="rounded-2xl p-5 ring-1 ring-line">
                      <StarRow value={review.rating} />
                      <p className="mt-3 text-charcoal/85">“{review.comment}”</p>
                      <p className="mt-3 text-sm font-semibold text-charcoal">
                        {review.author}
                        <span className="font-normal text-charcoal/60">
                          {" "}
                          · {review.city} · {monthYear(review.date)}
                        </span>
                      </p>
                    </li>
                  ))}
                </ul>
              </DetailSection>
            )}

            <DetailSection id="faq" title="Frequently asked questions">
              <Faq items={faq} />
            </DetailSection>
          </div>

          <aside aria-label="Enquire about this stay">
            <Suspense fallback={<EnquiryActions {...enquiry} />}>
              <StayEnquiry searchParams={searchParams} {...enquiry} />
            </Suspense>
          </aside>
        </div>
      </Container>

      {similar.length > 0 && (
        <section aria-labelledby="similar-stays" className="bg-surface py-14">
          <Container>
            <SectionHeading
              id="similar-stays"
              eyebrow="Similar stays"
              title="You might also like"
              action={{ label: "Explore all stays", href: "/stays" }}
            />
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {similar.map((p) => (
                <li key={p.id} className="flex min-w-0">
                  <PropertyCard property={p} className="w-full" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}

/** Fills the enquiry form with dates and guests carried over from search */
async function StayEnquiry({
  searchParams,
  ...props
}: { searchParams: Promise<RawSearchParams> } & Parameters<typeof EnquiryActions>[0]) {
  const raw = await searchParams;
  const filters = parseStayFilters(raw);
  const adults = Number(Array.isArray(raw.adults) ? raw.adults[0] : raw.adults);
  const children = Number(Array.isArray(raw.children) ? raw.children[0] : raw.children);
  const initial: Partial<EnquiryValues> = {};
  if (filters.checkin && filters.checkout) {
    initial.checkin = filters.checkin;
    initial.checkout = filters.checkout;
  }
  if (Number.isInteger(adults) && adults >= 1 && adults <= 50) {
    initial.adults = String(adults);
    if (Number.isInteger(children) && children >= 0 && children <= 30) initial.children = String(children);
  } else if (filters.guests) {
    initial.adults = String(filters.guests);
  }
  return <EnquiryActions {...props} initial={initial} />;
}

function StayPriceSummary({ property }: { property: Property }) {
  return (
    <div>
      <p className="text-sm text-charcoal/70">Starting from</p>
      <p className="flex flex-wrap items-baseline gap-x-1.5">
        <span className="text-3xl font-bold text-ocean-deep">{formatINR(property.pricePerNight)}</span>
        <span className="text-sm font-medium text-charcoal/70">per night</span>
      </p>
      <p className="mt-2 text-sm text-charcoal/70">
        Up to {property.maxGuests} guests · {pluralize(property.bedrooms, "bedroom")}
      </p>
      <p className="mt-3 text-xs text-charcoal/60">Send an enquiry and we&apos;ll confirm availability and your quote.</p>
    </div>
  );
}

function monthYear(iso: string) {
  const [y, m] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-IN", { month: "short", year: "numeric", timeZone: "UTC" });
}

function StaySkeleton() {
  return (
    <div role="status" aria-label="Loading stay">
      <Container className="py-8 sm:py-10">
        <div className="h-4 w-56 animate-pulse rounded bg-surface" />
        <div className="mt-8 h-4 w-32 animate-pulse rounded bg-surface" />
        <div className="mt-3 h-10 w-3/4 max-w-xl animate-pulse rounded-lg bg-surface" />
        <div className="mt-3 h-5 w-1/2 max-w-md animate-pulse rounded bg-surface" />
        <div className="mt-6 aspect-[4/3] animate-pulse rounded-card bg-surface sm:aspect-auto sm:h-[440px]" />
      </Container>
    </div>
  );
}
