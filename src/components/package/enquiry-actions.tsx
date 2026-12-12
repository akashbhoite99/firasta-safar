"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import { packageWhatsAppMessage, type EnquiryValues } from "@/lib/enquiry";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { EnquiryForm } from "./enquiry-form";

type FormProps = {
  /** Package title or stay name */
  subject: string;
  packageSlug?: string;
  destinationSlug?: string;
  /** Stay enquiries ask for check-in and check-out dates */
  propertySlug?: string;
  maxGuests?: number;
  initial?: Partial<EnquiryValues>;
};

type Props = FormProps & {
  /** Price and details shown at the top of the desktop card */
  summary?: ReactNode;
  /** Short price shown in the mobile bar, e.g. "From ₹12,500 / night" */
  barPrice?: ReactNode;
};

/**
 * Enquiry options for a package or stay: a sticky card on desktop and a fixed "Enquire Now" bar on phones.
 * Both open the same enquiry form in a dialog.
 */
export function EnquiryActions({ summary, barPrice, ...form }: Props) {
  const { subject } = form;
  const [open, setOpen] = useState(false);
  const whatsapp = whatsappHref(packageWhatsAppMessage(subject));

  return (
    <>
      {/* Desktop: sticky card in the sidebar */}
      <div className="sticky top-28 hidden rounded-card bg-white p-6 shadow-card ring-1 ring-line/60 lg:block">
        {summary}
        <div className={cn("space-y-3", summary ? "mt-5 border-t border-line pt-5" : null)}>
          <button type="button" onClick={() => setOpen(true)} className={buttonClasses("primary", "lg", "w-full")}>
            Enquire Now
          </button>
          <div className="grid grid-cols-2 gap-3">
            <a href={siteConfig.contact.phoneHref} className={buttonClasses("outline", "md")}>
              <Phone className="size-4" aria-hidden />
              Call
            </a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary", "md")}>
              <MessageCircle className="size-4" aria-hidden />
              WhatsApp
            </a>
          </div>
          <p className="text-center text-sm text-charcoal/70">
            Or call <a href={siteConfig.contact.phoneHref} className="font-semibold text-ocean hover:underline">{siteConfig.contact.phone}</a>
          </p>
        </div>
      </div>

      {/* Phones and tablets: fixed bar at the bottom of the screen */}
      <div data-enquiry-bar className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 py-3 shadow-[0_-4px_16px_rgb(0_0_0/0.06)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-2">
          <a
            href={siteConfig.contact.phoneHref}
            className="flex size-12 shrink-0 items-center justify-center rounded-full border border-line text-ocean"
          >
            <Phone className="size-5" aria-hidden />
            <span className="sr-only">Call {siteConfig.contact.phone}</span>
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-nature text-white"
          >
            <MessageCircle className="size-5" aria-hidden />
            <span className="sr-only">WhatsApp us</span>
          </a>
          {barPrice && <div className="min-w-0 flex-1 text-sm leading-tight">{barPrice}</div>}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={buttonClasses("primary", "lg", barPrice ? "shrink-0 px-5" : "flex-1")}
          >
            Enquire Now
          </button>
        </div>
      </div>

      <EnquiryDialog open={open} onClose={() => setOpen(false)} {...form} />
    </>
  );
}

function EnquiryDialog({ open, onClose, ...form }: FormProps & { open: boolean; onClose: () => void }) {
  const { subject } = form;
  const ref = useRef<HTMLDialogElement>(null);
  // The form remounts each time the dialog opens, so a finished enquiry starts fresh next time.
  const [session, setSession] = useState(0);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={() => {
        onClose();
        setSession((s) => s + 1);
      }}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      aria-labelledby="enquiry-dialog-title"
      className="m-auto max-h-[92vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-card bg-white p-0 shadow-float backdrop:bg-charcoal/60"
    >
      <div className="p-6 sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-nature">Enquiry</p>
            <h2 id="enquiry-dialog-title" className="mt-1 text-xl font-bold text-ocean-deep">
              {subject}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-surface"
          >
            <X className="size-5" aria-hidden />
            <span className="sr-only">Close</span>
          </button>
        </div>
        {open && (
          <EnquiryForm
            key={session}
            {...form}
            idPrefix="dialog-enquiry"
            onDone={() => ref.current?.close()}
          />
        )}
      </div>
    </dialog>
  );
}
