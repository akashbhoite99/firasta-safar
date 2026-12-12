import Image from "next/image";
import Link from "next/link";
import type { DestinationWithStats } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RegionTabs } from "@/components/destination/region-tabs";
import { destinationOfferLabel } from "@/components/destination/offer-label";

export function FeaturedDestinations({ destinations }: { destinations: DestinationWithStats[] }) {
  const india = destinations.filter((d) => d.region === "india");
  const international = destinations.filter((d) => d.region === "international");

  return (
    <section aria-labelledby="destinations-heading" className="bg-surface py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="destinations-heading"
          eyebrow="Featured destinations"
          title="Where will you wake up next?"
          description="From Konkan beaches and Kashmir valleys to Bali and Dubai: stays across India, and tour packages at home and abroad."
          action={{ label: "All destinations", href: "/destinations" }}
        />
        <RegionTabs
          tabs={[
            { key: "india", label: "India", count: india.length, panel: <DestinationStrip destinations={india} /> },
            {
              key: "international",
              label: "International",
              count: international.length,
              panel: <DestinationStrip destinations={international} />,
            },
          ]}
        />
      </Container>
    </section>
  );
}

function DestinationStrip({ destinations }: { destinations: DestinationWithStats[] }) {
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-4 xl:grid-cols-6">
      {destinations.map((d) => (
        <li key={d.slug} className="w-[70%] shrink-0 snap-start sm:w-auto">
          <Link
            href={`/destinations/${d.slug}`}
            className="group relative block aspect-[3/4] overflow-hidden rounded-card shadow-card"
          >
            <Image
              src={d.image.src}
              alt={d.image.alt}
              fill
              sizes="(min-width: 1280px) 16vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 70vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <h3 className="text-xl font-bold">{d.name}</h3>
              <p className="text-sm text-white/80">{d.state}</p>
              <p className="mt-2 inline-flex rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold backdrop-blur-sm">
                {destinationOfferLabel(d)}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
