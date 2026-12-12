"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useTransition, type ReactNode } from "react";

type ListingContextValue = {
  /** Go to a new filter URL without scrolling; the results fade while the server responds */
  navigate: (href: string) => void;
  isPending: boolean;
};

const ListingContext = createContext<ListingContextValue | null>(null);

export function ListingProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function navigate(href: string) {
    startTransition(() => router.replace(href, { scroll: false }));
  }

  return <ListingContext.Provider value={{ navigate, isPending }}>{children}</ListingContext.Provider>;
}

export function useListing() {
  const ctx = useContext(ListingContext);
  if (!ctx) throw new Error("useListing must be used inside <ListingProvider>");
  return ctx;
}

/** Fades its contents while a filter change is loading */
export function PendingFade({ children }: { children: ReactNode }) {
  const { isPending } = useListing();
  return (
    <div aria-busy={isPending} className={isPending ? "opacity-50 transition-opacity" : "transition-opacity"}>
      {children}
    </div>
  );
}
