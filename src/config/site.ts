/**
 * Site-wide brand and contact settings.
 * Contact details and social URLs below are placeholders: replace them with the real ones before launch.
 */
export const siteConfig = {
  name: "Firasta Safar",
  tagline: "Travel Beyond Borders.",
  description:
    "Discover and book handpicked villas, private pool villas, holiday homes and boutique resorts across India with Firasta Safar.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  copyrightYear: 2026,
  /** Browser UI colour on mobile (Ocean Blue). Mirrors --color-ocean in globals.css. */
  themeColor: "#307995",
  logo: {
    // Official logo: white wordmark, designed for dark backgrounds. Do not modify the file.
    src: "/brand/firasta-safar-logo.svg",
    width: 1080,
    height: 449,
  },
  contact: {
    email: "hello@firastasafar.com",
    phone: "+91 00000 00000",
    phoneHref: "tel:+910000000000",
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
  { label: "Destinations", href: "/destinations" },
  { label: "Collections", href: "/collections" },
  { label: "Experiences", href: "/experiences" },
];

export const accountNav: NavItem[] = [
  { label: "My account", href: "/account" },
  { label: "My bookings", href: "/account/bookings" },
  { label: "Wishlist", href: "/account/wishlist" },
];
