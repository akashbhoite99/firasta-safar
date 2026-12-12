import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { PageBanner } from "@/components/listing/page-banner";
import { StayListing, StayListingSkeleton } from "@/components/listing/stay-listing";

export const metadata: Metadata = {
  title: "Explore Villas, Holiday Homes & Resorts",
  description:
    "Search handpicked private pool villas, holiday homes, lakeside cottages and boutique resorts across India. Filter by dates, guests, price, amenities and rating.",
  // Filtered variations of this page all point search engines to the main listing.
  alternates: { canonical: "/stays" },
};

export default function StaysPage({ searchParams }: PageProps<"/stays">) {
  return (
    <>
      <PageBanner
        eyebrow="Explore stays"
        title="Find your next escape"
        description="Villas, cottages and boutique resorts across India, each one handpicked for its setting and service."
        crumbs={[{ label: "Home", href: "/" }, { label: "Stays" }]}
      />
      <Container className="py-10 sm:py-12">
        <Suspense fallback={<StayListingSkeleton />}>
          <StayListing searchParams={searchParams} basePath="/stays" />
        </Suspense>
      </Container>
    </>
  );
}
