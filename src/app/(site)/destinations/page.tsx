import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllDestinations, type DestinationWithStats } from "@/lib/data";
import { formatINR } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { PageBanner } from "@/components/listing/page-banner";
import { RegionTabs } from "@/components/destination/region-tabs";
import { destinationOfferLabel } from "@/components/destination/offer-label";

export const metadata: Metadata = {
  title: "Destinations in India & Abroad",
  description:
    "Villas and holiday homes across India, and tour packages to Goa, Kashmir, Andaman, Manali, Vietnam, Bali, Thailand and Dubai.",
  alternates: { canonical: "/destinations" },
};

export default async function DestinationsPage() {
  const destinations = await getAllDestinations();
  const india = destinations.filter((d) => d.region === "india");
  const international = destinations.filter((d) => d.region === "international");

  return (
    <>
      <PageBanner
        eyebrow="Destinations"
        title="Where will you wake up next?"
        description="From monsoon-soaked Sahyadri ridges to Kashmir's valleys and the beaches of Bali, pick a destination to see its stays and tour packages."
        crumbs={[{ label: "Home", href: "/" }, { label: "Destinations" }]}
      />
      <Container className="py-12 sm:py-16">
        <RegionTabs
          tabs={[
            { key: "india", label: "India", count: india.length, panel: <DestinationGrid destinations={india} /> },
            {
              key: "international",
              label: "International",
              count: international.length,
              panel: <DestinationGrid destinations={international} />,
            },
          ]}
        />
      </Container>
    </>
  );
}

function DestinationGrid({ destinations }: { destinations: DestinationWithStats[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {destinations.map((d) => (
        <li key={d.slug}>
          <Link
            href={`/destinations/${d.slug}`}
            className="group block overflow-hidden rounded-card bg-white shadow-card ring-1 ring-line/60 transition-shadow hover:shadow-card-hover"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={d.image.src}
                alt={d.image.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ocean-deep">
                {destinationOfferLabel(d)}
              </span>
            </div>
            <div className="p-5">
              <h2 className="text-xl font-bold text-ocean-deep">{d.name}</h2>
              <p className="text-sm text-charcoal/60">{d.state}</p>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{d.tagline}</p>
              {d.startingPrice !== null && (
                <p className="mt-3 text-sm text-charcoal/70">
                  Stays from <strong className="text-charcoal">{formatINR(d.startingPrice)}</strong> / night
                </p>
              )}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
