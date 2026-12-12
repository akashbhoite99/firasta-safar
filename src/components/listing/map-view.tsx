"use client";

import dynamic from "next/dynamic";
import type { MapStay } from "./stays-map";

// Leaflet needs the browser's window object, so the map only loads on the client.
const StaysMap = dynamic(() => import("./stays-map"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-surface text-sm text-charcoal/60">Loading map…</div>
  ),
});

export function MapView({ stays }: { stays: MapStay[] }) {
  return (
    <div className="relative z-0 h-[65vh] min-h-[420px] overflow-hidden rounded-card ring-1 ring-line">
      <StaysMap stays={stays} />
    </div>
  );
}
