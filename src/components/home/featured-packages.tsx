import type { PackageWithDestinations } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PackageCard } from "@/components/package/package-card";

export function FeaturedPackages({ packages }: { packages: PackageWithDestinations[] }) {
  if (packages.length === 0) return null;
  return (
    <section aria-labelledby="packages-heading" className="bg-surface py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="packages-heading"
          eyebrow="Featured tour packages"
          title="Trips planned end to end"
          description="Hotel stays, sightseeing and transport put together by our team. Pick a package and enquire."
          action={{ label: "All packages", href: "/packages" }}
        />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 scrollbar-none md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 xl:grid-cols-4">
          {packages.map((pkg) => (
            <li key={pkg.id} className="flex w-[85%] shrink-0 snap-start sm:w-[60%] md:w-auto">
              <PackageCard pkg={pkg} className="w-full" sizes="(min-width: 1280px) 25vw, (min-width: 768px) 45vw, 85vw" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
