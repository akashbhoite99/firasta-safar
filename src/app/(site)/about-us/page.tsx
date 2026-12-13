import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Home, IndianRupee, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import { getDestinationNames } from "@/lib/data";
import { GENERAL_WHATSAPP_MESSAGE } from "@/lib/enquiry";
import { buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageBanner } from "@/components/listing/page-banner";

export const metadata: Metadata = {
  title: "About Us",
  description: `${siteConfig.legalName}, founded by ${siteConfig.founder}: villa stays across India and tour packages to India, Vietnam, Bali, Thailand and Dubai. ${siteConfig.tagline}`,
  alternates: { canonical: "/about-us" },
  openGraph: { title: `About ${siteConfig.name}`, description: siteConfig.tagline },
};

const offers = (stayPlaces: string[]) => [
  {
    Icon: Home,
    title: "Villa stays across India",
    text: `Villas, holiday homes and boutique resorts in ${listJoin(stayPlaces)}.`,
    href: "/stays",
    cta: "Explore stays",
  },
  {
    Icon: Compass,
    title: "Tour packages, at home and abroad",
    text: "Planned trips across India, and to Vietnam, Bali, Thailand and Dubai, with the itinerary laid out day by day.",
    href: "/packages",
    cta: "See tour packages",
  },
];

/** Every point here describes how the site and enquiry process actually work, so it can be checked. */
const reasons = [
  {
    Icon: IndianRupee,
    title: "Starting prices, shown upfront",
    text: "Every stay and package shows its starting price. We confirm your full quote with you before anything is final.",
  },
  {
    Icon: ShieldCheck,
    title: "Enquire without committing",
    text: "Sending an enquiry doesn't reserve or charge anything. We check your dates and come back to you first.",
  },
  {
    Icon: Phone,
    title: "Talk to a person",
    text: `Call or WhatsApp our team on ${siteConfig.contact.phone}, ${siteConfig.contact.hours.toLowerCase()}.`,
  },
  {
    Icon: MessageCircle,
    title: "Stays and tours in one place",
    text: "Enquire about a villa, a tour package, or both together. One team plans it with you.",
  },
];

export default async function AboutPage() {
  const stayPlaces = await getDestinationNames();
  return (
    <>
      <PageBanner
        eyebrow="About us"
        title={siteConfig.tagline}
        description={`${siteConfig.legalName}, founded by ${siteConfig.founder}. We help you find a place to stay and plan the trip around it, in India and beyond.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <Container className="grid gap-12 py-14 sm:py-16 lg:grid-cols-2">
        <section aria-labelledby="story">
          <h2 id="story" className="text-2xl font-bold text-ocean-deep sm:text-3xl">
            Our story
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-charcoal/85">
            <p>
              {siteConfig.legalName} was founded by <strong className="text-charcoal">{siteConfig.founder}</strong> with
              one simple aim: to give everyone who dreams of travelling beyond borders the best experience possible,
              from the first question to the journey home.
            </p>
            <p>
              Planning a holiday shouldn&apos;t feel like guesswork. So we bring the two things a good trip needs into
              one place: a comfortable stay you&apos;ll look forward to returning to each evening, and a well-planned
              itinerary for the days in between.
            </p>
            <p>
              Whether it&apos;s a weekend villa in the Sahyadris or a week exploring Bali, our team talks it through
              with you and shapes the trip around the way you like to travel.
            </p>
          </div>
        </section>
        <section aria-labelledby="mission">
          <h2 id="mission" className="text-2xl font-bold text-ocean-deep sm:text-3xl">
            Our mission
          </h2>
          <p className="mt-4 font-heading text-xl font-semibold text-nature">{siteConfig.tagline}</p>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-charcoal/85">
            <p>
              For us, travelling beyond borders means more than crossing a map. It means stepping past the usual
              itinerary, past the stress of planning, and into the moments that make a trip worth remembering.
            </p>
            <p>Our mission is to make that kind of travel easy and honest:</p>
            <ul className="space-y-2 text-base">
              {[
                "Clear starting prices, with your full quote confirmed before anything is final",
                "Real people to talk to, on call or WhatsApp",
                "Stays and tours planned around you, not a one-size-fits-all package",
              ].map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-adventure" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Container>

      <section aria-labelledby="offer" className="bg-surface py-14 sm:py-16">
        <Container>
          <h2 id="offer" className="text-2xl font-bold text-ocean-deep sm:text-3xl">
            What we offer
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {offers(stayPlaces).map(({ Icon, title, text, href, cta }) => (
              <li key={title} className="flex flex-col rounded-card bg-white p-6 shadow-card ring-1 ring-line/60">
                <span className="flex size-12 items-center justify-center rounded-full bg-ocean/10 text-ocean">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-bold text-charcoal">{title}</h3>
                <p className="mt-2 flex-1 text-charcoal/75">{text}</p>
                <Link href={href} className="mt-4 font-semibold text-ocean hover:underline">
                  {cta} →
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="why" className="py-14 sm:py-16">
        <Container>
          <h2 id="why" className="text-2xl font-bold text-ocean-deep sm:text-3xl">
            Why choose us
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ Icon, title, text }) => (
              <li key={title}>
                <Icon className="size-7 text-nature" aria-hidden />
                <h3 className="mt-3 font-bold text-charcoal">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="enquire" className="bg-ocean-deep py-14 text-white sm:py-16">
        <Container className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="enquire" className="text-2xl font-bold sm:text-3xl">
              Planning a trip?
            </h2>
            <p className="mt-2 max-w-xl text-white/80">
              Tell us where and when, and we&apos;ll come back with options and a quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className={buttonClasses("primary", "lg")}>
              Enquire Now
            </Link>
            <a
              href={whatsappHref(GENERAL_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("outline-light", "lg")}
            >
              <MessageCircle className="size-5" aria-hidden />
              WhatsApp us
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}

function listJoin(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}
