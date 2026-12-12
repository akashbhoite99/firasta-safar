import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import { GENERAL_WHATSAPP_MESSAGE } from "@/lib/enquiry";
import { getPopularDestinationLinks } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { FacebookIcon, InstagramIcon, XIcon, YoutubeIcon } from "@/components/ui/social-icons";
import { Logo } from "./logo";
import { NewsletterForm } from "./newsletter-form";

const exploreLinks = [
  { label: "Explore Stays", href: "/stays" },
  { label: "Tour Packages", href: "/packages" },
  { label: "Destinations", href: "/destinations" },
  { label: "Collections", href: "/collections" },
  { label: "Experiences", href: "/experiences" },
  { label: "Contact Us", href: "/contact" },
];

const companyLinks = [
  { label: "List Your Property", href: "/list-your-property" },
  { label: "Owner Dashboard", href: "/owner/dashboard" },
  { label: "My Enquiries", href: "/account/enquiries" },
  { label: "Wishlist", href: "/account/wishlist" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Cancellation Policy", href: "/cancellation-policy" },
];

const socials = [
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
  { label: "YouTube", href: siteConfig.social.youtube, Icon: YoutubeIcon },
  { label: "X", href: siteConfig.social.x, Icon: XIcon },
];

export async function Footer() {
  const popularDestinations = await getPopularDestinationLinks(6);

  return (
    <footer className="bg-ocean text-white">
      {/* Newsletter */}
      <div className="border-b border-white/15">
        <Container className="grid gap-6 py-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sunshine">The Firasta Letter</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Get inspired for your next escape</h2>
            <p className="mt-2 text-white/80">
              New stays, seasonal offers and travel stories, once a fortnight. No spam, ever.
            </p>
          </div>
          <NewsletterForm />
        </Container>
      </div>

      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo size="lg" />
          <p className="mt-5 font-heading text-xl font-semibold text-sunshine">{siteConfig.tagline}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">
            Handpicked villas, holiday homes and boutique resorts across India, chosen for the moments you&apos;ll remember.
          </p>
          <ul className="mt-6 flex gap-3" aria-label="Social media">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white hover:text-ocean"
                >
                  <Icon className="size-5" />
                  <span className="sr-only">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterColumn title="Explore" links={exploreLinks} className="lg:col-span-2" />
        <FooterColumn title="Popular destinations" links={popularDestinations} className="lg:col-span-3" />

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-white/70">Contact us</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-sunshine" aria-hidden />
              <a href={siteConfig.contact.phoneHref} className="hover:underline">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-sunshine" aria-hidden />
              <a href={whatsappHref(GENERAL_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer" className="hover:underline">
                WhatsApp us
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-sunshine" aria-hidden />
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:underline">
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-sunshine" aria-hidden />
              <span>{siteConfig.contact.hours}</span>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-sunshine" aria-hidden />
              <span>{siteConfig.contact.address}</span>
            </li>
          </ul>
          <FooterColumn title="For you" links={companyLinks} className="mt-8" />
        </div>
      </Container>

      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-3 py-6 text-sm text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  className,
}: {
  title: string;
  links: { label: string; href: string }[];
  className?: string;
}) {
  return (
    <div className={className}>
      <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-white/70">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-white/90 hover:text-white hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
