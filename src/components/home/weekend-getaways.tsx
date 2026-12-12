import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Car } from "lucide-react";
import type { WeekendGetawayDetails } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonClasses } from "@/components/ui/button";
import { formatINR } from "@/lib/utils";

export function WeekendGetaways({ getaways }: { getaways: WeekendGetawayDetails[] }) {
  return (
    <section aria-labelledby="getaways-heading" className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="getaways-heading"
          eyebrow="Trending weekend getaways"
          title="Escape the city this weekend"
          description="Easy drives from Mumbai, Pune and Bengaluru to stays that feel a world away."
        />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 scrollbar-none sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          {getaways.map((g) => (
            <li
              key={g.id}
              className="relative flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-card bg-white shadow-card ring-1 ring-line/60 sm:w-[380px]"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={g.destination.image.src}
                  alt={g.destination.image.alt}
                  fill
                  sizes="(min-width: 640px) 380px, 85vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-sunshine px-3 py-1 text-xs font-semibold text-charcoal">
                  <Car className="size-3.5" aria-hidden />
                  From {g.fromCity} · {g.travelTime}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-bold text-ocean-deep">{g.destination.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">{g.inspiration}</p>

                {g.featuredProperties.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">Featured stays</p>
                    <ul className="mt-2 space-y-1.5">
                      {g.featuredProperties.map((p) => (
                        <li key={p.id}>
                          <Link
                            href={`/stays/${p.slug}`}
                            className="group flex items-center justify-between gap-3 text-sm font-medium text-charcoal hover:text-ocean"
                          >
                            <span className="truncate">{p.name}</span>
                            <ArrowRight className="size-4 shrink-0 text-ocean transition-transform group-hover:translate-x-0.5" aria-hidden />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <p className="text-sm text-charcoal/70">
                    {g.startingPrice !== null ? (
                      <>
                        Starting from
                        <span className="block text-lg font-bold text-charcoal">
                          {formatINR(g.startingPrice)}
                          <span className="text-sm font-normal text-charcoal/60"> / night</span>
                        </span>
                      </>
                    ) : (
                      "New stays coming soon"
                    )}
                  </p>
                  <Link href={`/destinations/${g.destinationSlug}`} className={buttonClasses("secondary", "sm")}>
                    Explore
                    <span className="sr-only"> {g.destination.name}</span>
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
