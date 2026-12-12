import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CalendarDays, ChevronRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { VISA_NOTE } from "@/data/notices";
import { getPackage, getPackageSlugs, getRelatedPackages, getStaysNearPackage } from "@/lib/data";
import { DETAILS_ON_ENQUIRY, durationLabel } from "@/lib/package-params";
import { packageFaq } from "@/lib/package-faq";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PropertyCard } from "@/components/property/property-card";
import { EnquiryActions } from "@/components/package/enquiry-actions";
import { LimitedSlotsBadge, PackageBadges } from "@/components/package/package-badges";
import { PackageCard } from "@/components/package/package-card";
import { PackageGallery } from "@/components/package/package-gallery";
import { PackagePrice } from "@/components/package/package-price";
import { DetailSection, Faq, IconList, Itinerary } from "@/components/package/package-sections";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return (await getPackageSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackage(slug);
  if (!pkg) return { title: "Package not found" };
  const duration = durationLabel(pkg.durationNights, pkg.durationDays);
  return {
    title: duration ? `${pkg.title} (${duration})` : pkg.title,
    description: pkg.summary,
    alternates: { canonical: `/packages/${slug}` },
    openGraph: { images: [{ url: pkg.images[0].src, alt: pkg.images[0].alt }] },
  };
}

/** The slug is read inside Suspense so the page frame can show instantly (see destination page). */
export default function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  return (
    <Suspense fallback={<PackageDetailSkeleton />}>
      <PackageDetail params={params} />
    </Suspense>
  );
}

async function PackageDetail({ params }: { params: Params }) {
  const { slug } = await params;
  const pkg = await getPackage(slug);
  if (!pkg) notFound();

  const [related, stays] = await Promise.all([getRelatedPackages(pkg), getStaysNearPackage(pkg)]);
  const faq = packageFaq(pkg);
  const notes = [...pkg.notes, ...(pkg.region === "international" ? [VISA_NOTE] : [])];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.summary,
    touristType: pkg.themes,
    ...(pkg.places.length ? { itinerary: pkg.places.map((name) => ({ "@type": "Place", name })) } : {}),
    provider: { "@type": "TravelAgency", name: siteConfig.name, telephone: siteConfig.contact.phone },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Container className="py-8 sm:py-10">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-charcoal/60">
            <li>
              <Link href="/" className="hover:text-ocean">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight className="size-3.5" aria-hidden />
              <Link href="/packages" className="hover:text-ocean">
                Packages
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight className="size-3.5" aria-hidden />
              <span aria-current="page" className="text-charcoal">
                {pkg.title}
              </span>
            </li>
          </ol>
        </nav>

        <header className="mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <PackageBadges pkg={pkg} />
            {pkg.limitedSlots && <LimitedSlotsBadge />}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-ocean-deep sm:text-4xl">{pkg.title}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-charcoal/75">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4 text-ocean" aria-hidden />
              {pkg.places.length ? pkg.places.join(" · ") : pkg.destinationNames.join(" · ")}
            </span>
            {pkg.season && (
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-4 text-ocean" aria-hidden />
                Best time: {pkg.season}
              </span>
            )}
          </p>
        </header>

        <PackageGallery images={pkg.images} title={pkg.title} />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="min-w-0">
            {/* Price for phones and tablets; desktop shows it in the sticky card */}
            <div className="mb-8 rounded-card bg-surface p-5 lg:hidden">
              <PackagePrice pkg={pkg} size="lg" />
            </div>

            <DetailSection id="overview" title="Overview">
              <p className="text-lg leading-relaxed text-charcoal/85">{pkg.summary}</p>
            </DetailSection>

            {pkg.highlights.length > 0 && (
              <DetailSection id="highlights" title="Highlights">
                <IconList items={pkg.highlights} icon="check" />
              </DetailSection>
            )}

            {pkg.detailsOnEnquiry ? (
              <DetailSection id="details" title={DETAILS_ON_ENQUIRY}>
                <div className="rounded-2xl bg-sunshine/10 p-5">
                  <p className="text-charcoal/85">
                    The duration, itinerary, hotels and what&apos;s included are shared when you enquire. Call, WhatsApp
                    or send the enquiry form and our team will send you the details for your dates.
                  </p>
                </div>
              </DetailSection>
            ) : (
            <DetailSection id="inclusions" title="What's included">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="mb-3 font-semibold text-nature">Inclusions</h3>
                  {pkg.inclusions.length ? (
                    <IconList items={pkg.inclusions} icon="check" />
                  ) : (
                    <p className="text-charcoal/70">Ask us for the full list of inclusions.</p>
                  )}
                </div>
                <div>
                  <h3 className="mb-3 font-semibold text-adventure">Exclusions</h3>
                  {pkg.exclusions.length ? (
                    <IconList items={pkg.exclusions} icon="cross" />
                  ) : (
                    <p className="text-charcoal/70">Not listed yet. Ask us what isn&apos;t included.</p>
                  )}
                </div>
              </div>
              {pkg.askUs.length > 0 && (
                <div className="mt-6 rounded-2xl bg-sunshine/10 p-4">
                  <h3 className="mb-3 font-semibold text-charcoal">Not confirmed yet: ask us</h3>
                  <IconList items={pkg.askUs} icon="ask" />
                </div>
              )}
            </DetailSection>
            )}

            {pkg.itinerary.length > 0 && (
              <DetailSection id="itinerary" title="Day-by-day itinerary">
                <Itinerary days={pkg.itinerary} />
              </DetailSection>
            )}

            {pkg.hotels.length > 0 && (
              <DetailSection id="hotels" title="Where you'll stay">
                <IconList items={pkg.hotels} icon="hotel" />
              </DetailSection>
            )}

            {notes.length > 0 && (
              <DetailSection id="notes" title="Important notes">
                <IconList items={notes} icon="info" />
              </DetailSection>
            )}

            <DetailSection id="faq" title="Frequently asked questions">
              <Faq items={faq} />
            </DetailSection>
          </div>

          <aside aria-label="Enquire about this package">
            <EnquiryActions
              subject={pkg.title}
              packageSlug={pkg.slug}
              summary={
                <>
                  <PackagePrice pkg={pkg} size="lg" />
                  <p className="mt-2 text-sm text-charcoal/70">
                    {durationLabel(pkg.durationNights, pkg.durationDays) && pkg.places.length ? (
                      <>
                        {durationLabel(pkg.durationNights, pkg.durationDays)} · {pkg.places.slice(0, 3).join(", ")}
                        {pkg.places.length > 3 ? " and more" : ""}
                      </>
                    ) : (
                      DETAILS_ON_ENQUIRY
                    )}
                  </p>
                </>
              }
            />
          </aside>
        </div>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related-packages" className="bg-surface py-14">
          <Container>
            <SectionHeading
              id="related-packages"
              eyebrow="More packages"
              title="You might also like"
              action={{ label: "All packages", href: "/packages" }}
            />
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.id} className="flex min-w-0">
                  <PackageCard pkg={p} className="w-full" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {stays.length > 0 && (
        <section aria-labelledby="related-stays" className="py-14">
          <Container>
            <SectionHeading
              id="related-stays"
              eyebrow="Stays nearby"
              title={`Prefer your own villa in ${pkg.destinationNames[0]}?`}
              action={{ label: "See all stays", href: `/destinations/${pkg.destinationSlugs[0]}` }}
            />
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {stays.map((p) => (
                <li key={p.id} className="flex min-w-0">
                  <PropertyCard property={p} className="w-full" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}

function PackageDetailSkeleton() {
  return (
    <div role="status" aria-label="Loading package">
    <Container className="py-8 sm:py-10">
      <div className="h-4 w-56 animate-pulse rounded bg-surface" />
      <div className="mt-8 h-6 w-40 animate-pulse rounded-full bg-surface" />
      <div className="mt-4 h-10 w-3/4 max-w-xl animate-pulse rounded-lg bg-surface" />
      <div className="mt-3 h-5 w-1/2 max-w-md animate-pulse rounded bg-surface" />
      <div className="mt-6 aspect-[4/3] animate-pulse rounded-2xl bg-surface sm:aspect-auto sm:h-[420px]" />
    </Container>
    </div>
  );
}
