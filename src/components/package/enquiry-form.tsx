"use client";

import { useActionState, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { whatsappHref } from "@/config/site";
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
 * Stays ("dates" mode) ask for preferred check-in and check-out dates; others ask for a travel month. Checks the fields in the browser, then the server
 * action checks them again and stores the enquiry. On success it offers to send the same details
 * on WhatsApp, so the enquiry reaches the team even before a database is connected.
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
    return (
      <div className="text-center" role="status">
        <CheckCircle2 className="mx-auto size-12 text-nature" aria-hidden />
        <h3 className="mt-3 text-xl font-bold text-ocean-deep">Thanks, {state.values.name.trim().split(" ")[0]}!</h3>
        <p className="mt-2 text-charcoal/75">
          We&apos;ve noted your enquiry about {subject}. For the quickest reply, send the same details to our team on
          WhatsApp.
        </p>
        <a
          href={whatsappHref(enquiryWhatsAppMessage(subject, state.values, mode))}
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
