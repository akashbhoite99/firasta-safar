"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Heart toggle on property cards.
 * Phase 1 keeps the state on the card only; Phase 4 connects it to the saved wishlist.
 */
export function WishlistButton({ propertyName, className }: { propertyName: string; className?: string }) {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setSaved((s) => !s)}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${propertyName} from wishlist` : `Save ${propertyName} to wishlist`}
      className={cn(
        "flex size-10 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-transform hover:scale-110 active:scale-95",
        className,
      )}
    >
      <Heart
        className={cn("size-5 transition-colors", saved ? "fill-adventure text-adventure" : "text-charcoal")}
        aria-hidden
      />
    </button>
  );
}
