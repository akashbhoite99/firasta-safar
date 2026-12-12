import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { PageBanner } from "@/components/listing/page-banner";

/** Shared layout for the Privacy Policy and Terms pages */
export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageBanner eyebrow="Legal" title={title} description={intro} crumbs={[{ label: "Home", href: "/" }, { label: title }]} />
      <Container className="py-12 sm:py-16">
        <div className="max-w-3xl space-y-10 text-charcoal/85 [&_a]:font-semibold [&_a]:text-ocean [&_a]:underline [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ocean-deep [&_li]:mt-2 [&_p]:mt-3 [&_p]:leading-relaxed [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
          <Todo>
            This is a draft written for the website, not legal advice. Fill in every TODO below, then have a lawyer
            review this page before launch.
          </Todo>
          {children}
        </div>
      </Container>
    </>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** Visible marker for business details the owner must supply */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <span className="mt-3 block rounded-xl border-2 border-dashed border-sunshine bg-sunshine/10 px-4 py-3 text-sm text-charcoal">
      <strong className="mr-1 uppercase tracking-wider">TODO:</strong>
      {children}
    </span>
  );
}
