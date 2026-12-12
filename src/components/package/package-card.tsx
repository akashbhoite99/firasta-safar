import Link from "next/link";
import { MapPin } from "lucide-react";
import type { PackageWithDestinations } from "@/lib/data";
import { buttonClasses } from "@/components/ui/button";
import { CardGallery } from "@/components/property/card-gallery";
import { cn } from "@/lib/utils";
import { LimitedSlotsBadge, PackageBadges } from "./package-badges";
import { PackagePrice } from "./package-price";

export function PackageCard({
  pkg,
  className,
  sizes = "(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 90vw",
}: {
  pkg: PackageWithDestinations;
  className?: string;
  sizes?: string;
}) {
  const href = `/packages/${pkg.slug}`;
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-card bg-white shadow-card ring-1 ring-line/60 transition-shadow duration-300 hover:shadow-card-hover",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <CardGallery images={pkg.images} href={href} propertyName={pkg.title} sizes={sizes} />
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ocean-deep shadow-sm">
          {pkg.destinationNames.join(" · ")}
        </span>
        {pkg.limitedSlots && <LimitedSlotsBadge className="pointer-events-none absolute right-3 top-3 z-10" />}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <PackageBadges pkg={pkg} />
        <h3 className="mt-3 text-lg font-bold leading-snug text-charcoal">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {pkg.title}
          </Link>
        </h3>
        <p className="mb-4 mt-1 flex items-start gap-1.5 text-sm text-charcoal/70">
          <MapPin className="mt-0.5 size-4 shrink-0 text-ocean" aria-hidden />
          {pkg.places.length ? pkg.places.join(" · ") : "Itinerary shared when you enquire"}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
          <PackagePrice pkg={pkg} />
          <span
            aria-hidden
            className={buttonClasses("outline", "sm", "shrink-0 group-hover:border-ocean group-hover:bg-ocean group-hover:text-white")}
          >
            View Package
          </span>
        </div>
      </div>
    </article>
  );
}
