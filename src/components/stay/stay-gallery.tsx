"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import type { ImageAsset } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * Photo grid (desktop) or swipeable strip (phones), plus a full-screen viewer with
 * arrow keys, swipe, a counter and thumbnails. Uses a native modal <dialog>, which keeps focus inside
 * and closes on Escape.
 */
export function StayGallery({ images, name }: { images: ImageAsset[]; name: string }) {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [stripIndex, setStripIndex] = useState(0);
  const strip = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      {/* Phones: swipeable strip */}
      <div className="relative -mx-4 sm:hidden">
        <div
          ref={strip}
          onScroll={() => {
            const el = strip.current;
            if (el) setStripIndex(Math.round(el.scrollLeft / el.clientWidth));
          }}
          className="flex snap-x snap-mandatory overflow-x-auto scrollbar-none"
          aria-label={`Photos of ${name}`}
        >
          {images.map((image, i) => (
            <button
              key={image.src + i}
              type="button"
              onClick={() => setViewerIndex(i)}
              className="relative aspect-[4/3] w-full shrink-0 snap-start"
            >
              <Image src={image.src} alt={image.alt} fill preload={i === 0} sizes="100vw" className="object-cover" />
              <span className="sr-only">Open photo {i + 1} full screen</span>
            </button>
          ))}
        </div>
        <span className="pointer-events-none absolute bottom-3 right-4 rounded-full bg-charcoal/70 px-2.5 py-1 text-xs font-semibold text-white">
          {stripIndex + 1} / {images.length}
        </span>
      </div>

      {/* Tablets and up: one large photo with smaller ones beside it */}
      <div className="hidden h-[440px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-card sm:grid">
        {images.slice(0, 5).map((image, i) => (
          <button
            key={image.src + i}
            type="button"
            onClick={() => setViewerIndex(i)}
            className={cn(
              "group relative overflow-hidden",
              i === 0 && "col-span-2 row-span-2",
              images.length <= 4 && i === 1 && "col-span-2",
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload={i === 0}
              sizes={i === 0 ? "50vw" : "25vw"}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="sr-only">Open photo {i + 1} full screen</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setViewerIndex(0)}
        className="absolute bottom-4 right-4 hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-charcoal shadow-card ring-1 ring-line hover:bg-surface sm:inline-flex"
      >
        <Images className="size-4" aria-hidden />
        View all {images.length} photos
      </button>

      <PhotoViewer images={images} name={name} index={viewerIndex} onIndex={setViewerIndex} />
    </div>
  );
}

function PhotoViewer({
  images,
  name,
  index,
  onIndex,
}: {
  images: ImageAsset[];
  name: string;
  index: number | null;
  onIndex: (i: number | null) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const open = index !== null;
  const current = index ?? 0;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const go = (next: number) => onIndex((next + images.length) % images.length);

  function onKeyDown(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key === "ArrowRight") go(current + 1);
    if (e.key === "ArrowLeft") go(current - 1);
  }

  function onPointerUp(e: PointerEvent) {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
  }

  const image = images[current];

  return (
    <dialog
      ref={ref}
      onClose={() => onIndex(null)}
      onKeyDown={onKeyDown}
      aria-label={`Photos of ${name}`}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-charcoal p-0 text-white backdrop:bg-charcoal"
    >
      {open && image && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="text-sm font-semibold" aria-live="polite">
              {current + 1} / {images.length}
            </p>
            <button
              type="button"
              onClick={() => onIndex(null)}
              className="flex size-11 items-center justify-center rounded-full hover:bg-white/10"
              autoFocus
            >
              <X className="size-6" aria-hidden />
              <span className="sr-only">Close photos</span>
            </button>
          </div>

          <div
            className="relative flex-1 touch-pan-y select-none"
            onPointerDown={(e) => (swipeStart.current = e.clientX)}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeStart.current = null)}
          >
            <Image key={image.src} src={image.src} alt={image.alt} fill sizes="100vw" className="object-contain" />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(current - 1)}
                  className="absolute left-2 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 sm:left-6"
                >
                  <ChevronLeft className="size-6" aria-hidden />
                  <span className="sr-only">Previous photo</span>
                </button>
                <button
                  type="button"
                  onClick={() => go(current + 1)}
                  className="absolute right-2 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 sm:right-6"
                >
                  <ChevronRight className="size-6" aria-hidden />
                  <span className="sr-only">Next photo</span>
                </button>
              </>
            )}
          </div>

          <p className="px-4 pt-3 text-center text-sm text-white/80">{image.alt}</p>
          <ul className="flex justify-center gap-2 overflow-x-auto px-4 py-4 scrollbar-none">
            {images.map((thumb, i) => (
              <li key={thumb.src + i}>
                <button
                  type="button"
                  onClick={() => onIndex(i)}
                  aria-current={i === current ? "true" : undefined}
                  className={cn(
                    "relative block h-14 w-20 overflow-hidden rounded-lg ring-2 transition-opacity",
                    i === current ? "ring-white" : "opacity-60 ring-transparent hover:opacity-100",
                  )}
                >
                  <Image src={thumb.src} alt="" fill sizes="80px" className="object-cover" />
                  <span className="sr-only">Show photo {i + 1}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </dialog>
  );
}
