import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Header } from "./header";

/** Page frame: fixed white header, content padded below it, then the footer. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ocean"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="flex-1 pt-18 sm:pt-20">
        {children}
      </main>
      <Footer />
    </>
  );
}
