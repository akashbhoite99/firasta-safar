import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <SiteShell>
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-ocean/10 text-ocean">
          <Compass className="size-8" aria-hidden />
        </span>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-nature">Error 404</p>
        <h1 className="mt-2 text-3xl font-bold text-ocean-deep sm:text-4xl">This path isn&apos;t on the map yet</h1>
        <p className="mt-3 max-w-md text-charcoal/70">
          The page you&apos;re looking for doesn&apos;t exist or is still being built. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="brand">
            Back to home
          </Button>
          <Button href="/stays" variant="outline">
            Explore stays
          </Button>
        </div>
      </Container>
    </SiteShell>
  );
}
