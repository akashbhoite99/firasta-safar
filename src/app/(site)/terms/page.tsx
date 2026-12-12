import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { LegalPage, Section, Todo } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The terms for using the ${siteConfig.name} website and sending an enquiry.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" intro={`The terms for using the ${siteConfig.name} website and sending an enquiry.`}>
      <Section title="About these terms">
        <p>
          This website is run by {siteConfig.legalName.replace(/\.$/, "")}. By using it, you agree to these terms. If you don&apos;t agree,
          please don&apos;t use the website.
        </p>
        <Todo>Add the registered office address, CIN and GSTIN.</Todo>
        <Todo>Add the date these terms take effect.</Todo>
      </Section>

      <Section title="Enquiries are not bookings">
        <p>
          Sending an enquiry doesn&apos;t reserve a stay or a package, and nothing is charged. We&apos;ll contact you to
          check availability and send a quote. A booking is only confirmed once we confirm it with you in writing.
        </p>
      </Section>

      <Section title="Prices">
        <p>
          Prices on this website are starting prices. Package prices are shown before GST, which is added to your quote.
          Your final price depends on your dates, group size and choices, and is confirmed in your quote.
        </p>
      </Section>

      <Section title="Photos and descriptions">
        <p>
          Photos of tour packages and destinations are representative and may not show the exact hotels or places
          included. We take care to describe stays and packages accurately, but details can change.
        </p>
      </Section>

      <Section title="Bookings, payments and cancellations">
        <p>The terms for payment and cancellation are shared with your quote and apply to your booking.</p>
        <Todo>Add your payment terms and cancellation policy when they&apos;re ready, or link to them here.</Todo>
      </Section>

      <Section title="Using the website">
        <ul>
          <li>Please give accurate details in your enquiry.</li>
          <li>Don&apos;t misuse the website, send spam, or try to break or overload it.</li>
          <li>The website&apos;s text, design and logo belong to {siteConfig.legalName} and can&apos;t be copied without permission.</li>
        </ul>
      </Section>

      <Section title="Other websites">
        <p>Links to other websites, such as WhatsApp or maps, are for convenience. We aren&apos;t responsible for their content.</p>
      </Section>

      <Section title="Liability">
        <Todo>Add your limitation-of-liability wording, reviewed by a lawyer.</Todo>
      </Section>

      <Section title="Governing law">
        <p>These terms are governed by the laws of India.</p>
        <Todo>Add the city whose courts will handle any disputes.</Todo>
      </Section>

      <Section title="Contact">
        <p>
          Questions about these terms? Email <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>{" "}
          or call <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phone}</a>. See also our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </Section>
    </LegalPage>
  );
}
