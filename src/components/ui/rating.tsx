import { Star } from "lucide-react";
import { reviewsConfig } from "@/config/reviews";
import { cn } from "@/lib/utils";

/** Compact rating: ★ 4.9 (128) */
export function Rating({ value, count, className }: { value: number; count?: number; className?: string }) {
  if (!reviewsConfig.show) return null;
  return (
    <span className={cn("inline-flex items-center gap-1 text-sm font-semibold text-charcoal", className)}>
      <Star className="size-4 fill-sunshine text-sunshine" aria-hidden />
      <span>{value.toFixed(1)}</span>
      {count !== undefined && <span className="font-normal text-charcoal/60">({count})</span>}
      <span className="sr-only">
        out of 5{count !== undefined ? `, from ${count} reviews` : ""}
      </span>
    </span>
  );
}

/** Row of five stars, for testimonials */
export function StarRow({ value, className }: { value: number; className?: string }) {
  if (!reviewsConfig.show) return null;
  return (
    <span className={cn("inline-flex gap-0.5", className)} role="img" aria-label={`Rated ${value} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn("size-4", i < Math.round(value) ? "fill-sunshine text-sunshine" : "text-line")}
          aria-hidden
        />
      ))}
    </span>
  );
}
