import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { LegalPage, Section, Todo } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.legalName} collects, uses and protects the details you share in an enquiry.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`How ${siteConfig.legalName} collects, uses and protects the personal details you share with us.`}
    >
      <Section title="Who we are">
        <p>
          This website is run by {siteConfig.legalName} (&ldquo;{siteConfig.name}&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;).
        </p>
        <Todo>Add the registered office address and Company Identification Number (CIN).</Todo>
        <Todo>Add the date this policy takes effect.</Todo>
      </Section>

      <Section title="What we collect">
        <p>When you send an enquiry, we collect:</p>
        <ul>
          <li>your name, phone number and, if you give it, your email address;</li>
          <li>
            what you&apos;re enquiring about, your preferred travel month or dates, the number of adults and children, and
            your message;
          </li>
          <li>the page you sent the form from, and the time you agreed to be contacted;</li>
          <li>
            a one-way, keyed hash of your internet (IP) address, used only to stop spam and repeated submissions. We
            don&apos;t store the IP address itself.
          </li>
        </ul>
        <p>If you contact us by phone or WhatsApp, we also see the number you contact us from.</p>
      </Section>

      <Section title="How we use it">
        <ul>
          <li>to reply to your enquiry by phone, WhatsApp or email, and to plan and quote your trip;</li>
          <li>to protect the website from spam and abuse;</li>
          <li>to keep a record of enquiries and of your consent to be contacted.</li>
        </ul>
        <p>We don&apos;t sell your details, and we don&apos;t use them for advertising without asking you first.</p>
      </Section>

      <Section title="Your consent">
        <p>
          We use your details because you agree to it when you tick the consent box and send the form. You can withdraw
          your consent at any time by contacting us (see below). Withdrawing doesn&apos;t affect anything we did before.
        </p>
      </Section>

      <Section title="Who we share it with">
        <p>We use trusted service providers to run the website:</p>
        <ul>
          <li>Supabase, to store enquiries securely;</li>
          <li>Resend, to email each new enquiry to our team.</li>
        </ul>
        <p>
          When you go ahead with a trip, we may share the details needed for it with the hotels, transport and tour partners
          involved, and with authorities where the law requires it.
        </p>
        <Todo>Confirm the providers and the countries where your data is stored (for example, the Supabase project region).</Todo>
      </Section>

      <Section title="How long we keep it">
        <Todo>State how long enquiries are kept (for example, 24 months after the last contact), then deleted.</Todo>
      </Section>

      <Section title="Your rights">
        <p>
          You can ask us to see, correct or delete the details we hold about you, or to stop contacting you. Contact us
          and we&apos;ll respond within a reasonable time.
        </p>
      </Section>

      <Section title="Grievance officer and contact">
        <p>
          For any question or complaint about your personal data, contact us at{" "}
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a> or call{" "}
          <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phone}</a>.
        </p>
        <Todo>Add the Grievance Officer&apos;s name and email address, and confirm the contact email above is correct.</Todo>
      </Section>

      <Section title="Changes to this policy">
        <p>
          We may update this policy. The latest version is always on this page. See also our{" "}
          <Link href="/terms">Terms of Use</Link>.
        </p>
      </Section>
    </LegalPage>
  );
}
