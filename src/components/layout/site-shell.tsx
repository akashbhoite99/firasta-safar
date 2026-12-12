import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Footer } from "./footer";
import { Header } from "./header";

/**
 * Page frame with header and footer.
 * "transparent" lets the header float over a full-bleed hero; "solid" pads content below the fixed header.
 */
export function SiteShell({
  children,
  headerVariant = "solid",
}: {
  children: ReactNode;
  headerVariant?: "transparent" | "solid";
}) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ocean"
      >
        Skip to content
      </a>
      <Header variant={headerVariant} />
      <main id="main-content" className={cn("flex-1", headerVariant === "solid" && "pt-18 sm:pt-20")}>
        {children}
      </main>
      <Footer />
    </>
  );
}
