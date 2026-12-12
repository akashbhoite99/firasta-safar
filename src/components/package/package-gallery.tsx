import Image from "next/image";
import type { ImageAsset } from "@/data/types";
import { REPRESENTATIVE_IMAGES_NOTE } from "@/data/notices";
import { cn } from "@/lib/utils";

/** Photo grid on desktop, swipeable strip on phones */
export function PackageGallery({ images, title }: { images: ImageAsset[]; title: string }) {
  const shown = images.slice(0, 4);
  return (
    <figure>
      <div
        className="-mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 scrollbar-none sm:mx-0 sm:grid sm:h-[420px] sm:grid-cols-4 sm:grid-rows-2 sm:overflow-visible sm:px-0"
        aria-label={`Photos of ${title}`}
      >
        {shown.map((image, i) => (
          <div
            key={image.src + i}
            className={cn(
              "relative aspect-[4/3] w-[85%] shrink-0 snap-start overflow-hidden rounded-2xl sm:aspect-auto sm:w-auto",
              i === 0 && (shown.length === 1 ? "w-full sm:col-span-4 sm:row-span-2" : "sm:col-span-2 sm:row-span-2"),
              i === 1 && "sm:col-span-2",
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload={i === 0}
              sizes={i === 0 ? (shown.length === 1 ? "100vw" : "(min-width: 640px) 50vw, 85vw") : "(min-width: 640px) 25vw, 85vw"}
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <figcaption className="mt-2 text-xs text-charcoal/60">{REPRESENTATIVE_IMAGES_NOTE}</figcaption>
    </figure>
  );
}
