"use client";

import { reviewsConfig } from "@/config/reviews";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { formatINR } from "@/lib/utils";

export type MapStay = {
  id: string;
  name: string;
  location: string;
  href: string;
  price: number;
  rating: number;
  image: { src: string; alt: string };
  lat: number;
  lng: number;
};

/** Price-tag marker drawn with brand tokens instead of Leaflet's default image pin */
function priceIcon(price: number) {
  return L.divIcon({
    className: "",
    iconSize: [0, 0],
    html: `<span class="inline-block -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-xs font-bold text-ocean-deep shadow-card ring-1 ring-line hover:bg-ocean hover:text-white">${formatINR(price)}</span>`,
  });
}

function FitToStays({ stays }: { stays: MapStay[] }) {
  const map = useMap();
  useEffect(() => {
    if (stays.length === 0) return;
    const bounds = L.latLngBounds(stays.map((s) => [s.lat, s.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [60, 60], maxZoom: 11 });
  }, [map, stays]);
  return null;
}

export default function StaysMap({ stays }: { stays: MapStay[] }) {
  const icons = useMemo(() => new Map(stays.map((s) => [s.id, priceIcon(s.price)])), [stays]);

  return (
    <MapContainer
      center={[19.5, 75]}
      zoom={5}
      scrollWheelZoom={false}
      className="h-full w-full"
      aria-label="Map of matching stays"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitToStays stays={stays} />
      {stays.map((s) => (
        <Marker key={s.id} position={[s.lat, s.lng]} icon={icons.get(s.id)} title={s.name}>
          <Popup minWidth={220} maxWidth={240}>
            <Link href={s.href} className="block w-56 text-charcoal no-underline">
              <span className="relative mb-2 block aspect-[4/3] overflow-hidden rounded-lg">
                <Image src={s.image.src} alt={s.image.alt} fill sizes="224px" className="object-cover" />
              </span>
              <span className="block font-heading text-sm font-bold text-charcoal">{s.name}</span>
              <span className="block text-xs text-charcoal/70">{s.location}</span>
              <span className="mt-1 flex items-center justify-between text-xs">
                <span>
                  <strong className="text-sm text-ocean-deep">{formatINR(s.price)}</strong> / night
                </span>
                {reviewsConfig.show && <span className="font-semibold">★ {s.rating.toFixed(1)}</span>}
              </span>
            </Link>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
