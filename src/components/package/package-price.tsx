import type { TourPackage } from "@/data/types";
import { cn, formatINR } from "@/lib/utils";

/**
 * "From ₹28,699 per person + GST". Always shows the unit and "+ GST".
 * While the owner hasn't confirmed the price basis, it says so instead of guessing "per person".
 */
export function PackagePrice({
  pkg,
  size = "md",
  className,
}: {
  pkg: Pick<TourPackage, "priceFrom" | "priceUnit" | "gstExtra">;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-sm text-charcoal/70">{pkg.priceUnit ? "Starting from" : "Price"}</p>
      <p className="flex flex-wrap items-baseline gap-x-1.5">
        <span className={cn("font-bold text-ocean-deep", size === "lg" ? "text-3xl" : "text-xl")}>
          {formatINR(pkg.priceFrom)}
        </span>
        <span className="text-sm font-medium text-charcoal/70">
          {pkg.priceUnit ?? ""}
          {pkg.gstExtra ? `${pkg.priceUnit ? " " : ""}+ GST` : ""}
        </span>
      </p>
      {!pkg.priceUnit && <p className="text-xs font-medium text-adventure">Price basis to be confirmed</p>}
    </div>
  );
}
