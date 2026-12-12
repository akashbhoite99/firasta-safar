import Link from "next/link";
import { Bath, BedDouble, MapPin, Users } from "lucide-react";
import type { Property } from "@/data/types";
import { Rating } from "@/components/ui/rating";
import { buttonClasses } from "@/components/ui/button";
import { cn, formatINR, pluralize } from "@/lib/utils";
import { CardGallery } from "./card-gallery";
import { WishlistButton } from "./wishlist-button";

type Props = {
  property: Property;
  className?: string;
  /** When dates are chosen, show the total for the stay as well as the nightly rate */
  nights?: number | null;
  /** Query string (e.g. "?checkin=…") carried onto the property page */
  tripQuery?: string;
  sizes?: string;
};

export function PropertyCard({
  property,
  className,
  nights,
  tripQuery = "",
  sizes = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 85vw",
}: Props) {
  const href = `/stays/${property.slug}${tripQuery}`;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-card bg-white shadow-card ring-1 ring-line/60 transition-shadow duration-300 hover:shadow-card-hover",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <CardGallery images={property.images} href={href} propertyName={property.name} sizes={sizes} />
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ocean-deep shadow-sm">
          {property.category}
        </span>
        <WishlistButton propertyName={property.name} className="absolute right-3 top-3 z-20" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold leading-snug text-charcoal">
            {/* The stretched link makes the card body clickable without nesting buttons inside a link */}
            <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
              {property.name}
            </Link>
          </h3>
          <Rating value={property.rating} count={property.reviewCount} className="shrink-0 pt-0.5" />
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-charcoal/70">
          <MapPin className="size-4 shrink-0 text-ocean" aria-hidden />
          {property.location}
        </p>

        <ul className="mb-4 mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-charcoal/80">
          <li className="flex items-center gap-1.5">
            <Users className="size-4 text-nature" aria-hidden />
            Up to {property.maxGuests} guests
          </li>
          <li className="flex items-center gap-1.5">
            <BedDouble className="size-4 text-nature" aria-hidden />
            {pluralize(property.bedrooms, "bedroom")}
          </li>
          <li className="flex items-center gap-1.5">
            <Bath className="size-4 text-nature" aria-hidden />
            {pluralize(property.bathrooms, "bath")}
          </li>
        </ul>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
          <div>
            <p className="whitespace-nowrap">
              <span className="text-xl font-bold text-ocean-deep">{formatINR(property.pricePerNight)}</span>
              <span className="text-sm text-charcoal/60"> / night</span>
            </p>
            {nights ? (
              <p className="text-sm text-charcoal/70">
                {formatINR(property.pricePerNight * nights)} for {pluralize(nights, "night")} before taxes
              </p>
            ) : null}
          </div>
          <span
            aria-hidden
            className={buttonClasses("outline", "sm", "group-hover:border-ocean group-hover:bg-ocean group-hover:text-white")}
          >
            View Details
          </span>
        </div>
      </div>
    </article>
  );
}
