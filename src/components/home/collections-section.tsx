import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Collection } from "@/data/types";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn, pluralize } from "@/lib/utils";

const accentBadge: Record<Collection["accent"], string> = {
  ocean: "bg-ocean text-white",
  nature: "bg-nature text-white",
  sunshine: "bg-sunshine text-charcoal",
  adventure: "bg-adventure text-white",
};

export function CollectionsSection({ collections }: { collections: (Collection & { stayCount: number })[] }) {
  return (
    <section aria-labelledby="collections-heading" className="bg-ocean-deep py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="collections-heading"
          tone="light"
          eyebrow="Explore collections"
          title="Stays for every kind of trip"
          description="Curated collections to match the mood, the company and the occasion."
          action={{ label: "All collections", href: "/collections" }}
        />
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {collections.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/collections/${c.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-card sm:aspect-[4/3] lg:aspect-[4/5]"
              >
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" aria-hidden />
                <span className={cn("absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold", accentBadge[c.accent])}>
                  {c.stayCount > 0 ? pluralize(c.stayCount, "stay") : "Coming soon"}
                </span>
                <span
                  className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                  aria-hidden
                >
                  <ArrowUpRight className="size-5" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                  <h3 className="text-lg font-bold leading-tight sm:text-xl">{c.name}</h3>
                  <p className="mt-1 hidden text-sm text-white/80 sm:block">{c.tagline}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
