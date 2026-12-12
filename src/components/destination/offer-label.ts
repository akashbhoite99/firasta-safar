import type { DestinationWithStats } from "@/lib/data";
import { pluralize } from "@/lib/utils";

/** "2 stays · 1 package", or what's coming soon */
export function destinationOfferLabel(d: DestinationWithStats) {
  const parts = [
    d.stayCount > 0 ? pluralize(d.stayCount, "stay") : null,
    d.packageCount > 0 ? pluralize(d.packageCount, "package") : null,
  ].filter(Boolean);
  if (parts.length) return parts.join(" · ");
  return d.offersPackages ? "Packages coming soon" : "New stays coming soon";
}
