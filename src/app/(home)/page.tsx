import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import {
  getCollections,
  getDestinationNames,
  getExperiences,
  getFeaturedDestinations,
  getFeaturedProperties,
  getTestimonials,
  getWeekendGetaways,
} from "@/lib/data";
import { Hero } from "@/components/home/hero";
import { BrandIntro } from "@/components/home/brand-intro";
import { FeaturedDestinations } from "@/components/home/featured-destinations";
import { FeaturedProperties } from "@/components/home/featured-properties";
import { CollectionsSection } from "@/components/home/collections-section";
import { WeekendGetaways } from "@/components/home/weekend-getaways";
import { ExperiencesSection } from "@/components/home/experiences-section";
import { Testimonials } from "@/components/home/testimonials";
import { OwnerCta } from "@/components/home/owner-cta";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | Luxury Villas & Holiday Homes in India` },
  description:
    "Discover stays worth travelling for. Book handpicked private pool villas, holiday homes and boutique resorts in Lonavala, Alibaug, Goa, Coorg, Udaipur and more.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [destinationNames, destinations, featured, collections, getaways, experiences, testimonials] =
    await Promise.all([
      getDestinationNames(),
      getFeaturedDestinations(),
      getFeaturedProperties(8),
      getCollections(),
      getWeekendGetaways(),
      getExperiences(),
      getTestimonials(),
    ]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: new URL(siteConfig.logo.src, siteConfig.url).toString(),
    areaServed: "IN",
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/stays?location={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Hero destinations={destinationNames} />
      <BrandIntro />
      <FeaturedDestinations destinations={destinations} />
      <FeaturedProperties properties={featured} />
      <CollectionsSection collections={collections} />
      <WeekendGetaways getaways={getaways} />
      <ExperiencesSection experiences={experiences} />
      <Testimonials testimonials={testimonials} />
      <OwnerCta />
    </>
  );
}
