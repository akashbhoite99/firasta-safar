import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCollections } from "@/lib/data";
import { cn, pluralize } from "@/lib/utils";
import type { Collection } from "@/data/types";
import { Container } from "@/components/ui/container";
import { PageBanner } from "@/components/listing/page-banner";

export const metadata: Metadata = {
  title: "Curated Stay Collections",
  description:
    "Luxury escapes, private pool villas, romantic getaways, family retreats, pet-friendly homes and more, curated by Firasta Safar.",
  alternates: { canonical: "/collections" },
};

const accentBadge: Record<Collection["accent"], string> = {
  ocean: "bg-ocean text-white",
  nature: "bg-nature text-white",
  sunshine: "bg-sunshine text-charcoal",
  adventure: "bg-adventure text-white",
};

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <>
      <PageBanner
        eyebrow="Collections"
        title="Stays for every kind of trip"
        description="Curated collections to match the mood, the company and the occasion."
        crumbs={[{ label: "Home", href: "/" }, { label: "Collections" }]}
      />
      <Container className="py-12 sm:py-16">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/collections/${c.slug}`}
                className="group block overflow-hidden rounded-card bg-white shadow-card ring-1 ring-line/60 transition-shadow hover:shadow-card-hover"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className={cn("absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold", accentBadge[c.accent])}>
                    {c.stayCount > 0 ? pluralize(c.stayCount, "stay") : "Coming soon"}
                  </span>
                </div>
                <div className="p-5">
                  <h2 className="text-xl font-bold text-ocean-deep">{c.name}</h2>
                  <p className="mt-1 text-sm font-medium text-nature">{c.tagline}</p>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{c.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
