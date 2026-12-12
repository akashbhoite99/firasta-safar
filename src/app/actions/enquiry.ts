"use server";

import { getDestination, getPackage, getProperty } from "@/lib/data";
import { cleanPhone, validateEnquiry, type EnquiryErrors, type EnquiryValues } from "@/lib/enquiry";
import { saveEnquiry } from "@/lib/services/enquiries";

export type EnquiryState = {
  status: "idle" | "error" | "success";
  errors: EnquiryErrors;
  /** What was submitted, so the form keeps the values after an error */
  values: EnquiryValues | null;
  /** Bumped on every submit so the form can re-mount with the returned values */
  attempt: number;
};

function text(formData: FormData, key: string, max = 2000) {
  const value = formData.get(key);
  return typeof value === "string" ? value.slice(0, max) : "";
}

/**
 * Validates and stores an enquiry. The subject is worked out on the server from the package or
 * destination slug, never trusted from the browser.
 */
export async function submitEnquiry(prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const attempt = prev.attempt + 1;
  const values: EnquiryValues = {
    name: text(formData, "name", 200),
    phone: text(formData, "phone", 40),
    email: text(formData, "email", 200),
    travelMonth: text(formData, "travelMonth", 20),
    checkin: text(formData, "checkin", 10),
    checkout: text(formData, "checkout", 10),
    adults: text(formData, "adults", 5),
    children: text(formData, "children", 5),
    message: text(formData, "message", 2000),
  };

  // Hidden field that people never see; bots that fill it in get a quiet "success".
  if (text(formData, "company")) return { status: "success", errors: {}, values, attempt };

  const propertySlug = text(formData, "propertySlug", 80) || null;
  const property = propertySlug ? await getProperty(propertySlug) : null;
  const mode = property ? "dates" : "month";

  // Yesterday in UTC, so a guest just past midnight in India isn't told their date is in the past.
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const errors = validateEnquiry(values, mode, yesterday);
  if (Object.keys(errors).length) return { status: "error", errors, values, attempt };

  const packageSlug = text(formData, "packageSlug", 80) || null;
  const destinationSlug = text(formData, "destinationSlug", 80) || null;
  const pkg = !property && packageSlug ? await getPackage(packageSlug) : null;
  const destination = !property && !pkg && destinationSlug ? await getDestination(destinationSlug) : null;

  await saveEnquiry({
    packageSlug: pkg?.slug ?? null,
    propertySlug: property?.slug ?? null,
    subject: property?.name ?? pkg?.title ?? (destination ? `a trip to ${destination.name}` : "a holiday"),
    name: values.name.trim(),
    phone: cleanPhone(values.phone),
    email: values.email.trim() || null,
    travelMonth: mode === "month" ? values.travelMonth : null,
    checkin: mode === "dates" ? values.checkin || null : null,
    checkout: mode === "dates" ? values.checkout || null : null,
    adults: Number(values.adults),
    children: Number(values.children),
    message: values.message.trim(),
  });

  return { status: "success", errors: {}, values, attempt };
}
