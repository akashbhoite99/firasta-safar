import Image from "next/image";
import { siteConfig } from "@/config/site";
import { photos } from "@/data/images";
import { Container } from "@/components/ui/container";
import type { Region } from "@/data/types";
import { HeroSearch } from "./hero-search";

export function Hero({
  destinations,
  packageDestinations,
}: {
  destinations: string[];
  packageDestinations: { slug: string; name: string; region: Region }[];
}) {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate flex min-h-[640px] items-center sm:min-h-[720px] lg:min-h-[calc(88vh-4.5rem)]">
      <Image
        src={photos.modernPoolVilla}
        alt="Modern villa with a private pool under a clear blue sky"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ocean-deep/70 via-ocean-deep/45 to-ocean-deep/80" aria-hidden />

      <Container className="py-16 sm:py-20">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 font-heading text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm">
            <span className="size-2 rounded-full bg-sunshine" aria-hidden />
            {siteConfig.tagline}
          </p>
          <h1
            id="hero-heading"
            className="mt-5 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl"
          >
            Discover Stays Worth Travelling For
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
            Find extraordinary villas and holiday homes, or let us plan the whole trip with a guided tour package in India or abroad.
          </p>
        </div>

        <div className="mt-10 max-w-6xl">
          <HeroSearch destinations={destinations} packageDestinations={packageDestinations} />
        </div>
      </Container>
    </section>
  );
}
