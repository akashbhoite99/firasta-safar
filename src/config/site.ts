/**
 * Site-wide brand and contact settings.
 * The phone and WhatsApp numbers are real (from PACKAGES_ADDENDUM.md). The email, address and social
 * URLs are still placeholders: replace them before launch. Never hardcode the number in components.
 */
const PHONE_DIGITS = "919546035333";
export const siteConfig = {
  name: "Firasta Safar",
  legalName: "Firasta Safar Pvt. Ltd.",
  founder: "Munna Shaikh",
  tagline: "Travel Beyond Borders.",
  description:
    "Handpicked villas and holiday homes across India, plus guided tour packages in India and abroad, with Firasta Safar.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  copyrightYear: 2026,
  /**
   * Sender of the "new lead" emails. Resend's test sender only delivers to the email address of your
   * Resend account. After verifying your own domain in Resend, change this to e.g.
   * "Firasta Safar <enquiries@yourdomain.com>".
   */
  enquiryEmailFrom: "Firasta Safar <onboarding@resend.dev>",
  /** Browser UI colour on mobile (Ocean Blue). Mirrors --color-ocean in globals.css. */
  themeColor: "#307995",
  /** Official logo files in public/brand/. Never modify them. */
  logo: {
    /** Black-text, horizontal version: the one the site uses, always on a white or light background */
    src: "/brand/firasta-safar-black-logo-copy.svg",
    width: 1080,
    height: 449,
    /** Where the artwork sits inside the file, which has empty space around it; the site trims that space on display */
    artwork: { x: 95, y: 89, width: 890, height: 271 },
    /** White-text, horizontal version, for dark backgrounds only (not used at the moment) */
    whiteTextSrc: "/brand/firasta-safar-logo.svg",
  },
  contact: {
    email: "hello@firastasafar.com",
    phone: "+91 9546035333",
    phoneHref: `tel:+${PHONE_DIGITS}`,
    /** Confirmed by the owner: WhatsApp uses the same number as calls */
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
