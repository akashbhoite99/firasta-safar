# ADDENDUM: Tour Packages & Destinations (Firasta Safar)

This addendum extends PROJECT_BRIEF.md. Where they conflict, this addendum wins.
Read it together with PROJECT_BRIEF.md and CLAUDE.md before every task.

---

# 1. BUSINESS UPDATE

Firasta Safar is not only a stays marketplace. It also sells **guided tour packages** (hotel + sightseeing + private cab, and similar inclusions).

The website therefore has TWO product types:

1. **Stays** (villas, holiday homes): priced per night, date-based search. Already built in Phases 1 and 2.
2. **Tour Packages**: priced **per person + GST**, fixed itineraries of N nights / N+1 days, sold through **enquiry** (phone, WhatsApp and an enquiry form), NOT through nightly date availability.

Tagline "Travel Beyond Borders." now also reflects international packages.

---

# 2. DESTINATIONS

Firasta Safar has locations and packages in:

- **India:** Goa, Kashmir, Manali, Andaman
- **International:** Vietnam, Bali, Thailand, Dubai

Keep the existing stay destinations (Lonavala, Pawna Lake, Alibaug, Mahabaleshwar, Panchgani, Udaipur, Coorg) for the stays marketplace.

Requirements:

- Destination pages must show both stays AND packages available for that destination.
- Add an "India" and "International" grouping on the destinations page and homepage destination section.
- Do not invent visa, passport or entry rules for international destinations. Show a neutral note: "Visa and travel documents are the traveller's responsibility. Contact us for guidance."

---

# 3. NEW ROUTES

- /packages (listing with filters: destination, duration, price range, theme, India/International; sort by price and duration)
- /packages/[slug] (package detail page)
- /packages/enquiry or an enquiry modal/form on the detail page
- Update navigation: add "Packages" next to "Explore Stays".
- Update homepage: add a "Featured Tour Packages" section; update the hero search to let people choose Stays or Packages.
- Update the admin dashboard routes: /admin/packages and /admin/enquiries (mock data).
- Update owner/admin content structure so packages can be edited later from the admin area.

---

# 4. PACKAGE DETAIL PAGE REQUIREMENTS

Show:

- Title, destination(s), duration (for example 5N/6D), theme badge (Family, Honeymoon, Group, Adventure)
- "Starting from ₹X per person + GST" (always show "per person" and "+ GST")
- Highlights list
- Inclusions and Exclusions (two clear lists)
- Day-by-day itinerary (accordion) where available
- Hotel / stay names where provided
- Gallery
- Important notes (permits, seasonality, limited slots)
- FAQ
- Related packages and related stays
- Sticky enquiry card on desktop; sticky "Enquire Now" bar on mobile

Enquiry actions (all must work):

- **Call** button using a phone link (tel:)
- **WhatsApp** button that opens a prefilled message: "Hi Firasta Safar, I'm interested in <package title>. Please share details."
- **Enquiry form:** name, phone, email (optional), preferred travel month, number of travellers (adults and children), message. Validate inputs. Save to mock data now, structured for Supabase later.

Do NOT show a nightly-rate calculator, check-in/check-out availability or a payment step for packages. Do NOT claim real availability. If showing "Limited slots" badges, store them as an editable field in the data (a boolean), not hardcoded text, because the claim must be true when shown.

---

# 5. BUSINESS CONTACT CONFIG

Create ONE central config file (for example `data/site-config.ts`) holding:

- Business phone: 9546035333 (store as +91 9546035333 and as a tel link)
- WhatsApp number: same, unless I say otherwise
- Business name and tagline

Use it everywhere (header, footer, package pages, enquiry buttons, contact page). Never hardcode the number in components.

---

# 6. PACKAGE DATA (starting content, in /data)

Store as typed data with these fields: slug, title, destinations, durationNights, durationDays, theme, priceFrom, priceUnit ("per person"), gstExtra (true), highlights, inclusions, exclusions, itinerary, hotels, notes, season, limitedSlots, images.

Use ONLY the facts below. Do not invent inclusions, hotel names, meal plans or prices. Leave a field empty when information is missing, and list what is missing at the end of your summary.

## Package 1: Goa Family Special
- Slug: goa-family-special
- Duration: 5 Nights / 6 Days
- Theme: Family
- Price: from ₹28,699 per person + GST
- Inclusions: comfortable family hotel stay; North Goa sightseeing; South Goa tour; Dudhsagar Waterfall trip; private cab for full tour; breakfast included
- Experience: beach fun, relaxation, sightseeing
- Areas: Baga, Calangute, Candolim, Old Goa
- Note: limited slots

## Package 2: Kashmir Tulip Special
- Slug: kashmir-tulip-special
- Duration: 4 Nights / 5 Days
- Route: Srinagar, Gulmarg, Pahalgam
- Price: from ₹23,499 per person + GST
- Inclusions: houseboat stay; shikara ride on Dal Lake; Gulmarg snow experience; private cab for full tour
- Season: April peak season (tulip season)
- Note: limited seats

## Package 3: Andaman Honeymoon Special
- Slug: andaman-honeymoon-special
- Duration: 5 Nights / 6 Days
- Theme: Honeymoon
- Route: Port Blair, Havelock Island
- Price: from ₹42,699 per person + GST
- Inclusions: 2 nights Port Blair stay; 3 nights Havelock Island stay; Radhanagar Beach sunset visit; Cellular Jail Light and Sound Show; inter-island ferry tickets
- Not stated: meals, airport transfers, flights (mark as "ask us", do not guess)

## Package 4: North Kashmir Premium Group Package
- Slug: north-kashmir-premium-group
- Duration: 6 Nights / 7 Days
- Theme: Family and Group, offbeat
- Destinations: Kupwara, Lolab Valley, Keran, Gurez Valley, Bangus Valley
- Price: ₹34,699 + GST (CONFIRM whether this is per person; show "+ GST" and "price basis to be confirmed" until I confirm)
- Inclusions: premium hotel or homestay (triple sharing); breakfast and dinner; private cab or tempo traveller; pickup and drop
- Exclusions: flights; permit charges (if applicable); personal expenses
- Why unique: offbeat North Kashmir, stays near the LOC and riverside, rare Bangus + Gurez combination, mix of adventure and peace
- Itinerary:
  - Day 1: Arrival at Srinagar, scenic drive to Kupwara, evening leisure in nature. Stay: Raj Palace Hotel
  - Day 2: Lolab Valley ("Land of Love") and Bangus Valley ("Mini Switzerland"), nature walk and photography. Stay: Kupwara
  - Day 3: Keran Valley escape, drive to Keran (LOC and Neelum River views), riverside relaxation and village experience. Stay: Village Walk Guest House
  - Day 4: Journey to Gurez Valley via Razdan Pass (snow peak views). Stay: Gurez Guest House
  - Day 5: Gurez hidden gems: Habba Khatoon Peak, Dawar village, local culture walk, riverside, sunset photography. Stay: Gurez
  - Day 6: Scenic return to Srinagar, evening shopping and relaxation. Stay: Srinagar
  - Day 7: Departure, airport drop
- Note: limited slots

## Packages for Vietnam, Bali, Thailand, Dubai and Manali
No package details have been provided yet. Create the destination pages and show "Packages coming soon, enquire for custom itineraries" with the enquiry form. Do NOT invent packages, prices or inclusions for these.

---

# 7. IMPORTANT RULES

- Copy and wording must stay honest: no fake urgency, no invented reviews presented as real, no invented prices. Sample testimonials must stay clearly marked as sample data in the code.
- Keep every package field editable from /data so the admin area can later manage them.
- Keep all mock data separate from UI code (existing rule).
- Do not add new dependencies without asking.
- After completing the work: run lint, type check and `npm run build`, test the pages in the browser at phone and desktop widths, summarize what changed, list missing information, then STOP and wait for my approval.

---

# 8. OPEN QUESTIONS (for the owner to answer, not for the AI to guess)

1. Is the North Kashmir price ₹34,699 per person or per group?
2. What are the inclusions (meals, transfers) for the Andaman package?
3. Does the Goa package include flights, and is any hotel name or category fixed?
4. Which packages exist for Vietnam, Bali, Thailand, Dubai and Manali (titles, nights, price, inclusions)?
5. Should the WhatsApp number be the same as the call number?
6. Are there cancellation and payment policies to show?
7. Do you want to take online payments for packages later, or only enquiries?
