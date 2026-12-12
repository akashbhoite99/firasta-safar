import { Clock, Sparkles } from "lucide-react";
import type { TourPackage } from "@/data/types";
import { DETAILS_ON_ENQUIRY, durationLabel } from "@/lib/package-params";
import { cn } from "@/lib/utils";

const themeColour: Record<string, string> = {
  Family: "bg-nature/10 text-nature",
  Honeymoon: "bg-adventure/10 text-adventure",
  Group: "bg-ocean/10 text-ocean-deep",
  Adventure: "bg-sunshine/15 text-sunshine-dark",
};

/** Duration, theme and tag badges for a package */
export function PackageBadges({
  pkg,
  className,
}: {
  pkg: Pick<TourPackage, "durationNights" | "durationDays" | "themes" | "tags">;
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Package details">
      <li className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-charcoal ring-1 ring-line">
        <Clock className="size-3.5 text-ocean" aria-hidden />
        {durationLabel(pkg.durationNights, pkg.durationDays) ?? DETAILS_ON_ENQUIRY}
      </li>
      {pkg.themes.map((theme) => (
        <li key={theme} className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", themeColour[theme])}>
          {theme}
        </li>
      ))}
      {pkg.tags.map((tag) => (
        <li key={tag} className="rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-charcoal/80 ring-1 ring-line">
          {tag}
        </li>
      ))}
    </ul>
  );
}

/** Shown only when the package's `limitedSlots` field is true in the data */
export function LimitedSlotsBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-sunshine px-2.5 py-1 text-xs font-bold text-charcoal shadow-sm",
        className,
      )}
    >
      <Sparkles className="size-3.5" aria-hidden />
      Limited slots
    </span>
  );
}
