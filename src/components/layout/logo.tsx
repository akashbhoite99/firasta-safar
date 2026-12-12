import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Official Firasta Safar logo, always shown unmodified from public/brand/ and always on a light surface.
 *
 * The current file has a white wordmark, which would vanish on white. Until the official dark-text version
 * (siteConfig.logo.onLightSrc) is supplied, the logo sits in a small Charcoal badge instead, so every part of
 * it stays visible. Once that file is set, the logo shows directly on white, and on dark sections (`onDark`)
 * inside a white rounded container.
 */
export function Logo({
  className,
  size = "md",
  onDark = false,
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  /** Set when the surrounding section is blue or dark, e.g. the footer */
  onDark?: boolean;
}) {
  const heights = { sm: "h-8", md: "h-9 sm:h-10", lg: "h-12 sm:h-14" };
  const lightSrc = siteConfig.logo.onLightSrc;

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn(
        "inline-flex shrink-0 items-center",
        lightSrc
          ? onDark && "rounded-xl bg-white px-3 py-2 shadow-sm"
          : "rounded-xl bg-charcoal px-2.5 py-1.5",
        className,
      )}
    >
      <Image
        src={lightSrc ?? siteConfig.logo.src}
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
