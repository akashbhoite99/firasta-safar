"use server";

import { headers } from "next/headers";
import { after } from "next/server";
import { getDestination, getPackage, getProperty } from "@/lib/data";
import { cleanPhone, validateEnquiry, type EnquiryErrors, type EnquiryValues } from "@/lib/enquiry";
import { getLeadEnv } from "@/lib/server/env";
import { sendLeadEmail } from "@/lib/server/lead-email";
import { insertLead, markLeadEmail, type LeadInsert } from "@/lib/server/leads";
import { hashIp, isRateLimited } from "@/lib/server/rate-limit";

export type EnquiryState = {
  status: "idle" | "error" | "success";
  errors: EnquiryErrors;
  /** A problem with the whole form (couldn't save, too many enquiries), shown above the button */
  formError?: string;
  /** What was submitted, so the form keeps the values after an error */
  values: EnquiryValues | null;
  /** What the enquiry was about, as worked out on the server */
  subject?: string;
  /** Bumped on every submit so the form can re-mount with the returned values */
  attempt: number;
};

const SAVE_FAILED =
  "Sorry, we couldn't send your enquiry just now. Please try again in a moment, or call or WhatsApp us.";
const TOO_MANY =
  "You've sent a few enquiries in a short time. Please wait a few minutes before trying again, or call or WhatsApp us.";

function text(formData: FormData, key: string, max = 2000) {
  const value = formData.get(key);
  return typeof value === "string" ? value.slice(0, max) : "";
}

/** The page the form was sent from, taken from the browser's Referer header and kept only if it's this site */
function pageUrlFrom(h: Headers) {
  const referer = h.get("referer");
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!referer || !host) return "unknown";
  try {
    const url = new URL(referer);
    return url.host === host ? `${url.origin}${url.pathname}${url.search}`.slice(0, 500) : "unknown";
  } catch {
    return "unknown";
  }
}

/**
 * An error's message plus its cause: a network failure only says "fetch failed" and keeps the useful
 * part (DNS lookup failed, timeout, connection refused) in error.cause.
 */
function describeError(error: unknown): string {
  if (!(error instanceof Error)) return String(error);
  const cause = error.cause instanceof Error ? `${error.cause.name}: ${error.cause.message}` : error.cause ? String(error.cause) : "";
  return cause ? `${error.name}: ${error.message} (${cause})` : `${error.name}: ${error.message}`;
}

/** First address in X-Forwarded-For (set by the host), else X-Real-IP */
function clientIp(h: Headers) {
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || null;
}

/** Works out what the enquiry is about on the server; the browser's labels are never trusted */
async function resolveInterest(formData: FormData, values: EnquiryValues) {
  const propertySlug = text(formData, "propertySlug", 100);
  const property = propertySlug ? await getProperty(propertySlug) : null;
  if (property) return { property, type: "stay" as const, slug: property.slug, label: property.name };

  const fixedPackage = text(formData, "packageSlug", 100);
  const fixedDestination = text(formData, "destinationSlug", 100);
  const [kind, slug] = values.interest.split(":");
  const packageSlug = fixedPackage || (!fixedDestination && kind === "package" ? slug : "");
  const destinationSlug = fixedDestination || (!fixedPackage && kind === "destination" ? slug : "");

  const pkg = packageSlug ? await getPackage(packageSlug) : null;
  if (pkg) return { property: null, type: "package" as const, slug: pkg.slug, label: pkg.title };
  const destination = destinationSlug ? await getDestination(destinationSlug) : null;
  if (destination)
    return { property: null, type: "destination" as const, slug: destination.slug, label: `A trip to ${destination.name}` };
  return { property: null, type: "general" as const, slug: null, label: "General enquiry" };
}

/**
 * Validates an enquiry, saves it to the Supabase "leads" table, then emails the team.
 * The lead is saved before the email is sent, so a failed email never loses a lead.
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
    interest: text(formData, "interest", 120),
    consent: text(formData, "consent", 10),
  };

  // Hidden field that people never see; bots that fill it in get a quiet "success" and nothing is saved.
  if (text(formData, "company")) return { status: "success", errors: {}, values, attempt };

  const interest = await resolveInterest(formData, values);
  const mode = interest.property ? "dates" : "month";

  // Yesterday in UTC, so a guest just past midnight in India isn't told their date is in the past.
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const errors = validateEnquiry(values, mode, yesterday);
  if (Object.keys(errors).length) return { status: "error", errors, values, attempt };

  const env = getLeadEnv();
  if (!env) return { status: "error", errors: {}, formError: SAVE_FAILED, values, attempt };

  const h = await headers();
  const lead: LeadInsert = {
    name: values.name.trim(),
    phone: cleanPhone(values.phone),
    email: values.email.trim() || null,
    interest_type: interest.type,
    interest_slug: interest.slug,
    interest_label: interest.label,
    travel_month: mode === "month" ? values.travelMonth : null,
    checkin: mode === "dates" ? values.checkin || null : null,
    checkout: mode === "dates" ? values.checkout || null : null,
    adults: Number(values.adults),
    children: Number(values.children),
    message: values.message.trim(),
    page_url: pageUrlFrom(h),
    ip_hash: hashIp(clientIp(h), env.rateLimitSalt),
    // Validation above guarantees the box was ticked; this records when.
    consent_at: new Date().toISOString(),
  };

  if (await isRateLimited(env, lead.ip_hash, lead.phone))
    return { status: "error", errors: {}, formError: TOO_MANY, values, attempt };

  // 1. Save the lead. If this fails, the visitor is told, so nothing is lost silently.
  let leadId: string;
  try {
    leadId = await insertLead(env, lead);
  } catch (error) {
    console.error("[leads] Could not save lead:", describeError(error));
    return { status: "error", errors: {}, formError: SAVE_FAILED, values, attempt };
  }

  // 2. Email the team once the response has been sent. A failure is recorded on the lead, not shown to the visitor.
  after(async () => {
    try {
      await sendLeadEmail(env, lead, leadId);
      await markLeadEmail(env, leadId, { sent: true });
    } catch (error) {
      const message = describeError(error);
      console.error(`[leads] Notification email failed for lead ${leadId}:`, message);
      await markLeadEmail(env, leadId, { error: message }).catch(() => {});
    }
  });

  return { status: "success", errors: {}, values, subject: interest.label, attempt };
}
