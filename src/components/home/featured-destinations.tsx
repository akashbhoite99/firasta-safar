import Image from "next/image";
import Link from "next/link";
import type { DestinationWithStats } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { pluralize } from "@/lib/utils";

export function FeaturedDestinations({ destinations }: { destinations: DestinationWithStats[] }) {
  return (
    <section aria-labelledby="destinations-heading" className="bg-surface py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="destinations-heading"
          eyebrow="Featured destinations"
          title="Where will you wake up next?"
          description="From Konkan beaches to Himalayan valleys, explore India's favourite escapes."
          action={{ label: "All destinations", href: "/destinations" }}
        />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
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
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 70vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <h3 className="text-xl font-bold">{d.name}</h3>
                  <p className="text-sm text-white/80">{d.state}</p>
                  <p className="mt-2 inline-flex rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold backdrop-blur-sm">
                    {d.stayCount > 0 ? `${pluralize(d.stayCount, "stay")} available` : "New stays coming soon"}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
