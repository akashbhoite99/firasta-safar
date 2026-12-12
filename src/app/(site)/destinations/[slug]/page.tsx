import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Info, MessageCircle, Phone } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import { VISA_NOTE } from "@/data/notices";
import { getDestination, getDestinationSlugs, getPackagesForDestination } from "@/lib/data";
import type { RawSearchParams } from "@/lib/search-params";
import { packageWhatsAppMessage } from "@/lib/enquiry";
import { formatINR, pluralize } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { EnquiryForm } from "@/components/package/enquiry-form";
import { PackageCard } from "@/components/package/package-card";
import { destinationOfferLabel } from "@/components/destination/offer-label";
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
    title:
      destination.stayCount > 0
        ? `Villas & Holiday Homes in ${destination.name}`
        : `${destination.name} Tour Packages`,
    description: `${destination.description} ${
      destination.stayCount > 0 ? "Handpicked stays" : "Tour packages and custom trips"
    } in ${destination.name} with Firasta Safar.`,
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
      <Suspense fallback={null}>
        <DestinationPackages params={params} />
      </Suspense>
      <Suspense fallback={<Container className="py-10 sm:py-12"><StayListingSkeleton /></Container>}>
        <DestinationResults params={params} searchParams={searchParams} />
      </Suspense>
      <Suspense fallback={null}>
        <DestinationEnquiry params={params} />
      </Suspense>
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
        <span>{destinationOfferLabel(destination)}</span>
        {destination.startingPrice !== null && <span>Stays from {formatINR(destination.startingPrice)} / night</span>}
      </p>
      {destination.region === "international" && (
        <p className="mt-4 flex max-w-xl items-start gap-2 text-sm text-white/90">
          <Info className="mt-0.5 size-4 shrink-0 text-sunshine" aria-hidden />
          {VISA_NOTE}
        </p>
      )}
    </PageBanner>
  );
}

/** Tour packages here, or "coming soon" with an enquiry form. Hidden for stay-only destinations. */
async function DestinationPackages({ params }: { params: Params }) {
  const { slug } = await params;
  const destination = await getDestination(slug);
  if (!destination?.offersPackages) return null;
  const packages = await getPackagesForDestination(slug);

  return (
    <section aria-labelledby="destination-packages" className="border-b border-line py-12 sm:py-14">
      <Container>
        <SectionHeading
          id="destination-packages"
          eyebrow="Tour packages"
          title={packages.length ? `${destination.name} tour packages` : `${destination.name} packages coming soon`}
          description={
            packages.length
              ? `${pluralize(packages.length, "package")} planned by our team. Enquire and we'll confirm details and dates with you.`
              : "Packages coming soon, enquire for custom itineraries. Tell us your dates and group, and our team will plan a trip for you."
          }
          action={packages.length ? { label: "All packages", href: "/packages" } : undefined}
        />
        {packages.length ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <li key={pkg.id} className="flex min-w-0">
                <PackageCard pkg={pkg} className="w-full" />
              </li>
            ))}
          </ul>
        ) : (
          <a href="#enquire" className={buttonClasses("primary", "md")}>
            Enquire about {destination.name}
          </a>
        )}
      </Container>
    </section>
  );
}

/** Stays here. Hidden where there are no stays yet but packages are sold, so the page leads with packages. */
async function DestinationResults({ params, searchParams }: { params: Params; searchParams: Promise<RawSearchParams> }) {
  const { slug } = await params;
  const destination = await getDestination(slug);
  if (!destination || (destination.stayCount === 0 && destination.offersPackages)) return null;
  return (
    <Container className="py-10 sm:py-12">
      <StayListing
        searchParams={searchParams}
        basePath={`/destinations/${slug}`}
        scope={{ destinationSlug: slug }}
        scopeLabel={destination.name}
      />
    </Container>
  );
}

/** Enquiry form with Call and WhatsApp, on every destination page */
async function DestinationEnquiry({ params }: { params: Params }) {
  const { slug } = await params;
  const destination = await getDestination(slug);
  if (!destination) return null;
  const subject = `a trip to ${destination.name}`;

  return (
    <section id="enquire" aria-labelledby="destination-enquiry" className="scroll-mt-24 bg-surface py-12 sm:py-16">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <div>
          <SectionHeading
            id="destination-enquiry"
            eyebrow="Plan your trip"
            title={`Enquire about ${destination.name}`}
            description="Tell us your dates and group, and our team will get back to you with options and a quote. Prefer to talk? Call or WhatsApp us."
          />
          <div className="-mt-4 flex flex-wrap gap-3">
            <a href={siteConfig.contact.phoneHref} className={buttonClasses("outline", "md")}>
              <Phone className="size-4" aria-hidden />
              Call {siteConfig.contact.phone}
            </a>
            <a
              href={whatsappHref(packageWhatsAppMessage(destination.name))}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("secondary", "md")}
            >
              <MessageCircle className="size-4" aria-hidden />
              WhatsApp us
            </a>
          </div>
        </div>
        <div className="rounded-card bg-white p-6 shadow-card ring-1 ring-line/60 sm:p-8">
          <EnquiryForm subject={subject} destinationSlug={slug} idPrefix="destination-enquiry" />
        </div>
      </Container>
    </section>
  );
}
