import { stayPolicies } from "@/data/stay-policies";
import type { Property, PropertyDetails } from "@/data/types";

type Faq = { question: string; answer: string };

const MEAL_AMENITIES = ["Chef on request", "Seafood chef", "Home-cooked meals", "Restaurant", "Breakfast included"];

/** FAQ answers built from the stay's own data, plus any property-specific questions */
export function stayFaq(property: Property, details: PropertyDetails | null): Faq[] {
  const has = (a: string) => property.amenities.includes(a);
  const checkIn = details?.checkInTime ?? stayPolicies.checkInTime;
  const checkOut = details?.checkOutTime ?? stayPolicies.checkOutTime;
  const meals = property.amenities.filter((a) => MEAL_AMENITIES.includes(a));

  const faq: Faq[] = [
    {
      question: "Does sending an enquiry reserve the stay?",
      answer:
        "No. An enquiry isn't a reservation. We'll check your dates with the host and get back to you with availability and a quote.",
    },
    {
      question: "Is the price per night fixed?",
      answer:
        "The price shown is a starting price per night. We'll confirm your full quote, including any taxes and charges, when you enquire.",
    },
    { question: "What are the check-in and check-out times?", answer: `Check-in is from ${checkIn} and check-out is by ${checkOut}.` },
    {
      question: "Are pets allowed?",
      answer: has("Pet-friendly")
        ? "Yes, this stay is pet-friendly. Please mention your pet when you enquire."
        : "This stay isn't listed as pet-friendly. Ask us before bringing a pet.",
    },
  ];

  if (meals.length)
    faq.push({
      question: "Are meals available?",
      answer: `This stay offers: ${meals.join(", ").toLowerCase()}. Ask us about menus and any charges.`,
    });
  if (has("Free parking")) faq.push({ question: "Is there parking?", answer: "Yes, free parking is available on site." });

  return [...faq, ...(details?.faqs ?? [])];
}
