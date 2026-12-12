import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Official Firasta Safar logo, used unmodified from public/brand/.
 * The file has a white wordmark, so it must sit on a dark or Ocean Blue background.
 */
export function Logo({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const heights = { sm: "h-9", md: "h-10 sm:h-12", lg: "h-14 sm:h-16" };
  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center", className)} aria-label={`${siteConfig.name} home`}>
      <Image
        src={siteConfig.logo.src}
        alt={siteConfig.name}
        width={siteConfig.logo.width}
        height={siteConfig.logo.height}
        unoptimized
        loading="eager"
        className={cn("w-auto", heights[size])}
      />
    </Link>
  );
}
