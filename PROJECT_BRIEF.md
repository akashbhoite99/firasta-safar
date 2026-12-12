# PROJECT: Firasta Safar — Premium Holiday Home & Villa Booking Platform

Act as an expert full-stack developer, senior UI/UX designer, and software architect specializing in premium travel marketplaces.

I want you to build a fully functional, modern, premium holiday home, villa, resort and vacation rental booking platform called **Firasta Safar**, inspired by the user experience and business model of:

- Reference 1: https://www.saffronstays.com/
- Reference 2: https://www.airbnb.co.in/

Use these websites for design and functionality inspiration. Do not copy their branding, proprietary content, layouts or assets. Develop an original brand identity and user experience based on the Firasta Safar brand defined in Section 2.

The objective is to create a premium travel marketplace where customers can discover, compare and explore holiday homes, luxury villas, private pool villas, resorts and unique stays across India.

The website should look and feel like an established premium hospitality brand.

---

# 1. TECHNOLOGY STACK

Use the following technologies:

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Supabase-ready backend architecture
- Supabase Auth-ready authentication
- Supabase Storage-ready image management
- Lucide React icons
- Reusable UI components
- Responsive layouts

Additional requirements:

- Use clean and scalable code architecture.
- Use server components wherever appropriate.
- Use client components only when interactivity is required.
- Follow modern Next.js development practices.
- Implement proper loading, empty and error states.
- Ensure SEO-friendly URLs and metadata.
- Optimize images and website performance.
- Keep the code ready for future API and database integration.

First inspect the existing project structure. Do not unnecessarily overwrite existing files or configurations.

---

# 2. BRAND IDENTITY & DESIGN SYSTEM

Create a distinctive, modern and premium travel marketplace brand identity for FIRASTA SAFAR.

Official Brand Name: Firasta Safar
Official Tagline: Travel Beyond Borders.

The website must consistently communicate the Firasta Safar brand identity across the homepage, navigation, property listings, enquiry pages, customer accounts, owner portal and admin interfaces.

## Brand Personality

- Trustworthy
- Adventurous
- Premium
- Welcoming
- Modern
- Experience-focused
- Professional
- Customer-centric

## Official Brand Colour Palette

Use the colours extracted from the official Firasta Safar logo.

Primary Brand Colours:

- Ocean Blue: `#307995`
- Nature Green: `#047052`
- Sunshine Yellow: `#D09A21`
- Adventure Red: `#C53925`

Supporting Colours:

- White: `#FFFFFF`
- Charcoal: `#252525`
- Light Background: `#F7F8F7`
- Muted Grey: `#858585`

## Colour Usage Guidelines

1. Ocean Blue (`#307995`) – Main brand colour. Use for primary headings, navigation accents (hover and active links), links, selected states and footer backgrounds. Do not use it as the header background.
2. Nature Green (`#047052`) – Supporting brand colour. Use for secondary buttons, nature-related content, success states and selected highlights.
3. Sunshine Yellow (`#D09A21`) – Accent colour. Use sparingly for promotional highlights, badges, icons and special offers.
4. Adventure Red (`#C53925`) – Action colour. Use for primary CTAs, enquiry actions and important promotional elements.
5. White (`#FFFFFF`) – Main page backgrounds and clean content areas.
6. Light Background (`#F7F8F7`) – Alternate section backgrounds and cards.
7. Charcoal (`#252525`) – Body text and readable content.

## Important Colour Rules

- Do not introduce the previous forest-green and beige colour scheme.
- Do not replace the official logo colours with a generic luxury colour palette.
- Maintain visual consistency across every page.
- Use the four brand colours in a balanced way.
- Avoid using all four colours heavily in the same section.
- Maintain excellent text contrast and accessibility.
- Use white text on dark coloured buttons where contrast is sufficient.
- Use dark text on yellow backgrounds for readability.
- Define all colours once as Tailwind theme tokens. Never hardcode hex values inside components.

## Logo Guidelines

- Use the official Firasta Safar logo provided by the user.
- The logo file is expected at `public/brand/` (for example `firasta-safar-logo.svg` or `firasta-safar-logo.png`). A light version may also exist as `firasta-safar-logo-white.png`.
- Preserve the original logo design, proportions, colours and typography.
- Do not recreate, distort, recolour or modify the logo.
- Use the original logo in the website header and footer.
- The header is white with a subtle shadow, so the logo's blue square never blends into it.
- The logo always sits on a light background. Wherever a section is blue or dark (footer, mobile menu, banners), place the logo inside a white rounded container.
- The current logo file has a white wordmark. A dark-text version for light backgrounds is to be supplied by the brand owner; until then the logo is shown inside a small Charcoal badge so every part of it stays visible.
- Create a suitable responsive logo treatment for mobile navigation.
- If the logo file is not present in the project, create a placeholder and clearly identify where the original logo should be added.
- Do not use a generic travel icon as a replacement for the official logo.

## Tagline Integration

Use the official tagline: "Travel Beyond Borders."

Integrate it into:

- Homepage hero section.
- Website footer.
- Brand introduction section.
- About Us section.
- Relevant promotional banners.
- SEO and brand messaging where appropriate.

The tagline should complement the main homepage headline rather than replace it.

## Typography

- Use elegant, modern typography.
- Use a sophisticated sans-serif font such as Poppins or Manrope for headings.
- Use Inter for body content, navigation, forms and buttons.
- Maintain excellent readability and visual hierarchy.

## UI/UX Design Direction

- Premium travel marketplace experience.
- Modern and minimal interface.
- Beautiful destination and property photography.
- Generous whitespace.
- Rounded property cards.
- Subtle shadows.
- Smooth hover interactions.
- Elegant buttons using official brand colours.
- Premium navigation.
- Clean enquiry interfaces.
- Beautiful image galleries.
- Consistent spacing and alignment.
- Mobile-first responsive design.

Avoid generic SaaS dashboard styling. The website must feel like an established, trustworthy Indian travel and hospitality brand.

---

# 3. HOMEPAGE

Create a visually impressive homepage with the following sections.

## A. Navigation Bar

Create a premium sticky navigation bar with a white background and a subtle shadow. Links are Charcoal, with Ocean Blue for hover and the active page. Every item stays on one line.

Include:

- Official Firasta Safar logo (on a light background, see Logo Guidelines)
- Explore Stays
- Packages
- Destinations
- About Us
- List Your Property
- Login / Sign Up
- Profile menu
- Enquire Now CTA (Adventure Red)

The navigation should be responsive and include a mobile menu. Do not show the phone number in the header or mobile menu; it appears in the footer and on enquiry pages. Collections and Experiences are not in the menu, but their pages stay available.

## B. Hero Section

Create a full-width premium hero section featuring stunning luxury villa or holiday home photography.

Include:

Main heading:
"Discover Stays Worth Travelling For"

Tagline (shown alongside the heading, not replacing it):
"Travel Beyond Borders."

Supporting text:
"Find extraordinary villas, holiday homes and unique escapes for your next memorable getaway."

Include a prominent search interface with:

- Where are you going?
- Check-in date
- Check-out date
- Number of guests
- Search button

Use a premium floating search bar with an elegant layout.

## C. Featured Destinations

Show popular travel destinations in India.

Sample destinations:

- Lonavala
- Pawna Lake
- Alibaug
- Goa
- Mahabaleshwar
- Panchgani
- Coorg
- Udaipur
- Manali
- Jaipur

Display destinations using beautiful image cards.

Each card should show:

- Destination image
- Destination name
- Number of available stays

Clicking a destination should open the relevant property listing page.

## D. Featured Properties

Create a premium property discovery section.

Each property card should include:

- Large property image
- Property name
- Location
- Property category
- Guest capacity
- Bedrooms
- Rating
- Price per night
- Wishlist icon
- View Details button

Use a modern Airbnb-inspired card layout.

Include horizontal scrolling or responsive grid layouts.

## E. Explore Collections

Create curated property collections:

- Luxury Escapes
- Private Pool Villas
- Romantic Getaways
- Family Retreats
- Lakeside Stays
- Mountain Hideaways
- Pet-Friendly Stays
- Group Getaways

Each collection should have a beautiful visual identity and dedicated listing page.

## F. Trending Weekend Getaways

Show popular weekend destinations, particularly around major Indian cities.

Display:

- Destination
- Travel inspiration
- Featured properties
- Starting price
- Explore button

## G. Experiences

Create an experience discovery section.

Include:

- Private dining
- Bonfire nights
- Nature trails
- Adventure activities
- Spa and wellness
- Local experiences
- Celebration packages

## H. Testimonials

Display realistic sample customer testimonials with:

- Customer name
- Profile image or avatar
- Rating
- Review
- Property visited

## I. Property Owner Partnership

Create an attractive CTA section:

"Own a Beautiful Stay? Let Us Help You Grow."

Supporting text:
"Partner with us and showcase your property to travellers looking for extraordinary experiences."

CTA: List Your Property.

## J. Newsletter & Footer

Include newsletter subscription, social media links, contact details, useful links, popular destinations and legal information. Show the official logo and the tagline "Travel Beyond Borders." in the footer.

---

# 4. PROPERTY LISTING PAGE

Create a dedicated property discovery page.

Example URL:

/stays

Features:

- Grid and map view toggle.
- Property image cards.
- Destination-based filtering.
- Check-in and check-out filters.
- Guest selection.
- Price range filter.
- Property type filter.
- Amenities filter.
- Ratings filter.
- Sort by recommended.
- Sort by price: low to high.
- Sort by price: high to low.

Property cards should display:

- Property image gallery.
- Property name.
- Location.
- Property type.
- Guest capacity.
- Bedrooms and bathrooms.
- Rating and review count.
- Price per night.
- Wishlist functionality.

Add pagination or a load-more feature.

Use realistic sample property data.

---

# 5. PROPERTY DETAILS PAGE

Create a premium property detail page.

Example URL:

/stays/[slug]

The page should include:

## Property Header

- Property name
- Location
- Rating
- Reviews
- Share button
- Wishlist button

## Image Gallery

- Large main image
- Supporting images
- View all photos button
- Full-screen gallery interaction

## Property Overview

- Property description
- Number of guests
- Bedrooms
- Bathrooms
- Property type

## Amenities

Display facilities using icons.

Examples:

- Swimming pool
- Wi-Fi
- Air conditioning
- Parking
- Kitchen
- Garden
- Bonfire
- Pet-friendly
- Mountain view
- Lake view

## Room Details

Show bedroom-wise information and available facilities.

## Enquiry Card

Stays are sold by enquiry, not online booking. See Section 6.

Create a sticky enquiry card on desktop.

Include:

- "Starting from ₹X per night" (no taxes, totals or price calculator)
- Call button
- WhatsApp button
- Enquire Now button that opens the enquiry form

On mobile, show a fixed "Enquire Now" bar at the bottom of the screen.

## Additional Sections

- Property description
- Host information
- House rules
- Check-in and check-out policies
- Location and map
- Nearby attractions
- Guest reviews
- Frequently asked questions
- Similar properties

---

# 6. ENQUIRY SYSTEM

Stays (villas, holiday homes) are sold by **enquiry only**, the same way as tour packages (see PACKAGES_ADDENDUM.md). There is no online booking, checkout or payment step.

Stay pages get the same enquiry options as package pages:

- A sticky enquiry card on desktop.
- A fixed "Enquire Now" bar on mobile.
- A **Call** button using a phone link (tel:).
- A **WhatsApp** button that opens a prefilled message naming the property, for example: "Hi Firasta Safar, I'm interested in <property name>. Please share details."
- An **enquiry form** with:
  - Name
  - Phone
  - Email (optional)
  - Check-in date
  - Check-out date
  - Adults
  - Children
  - Message

Validate every field in the browser and again on the server.

Phone and WhatsApp numbers come only from the central contact config (`src/config/site.ts`). Never hardcode them in components.

After a successful enquiry, show a simple "enquiry received" confirmation message on the same page. Do not build /checkout or /booking/confirmation.

Save enquiries to mock data now, structured so Supabase can replace it later.

Rules:

- Do not claim availability. Dates in an enquiry are the guest's preferred dates, not a reservation.
- Show the nightly price as "Starting from ₹X per night". Do not show taxes, totals or a price calculator.
- Do not show "Book Now" buttons anywhere. Use "Enquire Now".
- Payment-gateway integration is out of scope for now.

---

# 7. CUSTOMER ACCOUNT

Create customer authentication-ready pages.

Include:

- Sign up
- Login
- Forgot password
- My Profile
- My Enquiries
- Wishlist
- Saved Properties
- Account Settings

Use Supabase Auth-ready architecture.

---

# 8. PROPERTY OWNER PORTAL

Create a separate property owner onboarding experience.

Page: /list-your-property

Include:

- Attractive owner landing page.
- Benefits of partnering.
- How it works.
- Property submission form.
- Property name.
- Location.
- Property category.
- Number of bedrooms.
- Guest capacity.
- Amenities.
- Property description.
- Upload property photos.
- Pricing information.
- Owner contact information.

Create an owner dashboard interface with:

- My Properties
- Enquiries
- Property Performance
- Pricing Management
- Profile Settings

Use sample data initially.

---

# 9. ADMIN DASHBOARD

Create an admin interface at /admin.

Include:

- Dashboard overview.
- Total properties.
- Total enquiries.
- Total customers.
- Revenue overview using mock data.
- Property management.
- Enquiry management (/admin/enquiries).
- Customer management.
- Destination management.
- Category management.
- Review management.
- Website content management.

Use a clean, professional dashboard UI in the Firasta Safar brand colours.

---

# 10. IMPORTANT ROUTES

Create the following routes:

- /
- /stays
- /stays/[slug]
- /destinations
- /destinations/[slug]
- /collections
- /collections/[slug]
- /experiences
- /list-your-property
- /owner/dashboard
- /login
- /signup
- /account
- /account/enquiries
- /account/wishlist
- /admin
- /admin/properties
- /admin/enquiries
- /admin/customers

---

# 11. SAMPLE DATA

Create realistic sample property data for Indian destinations.

Include at least 12 sample properties across:

- Lonavala
- Pawna Lake
- Alibaug
- Goa
- Mahabaleshwar
- Panchgani
- Udaipur
- Coorg

Use different property types:

- Luxury villas
- Private pool villas
- Lakeside cottages
- Farmhouses
- Boutique resorts
- Mountain retreats

Each property should have realistic:

- Name
- Slug
- Location
- Description
- Images
- Price
- Guest capacity
- Bedrooms
- Bathrooms
- Amenities
- Ratings
- Reviews

Organize all sample data separately (in a /data folder) so it can later be replaced with Supabase data.

---

# 12. FUNCTIONAL REQUIREMENTS

This must be a functional website, not just a static design.

Implement:

- Working navigation.
- Functional search.
- Functional property filters.
- Working property detail links.
- Interactive image galleries.
- Wishlist interactions.
- Date selection.
- Guest selection.
- Enquiry form validation.
- Responsive mobile menu.
- Interactive tabs and dropdowns.
- Loading and empty states.

Where backend services are not configured, use local mock data and clearly separate it from production integrations.

---

# 13. SEO & PERFORMANCE

Implement:

- SEO-friendly page titles.
- Meta descriptions.
- Open Graph metadata.
- Structured data where appropriate.
- Optimized images.
- Lazy loading.
- Semantic HTML.
- Accessible forms and navigation.
- Responsive layouts.
- Fast page loading.

---

# 14. DEVELOPMENT APPROACH

Follow this development sequence:

PHASE 1:
- Inspect existing project.
- Set up the design system (Tailwind theme tokens for the brand colours, fonts).
- Add the official logo from public/brand/.
- Create reusable components.
- Build navigation and footer.
- Complete homepage.

PHASE 2:
- Build property listing page.
- Implement search and filters.
- Add sample property data.
- Build property cards.

PHASE 3:
- Build property details pages.
- Implement image galleries.
- Add enquiry cards and the enquiry form.

PHASE 4:
- Implement wishlist.
- Polish the enquiry experience across stays and packages.

PHASE 5:
- Build customer account pages.
- Build property owner portal.
- Build admin dashboard.

PHASE 6:
- Optimize SEO and performance.
- Test all routes.
- Test responsive layouts.
- Fix UI and functional issues.
- Verify the entire application builds successfully.

---

# 15. FINAL INSTRUCTIONS

Important instructions:

1. Do not build only a homepage or landing page.
2. Build a complete multi-page travel marketplace (stays and tour packages sold by enquiry).
3. Focus on premium visual design and excellent user experience.
4. Use realistic Indian travel destinations and property content.
5. Do not use generic placeholder text.
6. Make all visible buttons and interactions functional.
7. Maintain reusable components and clean architecture.
8. Do not introduce unnecessary dependencies.
9. Do not leave broken links or unfinished sections.
10. Do not overwrite working configurations unnecessarily.
11. Keep Supabase integration ready for future implementation. Payment gateways are out of scope for now.
12. Test the application before declaring the work complete.

Start by inspecting the existing project, then implement only the phase I ask for.

After completing each phase, run `npm run build`, explain what has been implemented, list any remaining work, and then STOP and wait for my approval before starting the next phase.

The final result should look like a premium, established Indian holiday home booking brand: Firasta Safar, with the tagline "Travel Beyond Borders."
