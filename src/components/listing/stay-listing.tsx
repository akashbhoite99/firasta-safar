import Link from "next/link";
import { SearchX } from "lucide-react";
import { findStaylessDestination, searchStays, type StaySearchScope } from "@/lib/data";
import {
  PAGE_SIZE,
  activeFilterCount,
  parseStayFilters,
  shortDate,
  stayFiltersHref,
  tripQuery,
  type RawSearchParams,
} from "@/lib/search-params";
import { pluralize } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";
import { PropertyCard } from "@/components/property/property-card";
import { ActiveFilters } from "./active-filters";
import { FilterPanel } from "./filter-panel";
import { ListingProvider, PendingFade } from "./listing-provider";
import { MapView } from "./map-view";
import { MobileFilters } from "./mobile-filters";
import { SortSelect, ViewToggle } from "./results-toolbar";

type Props = {
  searchParams: Promise<RawSearchParams>;
  basePath: string;
  scope?: StaySearchScope;
  /** Name used in the results heading on scoped pages, e.g. "Goa" */
  scopeLabel?: string;
};

/**
 * The full search experience: filters, results toolbar, grid or map, and "load more".
 * It reads the page address, so pages render it inside <Suspense> with <StayListingSkeleton />.
 */
export async function StayListing({ searchParams, basePath, scope = {}, scopeLabel }: Props) {
  const filters = parseStayFilters(await searchParams);
  const [result, stayless] = await Promise.all([
    searchStays(filters, scope),
    scope.destinationSlug ? null : findStaylessDestination(filters.location),
  ]);
  const showLocation = !scope.destinationSlug;
  const clearHref = stayFiltersHref(basePath, parseStayFilters({ view: filters.view }));
  const activeCount = activeFilterCount(filters, { ignoreLocation: !showLocation });
  const trip = tripQuery(filters);

  const where = scopeLabel ?? (filters.location ? `“${filters.location}”` : null);
  const heading = `${pluralize(result.total, "stay")}${where ? ` in ${where}` : ""}`;
  // Dates are the guest's preferred dates for an enquiry. They don't filter results: we never claim availability.
  const dateNote =
    filters.checkin && filters.checkout ? `Your dates: ${shortDate(filters.checkin)} – ${shortDate(filters.checkout)}` : "";

  return (
    <ListingProvider>
      <div className="grid gap-8 lg:grid-cols-[280px_1fr] xl:gap-10">
        <aside aria-label="Filters" className="hidden lg:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-card bg-white p-6 shadow-card ring-1 ring-line/60 scrollbar-none">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-ocean-deep">Filters</h2>
              {activeCount > 0 && (
                <Link href={clearHref} scroll={false} replace className="text-sm font-semibold text-ocean hover:underline">
                  Clear all
                </Link>
              )}
            </div>
            <FilterPanel filters={filters} basePath={basePath} showLocation={showLocation} />
          </div>
        </aside>

        <section aria-labelledby="results-heading" className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 id="results-heading" className="text-xl font-bold text-ocean-deep sm:text-2xl" aria-live="polite">
              {heading}
              {dateNote && <span className="block text-sm font-medium text-charcoal/70 sm:text-base">{dateNote.trim()}</span>}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <MobileFilters activeCount={activeCount} total={result.total} clearHref={clearHref}>
                <FilterPanel filters={filters} basePath={basePath} showLocation={showLocation} />
              </MobileFilters>
              <SortSelect filters={filters} basePath={basePath} />
              <ViewToggle filters={filters} basePath={basePath} />
            </div>
          </div>

          <div className="mb-6">
            <ActiveFilters filters={filters} basePath={basePath} showLocation={showLocation} clearHref={clearHref} />
          </div>

          <PendingFade>
            {result.total === 0 ? (
              stayless ? (
                <NoStaysHere name={stayless.name} slug={stayless.slug} offersPackages={stayless.offersPackages} clearHref={clearHref} />
              ) : (
                <EmptyState noStaysInScope={result.scopeTotal === 0} clearHref={clearHref} scopeLabel={scopeLabel} />
              )
            ) : filters.view === "map" ? (
              <MapView
                stays={result.allMatches.map((p) => ({
                  id: p.id,
                  name: p.name,
                  location: p.location,
                  href: `/stays/${p.slug}${trip}`,
                  price: p.pricePerNight,
                  rating: p.rating,
                  image: p.images[0],
                  lat: p.coordinates.lat,
                  lng: p.coordinates.lng,
                }))}
              />
            ) : (
              <>
                <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {result.properties.map((property) => (
                    <li key={property.id} className="flex min-w-0">
                      <PropertyCard
                        property={property}
                        tripQuery={trip}
                        className="w-full"
                        sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
                      />
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-col items-center gap-3">
                  <p className="text-sm text-charcoal/70">
                    Showing {result.properties.length} of {result.total}
                  </p>
                  {result.properties.length < result.total && (
                    <Link
                      href={stayFiltersHref(basePath, filters, { show: filters.show + PAGE_SIZE })}
                      scroll={false}
                      replace
                      className={buttonClasses("outline", "md")}
                    >
                      Load more stays
                    </Link>
                  )}
                </div>
              </>
            )}
          </PendingFade>
        </section>
      </div>
    </ListingProvider>
  );
}

/** Search for a place where we only sell tour packages, e.g. Bali */
function NoStaysHere({
  name,
  slug,
  offersPackages,
  clearHref,
}: {
  name: string;
  slug: string;
  offersPackages: boolean;
  clearHref: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-card bg-surface px-6 py-16 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-ocean/10 text-ocean">
        <SearchX className="size-7" aria-hidden />
      </span>
      <h3 className="mt-5 text-xl font-bold text-ocean-deep">We don&apos;t list stays in {name}</h3>
      <p className="mt-2 max-w-md text-charcoal/70">
        {offersPackages
          ? `For ${name}, we offer tour packages and custom trips planned by our team.`
          : "Explore stays in our other destinations instead."}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {offersPackages && (
          <Link href={`/destinations/${slug}`} className={buttonClasses("brand", "md")}>
            See {name} tour packages
          </Link>
        )}
        <Link href={clearHref} scroll={false} replace className={buttonClasses("outline", "md")}>
          Explore all stays
        </Link>
      </div>
    </div>
  );
}

function EmptyState({
  noStaysInScope,
  clearHref,
  scopeLabel,
}: {
  noStaysInScope: boolean;
  clearHref: string;
  scopeLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-card bg-surface px-6 py-16 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-ocean/10 text-ocean">
        <SearchX className="size-7" aria-hidden />
      </span>
      {noStaysInScope ? (
        <>
          <h3 className="mt-5 text-xl font-bold text-ocean-deep">New stays coming soon{scopeLabel ? ` to ${scopeLabel}` : ""}</h3>
          <p className="mt-2 max-w-md text-charcoal/70">
            We&apos;re handpicking homes here right now. In the meantime, explore stays in our other destinations.
          </p>
          <Link href="/stays" className={buttonClasses("brand", "md", "mt-6")}>
            Explore all stays
          </Link>
        </>
      ) : (
        <>
          <h3 className="mt-5 text-xl font-bold text-ocean-deep">No stays match your filters</h3>
          <p className="mt-2 max-w-md text-charcoal/70">
            Try widening your price range or removing a filter or two.
          </p>
          <Link href={clearHref} scroll={false} replace className={buttonClasses("brand", "md", "mt-6")}>
            Clear all filters
          </Link>
        </>
      )}
    </div>
  );
}

export function StayListingSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr] xl:gap-10" role="status" aria-label="Loading stays">
      <div className="hidden h-[600px] animate-pulse rounded-card bg-surface lg:block" />
      <div>
        <div className="mb-6 h-9 w-56 animate-pulse rounded-full bg-surface" />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="overflow-hidden rounded-card ring-1 ring-line/60">
              <div className="aspect-[4/3] animate-pulse bg-surface" />
              <div className="space-y-3 p-5">
                <div className="h-5 w-2/3 animate-pulse rounded bg-surface" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-surface" />
                <div className="h-4 w-3/4 animate-pulse rounded bg-surface" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
