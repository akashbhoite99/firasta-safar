/**
 * Site-wide brand and contact settings.
 * The phone and WhatsApp numbers are real (from PACKAGES_ADDENDUM.md). The email, address and social
 * URLs are still placeholders: replace them before launch. Never hardcode the number in components.
 */
const PHONE_DIGITS = "919546035333";
export const siteConfig = {
  name: "Firasta Safar",
  tagline: "Travel Beyond Borders.",
  description:
    "Handpicked villas and holiday homes across India, plus guided tour packages in India and abroad, with Firasta Safar.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  copyrightYear: 2026,
  /** Browser UI colour on mobile (Ocean Blue). Mirrors --color-ocean in globals.css. */
  themeColor: "#307995",
  logo: {
    // Official logo: white wordmark, designed for dark backgrounds. Do not modify the file.
    src: "/brand/firasta-safar-logo.svg",
    width: 1080,
    height: 449,
    /**
     * Official dark-text version for white backgrounds, to be supplied by the brand owner.
     * Until it exists, the logo above is shown inside a small Charcoal badge so its white text stays visible.
     * When the file is added to public/brand/, set its path (and size, if different) here.
     */
    onLightSrc: null as string | null,
  },
  contact: {
    email: "hello@firastasafar.com",
    phone: "+91 9546035333",
    phoneHref: `tel:+${PHONE_DIGITS}`,
    /** WhatsApp uses the same number as calls unless the owner says otherwise */
    whatsappNumber: PHONE_DIGITS,
    hours: "Every day, 9 am – 9 pm IST",
    address: "Mumbai, Maharashtra, India",
  },
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
    x: "https://x.com/",
  },
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Explore Stays", href: "/stays" },
  { label: "Packages", href: "/packages" },
  { label: "Destinations", href: "/destinations" },
  { label: "About Us", href: "/about" },
];

/** wa.me link that opens WhatsApp with a message already written */
export function whatsappHref(message: string) {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const accountNav: NavItem[] = [
  { label: "My account", href: "/account" },
  { label: "My enquiries", href: "/account/enquiries" },
  { label: "Wishlist", href: "/account/wishlist" },
];
