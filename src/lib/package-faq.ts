import { VISA_NOTE } from "@/data/notices";
import type { Region, TourPackage } from "@/data/types";

type Faq = { question: string; answer: string };

/**
 * FAQ answers built only from facts in the package data. Anything the owner hasn't confirmed
 * is answered "Ask us" rather than guessed.
 */
export function packageFaq(pkg: TourPackage & { region: Region }): Faq[] {
  const faq: Faq[] = [];

  faq.push({
    question: "Is the price per person?",
    answer: pkg.priceUnit
      ? "Yes. The price shown is a starting price per person. We'll confirm your exact quote when you enquire."
      : "We're confirming whether this price is per person or per group. Ask us and we'll confirm it before you book.",
  });

  if (pkg.gstExtra)
    faq.push({
      question: "Is GST included?",
      answer: "No. Prices are shown before GST, which is added to your final quote.",
    });

  const flightsExcluded = pkg.exclusions.some((e) => e.toLowerCase().startsWith("flights"));
  const flightsUnknown = pkg.askUs.some((a) => a.toLowerCase() === "flights");
  if (flightsExcluded || flightsUnknown)
    faq.push({
      question: "Are flights included?",
      answer: flightsExcluded
        ? "No, flights are not included in this package."
        : "This hasn't been confirmed for this package yet. Ask us and we'll tell you before you book.",
    });

  faq.push({
    question: "Which hotels will we stay in?",
    answer: pkg.hotels.length
      ? `This package includes stays at ${pkg.hotels.join(", ")}. Ask us for details.`
      : "Hotel names aren't listed for this package yet. Ask us for the current options.",
  });

  if (pkg.region === "international") faq.push({ question: "Do I need a visa?", answer: VISA_NOTE });

  faq.push({
    question: "How do I book?",
    answer:
      "Send an enquiry, call or WhatsApp us. We'll confirm your dates, the final price and what's included with you.",
  });

  return faq;
}
