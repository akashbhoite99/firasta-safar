import type { Metadata } from "next";
import { Suspense } from "react";
import { photos } from "@/data/images";
import { Container } from "@/components/ui/container";
import { PageBanner } from "@/components/listing/page-banner";
import { PackageListing, PackageListingSkeleton } from "@/components/listing/package-listing";

export const metadata: Metadata = {
  title: "Tour Packages in India & Abroad",
  description:
    "Guided tour packages with hotel stays, sightseeing and private cabs: Goa, Kashmir, Andaman and more. Enquire by phone, WhatsApp or online.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage({ searchParams }: PageProps<"/packages">) {
  return (
    <>
      <PageBanner
        eyebrow="Tour packages"
        title="Trips planned end to end"
        description="Hotel stays, sightseeing and a private cab, put together by our team. Pick a package and enquire: we'll confirm details and dates with you."
        image={{ src: photos.kashmirMeadow, alt: "Green meadow below snow-capped peaks" }}
        crumbs={[{ label: "Home", href: "/" }, { label: "Packages" }]}
      />
      <Container className="py-10 sm:py-12">
        <Suspense fallback={<PackageListingSkeleton />}>
          <PackageListing searchParams={searchParams} basePath="/packages" />
        </Suspense>
      </Container>
    </>
  );
}
