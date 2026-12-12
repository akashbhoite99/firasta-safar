import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getDestination, getDestinationSlugs } from "@/lib/data";
import type { RawSearchParams } from "@/lib/search-params";
import { formatINR, pluralize } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { PageBanner } from "@/components/listing/page-banner";
import { PageBannerSkeleton } from "@/components/listing/page-banner-skeleton";
import { StayListing, StayListingSkeleton } from "@/components/listing/stay-listing";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return (await getDestinationSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const destination = await getDestination(slug);
  if (!destination) return { title: "Destination not found" };
  return {
    title: `Villas & Holiday Homes in ${destination.name}`,
    description: `${destination.description} Book handpicked stays in ${destination.name} with Firasta Safar.`,
    alternates: { canonical: `/destinations/${slug}` },
    openGraph: { images: [{ url: destination.image.src, alt: destination.image.alt }] },
  };
}

/**
 * The address (slug and filters) is read inside each Suspense boundary, not at the top of the page,
 * so Next.js can show the page frame instantly while these parts stream in.
 */
export default function DestinationPage({ params, searchParams }: PageProps<"/destinations/[slug]">) {
  return (
    <>
      <Suspense fallback={<PageBannerSkeleton />}>
        <DestinationBanner params={params} />
      </Suspense>
      <Container className="py-10 sm:py-12">
        <Suspense fallback={<StayListingSkeleton />}>
          <DestinationResults params={params} searchParams={searchParams} />
        </Suspense>
      </Container>
    </>
  );
}

async function DestinationBanner({ params }: { params: Params }) {
  const { slug } = await params;
  const destination = await getDestination(slug);
  if (!destination) notFound();

  return (
    <PageBanner
      eyebrow={destination.state}
      title={destination.name}
      description={destination.description}
      image={destination.image}
      crumbs={[{ label: "Home", href: "/" }, { label: "Destinations", href: "/destinations" }, { label: destination.name }]}
    >
      <p className="mt-6 inline-flex flex-wrap gap-x-4 gap-y-1 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/25 backdrop-blur-sm">
        <span>{destination.stayCount > 0 ? pluralize(destination.stayCount, "stay") : "New stays coming soon"}</span>
        {destination.startingPrice !== null && <span>From {formatINR(destination.startingPrice)} / night</span>}
      </p>
    </PageBanner>
  );
}

async function DestinationResults({ params, searchParams }: { params: Params; searchParams: Promise<RawSearchParams> }) {
  const { slug } = await params;
  const destination = await getDestination(slug);
  if (!destination) return null;
  return (
    <StayListing
      searchParams={searchParams}
      basePath={`/destinations/${slug}`}
      scope={{ destinationSlug: slug }}
      scopeLabel={destination.name}
    />
  );
}
