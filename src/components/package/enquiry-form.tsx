"use client";

import Link from "next/link";
import { useActionState, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { siteConfig, whatsappHref } from "@/config/site";
import type { InterestOption } from "@/lib/data";
import { addDays, useToday } from "@/lib/dates";
import {
  EMPTY_ENQUIRY,
  ENQUIRY_LIMITS,
  enquiryWhatsAppMessage,
  monthLabel,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryMode,
  type EnquiryValues,
} from "@/lib/enquiry";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const initialState: EnquiryState = { status: "idle", errors: {}, values: null, attempt: 0 };

/** The next 12 months as "YYYY-MM", worked out in the browser */
function useUpcomingMonths() {
  const today = useToday();
  return useMemo(() => {
    if (!today) return [];
    const [y, m] = today.split("-").map(Number);
    return Array.from({ length: 12 }, (_, i) => {
      const date = new Date(Date.UTC(y, m - 1 + i, 1));
      return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
    });
  }, [today]);
}

/**
 * Enquiry form for a package, destination, stay or general contact.
 * Stays ("dates" mode) ask for preferred check-in and check-out dates; others ask for a travel month.
 * The contact page passes `interestOptions` so visitors can pick a package or destination.
 * Fields are checked in the browser, then the server action checks them again, saves the lead and
 * emails the team. On success it also offers to send the same details on WhatsApp.
 */
export function EnquiryForm({
  subject,
  packageSlug,
  destinationSlug,
  propertySlug,
  maxGuests,
  initial,
  idPrefix = "enquiry",
  onDone,
  interestOptions,
}: {
  /** What the enquiry is about, e.g. the package title; used in the WhatsApp message */
  subject: string;
  packageSlug?: string;
  destinationSlug?: string;
  /** Turns on "dates" mode for a stay enquiry */
  propertySlug?: string;
  /** Shows a note (not an error) when more guests are entered than the stay sleeps */
  maxGuests?: number;
  /** Starting values, e.g. dates and guests carried over from search */
  initial?: Partial<EnquiryValues>;
  idPrefix?: string;
  /** Shows a "Close" button on the thank-you screen (used in the dialog) */
  onDone?: () => void;
  /** Contact page: lets the visitor choose a package or destination */
  interestOptions?: { packages: InterestOption[]; destinations: InterestOption[] };
}) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);
  const mode: EnquiryMode = propertySlug ? "dates" : "month";
  const [values, setValues] = useState<EnquiryValues>({ ...EMPTY_ENQUIRY, ...initial });
  const [clientErrors, setClientErrors] = useState<EnquiryErrors | null>(null);
  const months = useUpcomingMonths();
  const today = useToday();
  const guests = (Number(values.adults) || 0) + (Number(values.children) || 0);
  const overCapacity = maxGuests !== undefined && guests > maxGuests;

  const errors = clientErrors ?? state.errors;
  const set = (field: EnquiryField) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (clientErrors?.[field]) setClientErrors({ ...clientErrors, [field]: undefined });
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const found = validateEnquiry(values, mode, today);
    const hasErrors = Object.values(found).some(Boolean);
    setClientErrors(hasErrors ? found : null);
    if (hasErrors) {
      e.preventDefault();
      const firstField = (Object.keys(found) as EnquiryField[])[0];
      document.getElementById(`${idPrefix}-${firstField}`)?.focus();
    }
  }

  if (state.status === "success" && state.values) {
    const about = state.subject && state.subject !== "General enquiry" ? state.subject : subject;
    return (
      <div className="text-center" role="status">
        <CheckCircle2 className="mx-auto size-12 text-nature" aria-hidden />
        <h3 className="mt-3 text-xl font-bold text-ocean-deep">Thanks, {state.values.name.trim().split(" ")[0]}!</h3>
        <p className="mt-2 text-charcoal/75">
          We&apos;ve received your enquiry and our team will contact you soon. Want a quicker reply? Send the same
          details on WhatsApp.
        </p>
        <a
          href={whatsappHref(enquiryWhatsAppMessage(about, state.values, mode))}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("secondary", "md", "mt-5 w-full")}
        >
          <MessageCircle className="size-5" aria-hidden />
          Send details on WhatsApp
        </a>
        {onDone && (
          <button type="button" onClick={onDone} className="mt-3 text-sm font-semibold text-ocean hover:underline">
            Close
          </button>
        )}
      </div>
    );
  }

  const field =
    "mt-1 h-11 w-full rounded-xl border bg-white px-3 text-sm text-charcoal focus:border-ocean focus:outline-none aria-[invalid=true]:border-adventure";
  const id = (f: string) => `${idPrefix}-${f}`;

  return (
    <form action={formAction} onSubmit={onSubmit} noValidate className="space-y-4">
      {packageSlug && <input type="hidden" name="packageSlug" value={packageSlug} />}
      {destinationSlug && <input type="hidden" name="destinationSlug" value={destinationSlug} />}
      {propertySlug && <input type="hidden" name="propertySlug" value={propertySlug} />}
      {!onDone && (packageSlug || destinationSlug || propertySlug) && (
        <p className="rounded-xl bg-surface px-3 py-2 text-sm text-charcoal/80">
          Enquiring about: <strong className="text-charcoal">{subject.replace(/^a trip/, "A trip")}</strong>
        </p>
      )}
      {/* Hidden from people; bots that fill it in are ignored */}
      <div className="hidden" aria-hidden>
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field id={id("name")} label="Your name" error={errors.name}>
        <input
          id={id("name")}
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={(e) => set("name")(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${id("name")}-error` : undefined}
          className={cn(field, "border-line")}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={id("phone")} label="Phone" error={errors.phone}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            value={values.phone}
            onChange={(e) => set("phone")(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${id("phone")}-error` : undefined}
            className={cn(field, "border-line")}
          />
        </Field>
        <Field id={id("email")} label="Email (optional)" error={errors.email}>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => set("email")(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id("email")}-error` : undefined}
            className={cn(field, "border-line")}
          />
        </Field>
      </div>

      {interestOptions && (
        <Field id={id("interest")} label="What are you interested in?" error={errors.interest}>
          <select
            id={id("interest")}
            name="interest"
            value={values.interest}
            onChange={(e) => set("interest")(e.target.value)}
            className={cn(field, "cursor-pointer border-line")}
          >
            <option value="">Not sure yet</option>
            <optgroup label="Tour packages">
              {interestOptions.packages.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Destinations">
              {interestOptions.destinations.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </optgroup>
          </select>
        </Field>
      )}

      {mode === "month" ? (
        <>
      <Field id={id("travelMonth")} label="Preferred travel month" error={errors.travelMonth}>
        <select
          id={id("travelMonth")}
          name="travelMonth"
          value={values.travelMonth}
          onChange={(e) => set("travelMonth")(e.target.value)}
          aria-invalid={Boolean(errors.travelMonth)}
          aria-describedby={errors.travelMonth ? `${id("travelMonth")}-error` : undefined}
          className={cn(field, "cursor-pointer border-line")}
        >
          <option value="">Choose a month</option>
          <option value="flexible">Flexible / not sure yet</option>
          {months.map((m) => (
            <option key={m} value={m}>
              {monthLabel(m)}
            </option>
          ))}
        </select>
      </Field>
        </>
      ) : (
        <>
      <div className="grid grid-cols-2 gap-4">
        <Field id={id("checkin")} label="Check-in" error={errors.checkin}>
          <input
            id={id("checkin")}
            name="checkin"
            type="date"
            min={today}
            value={values.checkin}
            onChange={(e) => {
              const v = e.target.value;
              set("checkin")(v);
              if (v && (!values.checkout || values.checkout <= v)) set("checkout")(addDays(v, 1));
            }}
            aria-invalid={Boolean(errors.checkin)}
            aria-describedby={errors.checkin ? `${id("checkin")}-error` : undefined}
            className={cn(field, "border-line")}
          />
        </Field>
        <Field id={id("checkout")} label="Check-out" error={errors.checkout}>
          <input
            id={id("checkout")}
            name="checkout"
            type="date"
            min={values.checkin ? addDays(values.checkin, 1) : today}
            value={values.checkout}
            onChange={(e) => set("checkout")(e.target.value)}
            aria-invalid={Boolean(errors.checkout)}
            aria-describedby={errors.checkout ? `${id("checkout")}-error` : undefined}
            className={cn(field, "border-line")}
          />
        </Field>
      </div>
      <p className="-mt-2 text-xs text-charcoal/60">Preferred dates, optional. We&apos;ll check them and get back to you.</p>
        </>
      )}

      <div className="grid grid-cols-2 gap-4">
        <Field id={id("adults")} label="Adults" error={errors.adults}>
          <input
            id={id("adults")}
            name="adults"
            type="number"
            inputMode="numeric"
            min={1}
            max={ENQUIRY_LIMITS.maxAdults}
            value={values.adults}
            onChange={(e) => set("adults")(e.target.value)}
            aria-invalid={Boolean(errors.adults)}
            aria-describedby={errors.adults ? `${id("adults")}-error` : undefined}
            className={cn(field, "border-line")}
          />
        </Field>
        <Field id={id("children")} label="Children" error={errors.children}>
          <input
            id={id("children")}
            name="children"
            type="number"
            inputMode="numeric"
            min={0}
            max={ENQUIRY_LIMITS.maxChildren}
            value={values.children}
            onChange={(e) => set("children")(e.target.value)}
            aria-invalid={Boolean(errors.children)}
            aria-describedby={errors.children ? `${id("children")}-error` : undefined}
            className={cn(field, "border-line")}
          />
        </Field>
      </div>

      {overCapacity && (
        <p className="-mt-2 rounded-xl bg-sunshine/15 px-3 py-2 text-sm text-charcoal">
          This stay sleeps up to {maxGuests}. You can still send your enquiry and we&apos;ll suggest options.
        </p>
      )}

      <Field id={id("message")} label="Message (optional)" error={errors.message}>
        <textarea
          id={id("message")}
          name="message"
          rows={3}
          maxLength={ENQUIRY_LIMITS.maxMessage}
          placeholder="Anything we should know: dates, hotel preferences, questions…"
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id("message")}-error` : undefined}
          className={cn(field, "h-auto resize-y border-line py-2")}
        />
      </Field>

      <div>
        <label htmlFor={id("consent")} className="flex cursor-pointer gap-3 text-sm leading-relaxed text-charcoal/80">
          <input
            id={id("consent")}
            name="consent"
            type="checkbox"
            value="yes"
            checked={values.consent === "yes"}
            onChange={(e) => set("consent")(e.target.checked ? "yes" : "")}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${id("consent")}-error` : undefined}
            className="mt-0.5 size-4.5 shrink-0 cursor-pointer accent-ocean"
          />
          <span>
            I agree that {siteConfig.name} may contact me by phone, WhatsApp or email about my enquiry, and I&apos;ve
            read the{" "}
            <Link href="/privacy" target="_blank" className="font-semibold text-ocean underline">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" target="_blank" className="font-semibold text-ocean underline">
              Terms
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={`${id("consent")}-error`} className="mt-1 text-sm font-medium text-adventure">
            {errors.consent}
          </p>
        )}
      </div>

      {state.status === "error" && state.formError && !clientErrors && (
        <p role="alert" className="flex gap-2 rounded-xl bg-adventure/10 px-3 py-2.5 text-sm font-medium text-adventure">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>
            {state.formError}{" "}
            <a href={siteConfig.contact.phoneHref} className="underline">
              {siteConfig.contact.phone}
            </a>
          </span>
        </p>
      )}

      <button type="submit" disabled={pending} className={buttonClasses("primary", "lg", "w-full")}>
        {pending && <Loader2 className="size-5 animate-spin" aria-hidden />}
        {pending ? "Sending…" : "Send enquiry"}
      </button>
      <p className="text-center text-xs text-charcoal/60">No payment needed. We&apos;ll confirm details with you first.</p>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-charcoal">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm font-medium text-adventure">
          {error}
        </p>
      )}
    </div>
  );
}
