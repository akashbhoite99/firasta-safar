"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col">
      <div className="bg-white shadow-sm">
        <div className="mx-auto flex h-20 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <Logo />
        </div>
      </div>
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-adventure">Something went wrong</p>
        <h1 className="mt-2 text-3xl font-bold text-ocean-deep sm:text-4xl">We hit a bump in the road</h1>
        <p className="mt-3 max-w-md text-charcoal/70">
          This page couldn&apos;t load properly. Please try again, or head back to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="primary" onClick={reset}>
            <RefreshCw className="size-4" aria-hidden />
            Try again
          </Button>
          <Button href="/" variant="outline">
            Back to home
          </Button>
        </div>
      </main>
    </div>
  );
}
