import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const { src, width, height, artwork } = siteConfig.logo;
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

/**
 * Official Firasta Safar logo (black-text, horizontal version), shown unmodified from public/brand/.
 * It always sits on a light surface: directly on white, or in a white rounded container on dark sections
 * (`onDark`, e.g. the footer). The file has empty space around the artwork, so the frame crops to the artwork
 * without changing the file.
 */
export function Logo({
  className,
  size: scale = "md",
  onDark = false,
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  /** Set when the surrounding section is blue or dark */
  onDark?: boolean;
}) {
  const heights = { sm: "h-9", md: "h-10 sm:h-12", lg: "h-14" };

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn("inline-flex shrink-0", onDark && "rounded-2xl bg-white p-3 shadow-sm", className)}
    >
      <span
        className={cn("relative block overflow-hidden", heights[scale])}
        style={{ aspectRatio: `${artwork.width} / ${artwork.height}` }}
      >
        <Image
          src={src}
          alt={siteConfig.name}
          width={width}
          height={height}
          unoptimized
          loading="eager"
          className="absolute max-w-none"
          style={{
            width: pct(width, artwork.width),
            left: `-${pct(artwork.x, artwork.width)}`,
            top: `-${pct(artwork.y, artwork.height)}`,
          }}
        />
      </span>
    </Link>
  );
}
