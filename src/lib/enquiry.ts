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
  adults: string;
  children: string;
  message: string;
};

export type EnquiryField = keyof EnquiryValues;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const EMPTY_ENQUIRY: EnquiryValues = {
  name: "",
  phone: "",
  email: "",
  travelMonth: "",
  adults: "2",
  children: "0",
  message: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

/** Remove spaces, dashes, dots and brackets people type in phone numbers */
export function cleanPhone(phone: string) {
  return phone.replace(/[\s\-().]/g, "");
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = values.name.trim();
  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 80) errors.name = "Please keep your name under 80 characters.";

  const phone = cleanPhone(values.phone);
  if (!phone) errors.phone = "Please enter a phone number so we can reach you.";
  else if (!/^\+?\d{10,15}$/.test(phone)) errors.phone = "Please enter a valid phone number, e.g. 98765 43210.";

  const email = values.email.trim();
  if (email && (!EMAIL.test(email) || email.length > 120)) errors.email = "Please enter a valid email, or leave it empty.";

  if (values.travelMonth !== "flexible" && !MONTH.test(values.travelMonth))
    errors.travelMonth = "Please choose a month, or “Flexible”.";

  const adults = Number(values.adults);
  if (!Number.isInteger(adults) || adults < 1 || adults > ENQUIRY_LIMITS.maxAdults)
    errors.adults = `Adults must be between 1 and ${ENQUIRY_LIMITS.maxAdults}.`;

  const children = Number(values.children);
  if (!Number.isInteger(children) || children < 0 || children > ENQUIRY_LIMITS.maxChildren)
    errors.children = `Children must be between 0 and ${ENQUIRY_LIMITS.maxChildren}.`;

  if (values.message.length > ENQUIRY_LIMITS.maxMessage)
    errors.message = `Please keep your message under ${ENQUIRY_LIMITS.maxMessage} characters.`;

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

/** WhatsApp message carrying a submitted enquiry, so it reaches the team straight away */
export function enquiryWhatsAppMessage(subject: string, v: EnquiryValues) {
  const lines = [
    packageWhatsAppMessage(subject),
    "",
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    v.email.trim() ? `Email: ${v.email.trim()}` : null,
    `Travel month: ${monthLabel(v.travelMonth)}`,
    `Travellers: ${v.adults} adult(s), ${v.children} child(ren)`,
    v.message.trim() ? `Message: ${v.message.trim()}` : null,
  ];
  return lines.filter((l) => l !== null).join("\n");
}
