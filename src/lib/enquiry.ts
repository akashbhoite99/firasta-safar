/**
 * Enquiry form fields and validation, shared by the form (browser) and the server action,
 * so both check the same rules.
 */

export const ENQUIRY_LIMITS = { maxAdults: 50, maxChildren: 30, maxMessage: 1000 } as const;

export type EnquiryValues = {
  name: string;
  phone: string;
  email: string;
  travelMonth: string;
  checkin: string;
  checkout: string;
  adults: string;
  children: string;
  message: string;
  /** Contact form only: "package:<slug>", "destination:<slug>" or "" (not sure yet) */
  interest: string;
  /** "yes" when the consent box is ticked */
  consent: string;
};

export type EnquiryField = keyof EnquiryValues;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const EMPTY_ENQUIRY: EnquiryValues = {
  name: "",
  phone: "",
  email: "",
  travelMonth: "",
  checkin: "",
  checkout: "",
  adults: "2",
  children: "0",
  message: "",
  interest: "",
  consent: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * "month": packages and general enquiries ask for a travel month.
 * "dates": stay enquiries ask for preferred check-in and check-out dates (optional, but both or neither).
 */
export type EnquiryMode = "month" | "dates";

function isDate(value: string) {
  return ISO_DATE.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
}

/** Remove spaces, dashes, dots and brackets people type in phone numbers */
export function cleanPhone(phone: string) {
  return phone.replace(/[\s\-().]/g, "");
}

/** `today` (YYYY-MM-DD) rejects past check-in dates when given */
export function validateEnquiry(values: EnquiryValues, mode: EnquiryMode = "month", today?: string): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = values.name.trim();
  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 80) errors.name = "Please keep your name under 80 characters.";

  const phone = cleanPhone(values.phone);
  if (!phone) errors.phone = "Please enter a phone number so we can reach you.";
  else if (!/^\+?\d{10,15}$/.test(phone)) errors.phone = "Please enter a valid phone number, e.g. 98765 43210.";

  const email = values.email.trim();
  if (email && (!EMAIL.test(email) || email.length > 120)) errors.email = "Please enter a valid email, or leave it empty.";

  if (mode === "month") {
    if (values.travelMonth !== "flexible" && !MONTH.test(values.travelMonth))
      errors.travelMonth = "Please choose a month, or “Flexible”.";
  } else {
    const { checkin, checkout } = values;
    if (checkin && !isDate(checkin)) errors.checkin = "Please choose a valid check-in date.";
    else if (checkin && today && checkin < today) errors.checkin = "Check-in can't be in the past.";
    if (checkout && !isDate(checkout)) errors.checkout = "Please choose a valid check-out date.";
    if (!errors.checkin && !errors.checkout) {
      if (checkin && !checkout) errors.checkout = "Please add a check-out date, or clear check-in.";
      else if (checkout && !checkin) errors.checkin = "Please add a check-in date, or clear check-out.";
      else if (checkin && checkout && checkout <= checkin) errors.checkout = "Check-out must be after check-in.";
    }
  }

  const adults = Number(values.adults);
  if (!Number.isInteger(adults) || adults < 1 || adults > ENQUIRY_LIMITS.maxAdults)
    errors.adults = `Adults must be between 1 and ${ENQUIRY_LIMITS.maxAdults}.`;

  const children = Number(values.children);
  if (!Number.isInteger(children) || children < 0 || children > ENQUIRY_LIMITS.maxChildren)
    errors.children = `Children must be between 0 and ${ENQUIRY_LIMITS.maxChildren}.`;

  if (values.message.length > ENQUIRY_LIMITS.maxMessage)
    errors.message = `Please keep your message under ${ENQUIRY_LIMITS.maxMessage} characters.`;

  if (values.consent !== "yes") errors.consent = "Please tick the box to agree before sending your enquiry.";

  return errors;
}

/** "2026-04" → "April 2026" */
export function monthLabel(value: string) {
  if (value === "flexible") return "Flexible";
  const [y, m] = value.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
}

/** WhatsApp message for the first contact from a package page (wording from the owner) */
export function packageWhatsAppMessage(subject: string) {
  return `Hi Firasta Safar, I'm interested in ${subject}. Please share details.`;
}

/** WhatsApp message for general contact (footer, header, contact page) */
export const GENERAL_WHATSAPP_MESSAGE = "Hi Firasta Safar, I'd like to plan a trip. Please share details.";

/** "24 Dec 2026" (timezone-safe) */
export function longDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** WhatsApp message carrying a submitted enquiry, so it reaches the team straight away */
export function enquiryWhatsAppMessage(subject: string, v: EnquiryValues, mode: EnquiryMode = "month") {
  const when =
    mode === "month"
      ? `Travel month: ${monthLabel(v.travelMonth)}`
      : v.checkin && v.checkout
        ? `Preferred dates: ${longDate(v.checkin)} to ${longDate(v.checkout)}`
        : "Preferred dates: flexible";
  const lines = [
    packageWhatsAppMessage(subject),
    "",
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    v.email.trim() ? `Email: ${v.email.trim()}` : null,
    when,
    `Travellers: ${v.adults} adult(s), ${v.children} child(ren)`,
    v.message.trim() ? `Message: ${v.message.trim()}` : null,
  ];
  return lines.filter((l) => l !== null).join("\n");
}
