import Link from "next/link";
import { X } from "lucide-react";
import { getPackageDestinations, searchPackages } from "@/lib/data";
import {
  DURATION_OPTIONS,
  PACKAGE_SORT_OPTIONS,
  PACKAGE_THEMES,
  REGION_OPTIONS,
  activePackageFilterCount,
  packageFiltersHref,
  parsePackageFilters,
  type PackageFilters,
} from "@/lib/package-params";
import type { RawSearchParams } from "@/lib/search-params";
import { formatINR, pluralize } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";
import { PackageCard } from "@/components/package/package-card";
import { ListingProvider, PendingFade } from "./listing-provider";
import { MobileFilters } from "./mobile-filters";
import { PackageFilterPanel, PackageSortSelect } from "./package-filter-panel";
import { StayListingSkeleton } from "./stay-listing";

/** Package search: filters, sort and results. Reads the page address, so render it inside <Suspense>. */
export async function PackageListing({ searchParams, basePath }: { searchParams: Promise<RawSearchParams>; basePath: string }) {
  const filters = parsePackageFilters(await searchParams);
  const [result, destinations] = await Promise.all([searchPackages(filters), getPackageDestinations()]);
  const activeCount = activePackageFilterCount(filters);
  const clearHref = basePath;
  const destinationName = destinations.find((d) => d.slug === filters.destination)?.name;
  const panel = <PackageFilterPanel filters={filters} basePath={basePath} destinations={destinations} />;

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
            {panel}
          </div>
        </aside>

        <section aria-labelledby="results-heading" className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 id="results-heading" className="text-xl font-bold text-ocean-deep sm:text-2xl" aria-live="polite">
              {pluralize(result.total, "package")}
              {destinationName ? ` in ${destinationName}` : ""}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <MobileFilters activeCount={activeCount} total={result.total} noun="package" clearHref={clearHref}>
                {panel}
              </MobileFilters>
              <PackageSortSelect filters={filters} basePath={basePath} options={PACKAGE_SORT_OPTIONS} />
            </div>
          </div>

          <ActivePackageFilters filters={filters} basePath={basePath} destinationName={destinationName} clearHref={clearHref} />

          <PendingFade>
            {result.total === 0 ? (
              <div className="flex flex-col items-center rounded-card bg-surface px-6 py-16 text-center">
                <h3 className="text-xl font-bold text-ocean-deep">No packages match your filters</h3>
                <p className="mt-2 max-w-md text-charcoal/70">
                  Try removing a filter, or tell us what you have in mind and we&apos;ll plan a custom itinerary.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link href={clearHref} scroll={false} replace className={buttonClasses("brand", "md")}>
                    Clear all filters
                  </Link>
                  <Link href="/contact" className={buttonClasses("outline", "md")}>
                    Enquire about a custom trip
                  </Link>
                </div>
              </div>
            ) : (
              <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {result.packages.map((pkg) => (
                  <li key={pkg.id} className="flex min-w-0">
                    <PackageCard pkg={pkg} className="w-full" />
                  </li>
                ))}
              </ul>
            )}
          </PendingFade>
        </section>
      </div>
    </ListingProvider>
  );
}

function ActivePackageFilters({
  filters,
  basePath,
  destinationName,
  clearHref,
}: {
  filters: PackageFilters;
  basePath: string;
  destinationName?: string;
  clearHref: string;
}) {
  const chips: { label: string; changes: Partial<PackageFilters> }[] = [];
  if (filters.region)
    chips.push({ label: REGION_OPTIONS.find((r) => r.value === filters.region)!.label, changes: { region: null } });
  if (filters.destination) chips.push({ label: destinationName ?? filters.destination, changes: { destination: null } });
  for (const slug of filters.durations)
    chips.push({
      label: DURATION_OPTIONS.find((d) => d.slug === slug)!.label,
      changes: { durations: filters.durations.filter((d) => d !== slug) },
    });
  if (filters.minPrice !== null || filters.maxPrice !== null)
    chips.push({
      label:
        filters.minPrice !== null && filters.maxPrice !== null
          ? `${formatINR(filters.minPrice)} – ${formatINR(filters.maxPrice)}`
          : filters.minPrice !== null
            ? `From ${formatINR(filters.minPrice)}`
            : `Up to ${formatINR(filters.maxPrice!)}`,
      changes: { minPrice: null, maxPrice: null },
    });
  for (const slug of filters.themes)
    chips.push({
      label: PACKAGE_THEMES.find((t) => t.slug === slug)!.label,
      changes: { themes: filters.themes.filter((t) => t !== slug) },
    });

  if (!chips.length) return null;
  return (
    <ul className="mb-6 flex flex-wrap items-center gap-2" aria-label="Active filters">
      {chips.map((chip) => (
        <li key={chip.label}>
          <Link
            href={packageFiltersHref(basePath, filters, chip.changes)}
            scroll={false}
            replace
            className="inline-flex items-center gap-1.5 rounded-full bg-ocean/10 py-1.5 pl-3 pr-2 text-sm font-medium text-ocean-deep transition-colors hover:bg-ocean/20"
          >
            {chip.label}
            <X className="size-3.5" aria-hidden />
            <span className="sr-only">Remove filter</span>
          </Link>
        </li>
      ))}
      <li>
        <Link href={clearHref} scroll={false} replace className="px-2 text-sm font-semibold text-charcoal underline hover:text-ocean">
          Clear all
        </Link>
      </li>
    </ul>
  );
}

export { StayListingSkeleton as PackageListingSkeleton };
