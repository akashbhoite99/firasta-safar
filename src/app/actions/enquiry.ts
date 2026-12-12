"use server";

import { getDestination, getPackage } from "@/lib/data";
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
    adults: text(formData, "adults", 5),
    children: text(formData, "children", 5),
    message: text(formData, "message", 2000),
  };

  // Hidden field that people never see; bots that fill it in get a quiet "success".
  if (text(formData, "company")) return { status: "success", errors: {}, values, attempt };

  const errors = validateEnquiry(values);
  if (Object.keys(errors).length) return { status: "error", errors, values, attempt };

  const packageSlug = text(formData, "packageSlug", 80) || null;
  const destinationSlug = text(formData, "destinationSlug", 80) || null;
  const pkg = packageSlug ? await getPackage(packageSlug) : null;
  const destination = !pkg && destinationSlug ? await getDestination(destinationSlug) : null;

  await saveEnquiry({
    packageSlug: pkg?.slug ?? null,
    subject: pkg?.title ?? (destination ? `a trip to ${destination.name}` : "a holiday"),
    name: values.name.trim(),
    phone: cleanPhone(values.phone),
    email: values.email.trim() || null,
    travelMonth: values.travelMonth,
    adults: Number(values.adults),
    children: Number(values.children),
    message: values.message.trim(),
  });

  return { status: "success", errors: {}, values, attempt };
}
