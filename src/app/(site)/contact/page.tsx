import type { Metadata } from "next";
import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig, whatsappHref } from "@/config/site";
import { getInterestOptions } from "@/lib/data";
import { GENERAL_WHATSAPP_MESSAGE } from "@/lib/enquiry";
import { Container } from "@/components/ui/container";
import { PageBanner } from "@/components/listing/page-banner";
import { EnquiryForm } from "@/components/package/enquiry-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call or WhatsApp ${siteConfig.name} on ${siteConfig.contact.phone}, or send an enquiry for stays and tour packages.`,
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const interestOptions = await getInterestOptions();
  return (
    <>
      <PageBanner
        eyebrow="Contact us"
        title="Let's plan your trip"
        description="Call or WhatsApp our team, or send an enquiry and tell us where you'd like to go."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.3fr]">
        <ul className="space-y-4">
          <ContactCard
            icon={<Phone className="size-5" aria-hidden />}
            title="Call us"
            action={{ label: siteConfig.contact.phone, href: siteConfig.contact.phoneHref }}
          />
          <ContactCard
            icon={<MessageCircle className="size-5" aria-hidden />}
            title="WhatsApp"
            action={{ label: "Chat on WhatsApp", href: whatsappHref(GENERAL_WHATSAPP_MESSAGE), external: true }}
          />
          <ContactCard
            icon={<Mail className="size-5" aria-hidden />}
            title="Email"
            action={{ label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` }}
          />
          <ContactCard icon={<Clock className="size-5" aria-hidden />} title="Hours" text={siteConfig.contact.hours} />
        </ul>

        <section aria-labelledby="contact-form-heading" className="rounded-card bg-white p-6 shadow-card ring-1 ring-line/60 sm:p-8">
          <h2 id="contact-form-heading" className="mb-5 text-2xl font-bold text-ocean-deep">
            Send an enquiry
          </h2>
          <EnquiryForm subject="planning a trip" idPrefix="contact-enquiry" interestOptions={interestOptions} />
        </section>
      </Container>
    </>
  );
}

function ContactCard({
  icon,
  title,
  text,
  action,
}: {
  icon: ReactNode;
  title: string;
  text?: string;
  action?: { label: string; href: string; external?: boolean };
}) {
  return (
    <li className="flex items-start gap-4 rounded-card bg-surface p-5">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ocean text-white">{icon}</span>
      <div className="min-w-0">
        <h2 className="font-bold text-ocean-deep">{title}</h2>
        {text && <p className="text-charcoal/75">{text}</p>}
        {action && (
          <a
            href={action.href}
            {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="break-words font-semibold text-ocean hover:underline"
          >
            {action.label}
          </a>
        )}
      </div>
    </li>
  );
}
