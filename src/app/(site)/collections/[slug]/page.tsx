import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCollection, getCollectionSlugs } from "@/lib/data";
import type { RawSearchParams } from "@/lib/search-params";
import { pluralize } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { PageBanner } from "@/components/listing/page-banner";
import { PageBannerSkeleton } from "@/components/listing/page-banner-skeleton";
import { StayListing, StayListingSkeleton } from "@/components/listing/stay-listing";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return (await getCollectionSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) return { title: "Collection not found" };
  return {
    title: `${collection.name}: ${collection.tagline}`,
    description: `${collection.description} Handpicked by Firasta Safar.`,
    alternates: { canonical: `/collections/${slug}` },
    openGraph: { images: [{ url: collection.image.src, alt: collection.image.alt }] },
  };
}

/** Reads the address inside Suspense boundaries so the page frame can show instantly (see destination page). */
export default function CollectionPage({ params, searchParams }: PageProps<"/collections/[slug]">) {
  return (
    <>
      <Suspense fallback={<PageBannerSkeleton />}>
        <CollectionBanner params={params} />
      </Suspense>
      <Container className="py-10 sm:py-12">
        <Suspense fallback={<StayListingSkeleton />}>
          <CollectionResults params={params} searchParams={searchParams} />
        </Suspense>
      </Container>
    </>
  );
}

async function CollectionBanner({ params }: { params: Params }) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) notFound();

  return (
    <PageBanner
      eyebrow="Collection"
      title={collection.name}
      description={collection.description}
      image={collection.image}
      crumbs={[{ label: "Home", href: "/" }, { label: "Collections", href: "/collections" }, { label: collection.name }]}
    >
      <p className="mt-6 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/25 backdrop-blur-sm">
        {collection.stayCount > 0 ? pluralize(collection.stayCount, "stay") : "New stays coming soon"} · {collection.tagline}
      </p>
    </PageBanner>
  );
}

async function CollectionResults({ params, searchParams }: { params: Params; searchParams: Promise<RawSearchParams> }) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) return null;
  return (
    <StayListing
      searchParams={searchParams}
      basePath={`/collections/${slug}`}
      scope={{ collectionSlug: slug }}
      scopeLabel={collection.name}
    />
  );
}
