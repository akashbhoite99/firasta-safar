import type { Property } from "@/data/types";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PropertyCard } from "@/components/property/property-card";

export function FeaturedProperties({ properties }: { properties: Property[] }) {
  return (
    <section aria-labelledby="featured-heading" className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="featured-heading"
          eyebrow="Featured stays"
          title="Handpicked homes our guests love"
          description="Top-rated villas, cottages and boutique resorts, chosen for their setting, service and character."
          action={{ label: "Explore all stays", href: "/stays" }}
        />
        {properties.length === 0 ? (
          <p className="rounded-card bg-surface p-10 text-center text-charcoal/70">
            New stays are being added. Please check back soon.
          </p>
        ) : (
          <ul className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 scrollbar-none md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3 xl:grid-cols-4">
            {properties.map((property) => (
              <li key={property.id} className="flex w-[85%] shrink-0 snap-start sm:w-[60%] md:w-auto">
                <PropertyCard property={property} className="w-full" />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
