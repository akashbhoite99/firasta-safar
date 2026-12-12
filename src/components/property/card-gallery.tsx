"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ImageAsset } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * Swipeable photo strip for property cards: swipe on touch screens, arrows on hover, dots below.
 * Each photo links to the property, so tapping a photo still opens it.
 */
export function CardGallery({
  images,
  href,
  propertyName,
  sizes,
}: {
  images: ImageAsset[];
  href: string;
  propertyName: string;
  sizes: string;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function go(next: number) {
    const el = scroller.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(images.length - 1, next));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
  }

  function onScroll() {
    const el = scroller.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }

  return (
    <div className="group/gallery relative z-10 h-full w-full">
      <div
        ref={scroller}
        onScroll={onScroll}
        className="flex h-full w-full snap-x snap-mandatory overflow-x-auto scrollbar-none"
        aria-roledescription="carousel"
        aria-label={`Photos of ${propertyName}`}
      >
        {images.map((image, i) => (
          <Link
            key={image.src + i}
            href={href}
            tabIndex={-1}
            aria-hidden={i !== index}
            className="relative h-full w-full shrink-0 snap-start"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="absolute left-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-sm transition-opacity hover:bg-white disabled:invisible pointer-coarse:hidden md:opacity-0 md:group-hover/gallery:opacity-100 md:focus-visible:opacity-100"
          >
            <ChevronLeft className="size-4" aria-hidden />
            <span className="sr-only">Previous photo of {propertyName}</span>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === images.length - 1}
            className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-sm transition-opacity hover:bg-white disabled:invisible pointer-coarse:hidden md:opacity-0 md:group-hover/gallery:opacity-100 md:focus-visible:opacity-100"
          >
            <ChevronRight className="size-4" aria-hidden />
            <span className="sr-only">Next photo of {propertyName}</span>
          </button>
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5" aria-hidden>
            {images.map((image, i) => (
              <span
                key={image.src + i}
                className={cn("size-1.5 rounded-full transition-all", i === index ? "w-4 bg-white" : "bg-white/60")}
              />
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Photo {index + 1} of {images.length}
          </p>
        </>
      )}
    </div>
  );
}
