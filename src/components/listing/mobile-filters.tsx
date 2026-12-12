"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { pluralize } from "@/lib/utils";
import { useListing } from "./listing-provider";

/**
 * Filters button and full-screen filter sheet for screens narrower than the sidebar layout.
 * `children` is the filter panel (stays or packages); `noun` is used in "Show 3 packages".
 */
export function MobileFilters({
  activeCount,
  total,
  noun = "stay",
  clearHref,
  children,
}: {
  activeCount: number;
  total: number;
  noun?: string;
  clearHref: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { isPending } = useListing();

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold text-charcoal shadow-sm hover:border-ocean lg:hidden"
      >
        <SlidersHorizontal className="size-4 text-ocean" aria-hidden />
        Filters
        {activeCount > 0 && (
          <span className="flex size-5 items-center justify-center rounded-full bg-ocean text-xs text-white">{activeCount}</span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-filters-title"
          className="fixed inset-0 z-[70] flex flex-col bg-white lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 id="mobile-filters-title" className="text-lg font-bold text-ocean-deep">
              Filters
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex size-10 items-center justify-center rounded-full hover:bg-surface"
              autoFocus
            >
              <X className="size-5" aria-hidden />
              <span className="sr-only">Close filters</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-5">
            {children}
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
            <Link href={clearHref} scroll={false} className="text-sm font-semibold text-charcoal underline">
              Clear all
            </Link>
            <button type="button" onClick={() => setOpen(false)} className={buttonClasses("brand", "md")}>
              {isPending ? "Updating…" : `Show ${pluralize(total, noun)}`}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
