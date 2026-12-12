"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Compass, Home, MapPin, Search, Sparkles } from "lucide-react";
import type { Region } from "@/data/types";
import { PACKAGE_THEMES } from "@/lib/package-params";
import { cn } from "@/lib/utils";
import { SearchBar } from "./search-bar";

type PackageDestination = { slug: string; name: string; region: Region };

/** Hero search with a Stays / Packages switch */
export function HeroSearch({
  destinations,
  packageDestinations,
}: {
  destinations: string[];
  packageDestinations: PackageDestination[];
}) {
  const [mode, setMode] = useState<"stays" | "packages">("stays");
  const modes = [
    { value: "stays" as const, label: "Stays", Icon: Home },
    { value: "packages" as const, label: "Tour packages", Icon: Compass },
  ];

  return (
    <div>
      <div className="mb-3 inline-flex rounded-full bg-white/15 p-1 ring-1 ring-white/25 backdrop-blur-sm" role="group" aria-label="What are you looking for?">
        {modes.map(({ value, label, Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={mode === value}
            onClick={() => setMode(value)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              mode === value ? "bg-white text-ocean-deep shadow-sm" : "text-white hover:bg-white/10",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </button>
        ))}
      </div>
      {mode === "stays" ? (
        <SearchBar destinations={destinations} />
      ) : (
        <PackageSearch destinations={packageDestinations} />
      )}
    </div>
  );
}

function PackageSearch({ destinations }: { destinations: PackageDestination[] }) {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [theme, setTheme] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (theme) params.set("theme", theme);
    const qs = params.toString();
    router.push(qs ? `/packages?${qs}` : "/packages");
  }

  const groups = [
    { label: "India", items: destinations.filter((d) => d.region === "india") },
    { label: "International", items: destinations.filter((d) => d.region === "international") },
  ].filter((g) => g.items.length);

  const select =
    "w-full cursor-pointer appearance-none bg-transparent text-sm font-medium text-charcoal focus:outline-none";

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Search tour packages"
      className="w-full rounded-3xl bg-white p-2 text-charcoal shadow-float lg:max-w-4xl lg:rounded-full"
    >
      <div className="grid gap-1 lg:grid-cols-[1.3fr_1fr_auto] lg:items-center lg:gap-0">
        <label className="flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors focus-within:bg-surface hover:bg-surface lg:rounded-full lg:px-5">
          <MapPin className="size-5 text-ocean" aria-hidden />
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold uppercase tracking-wider text-ocean-deep">Destination</span>
            <select value={destination} onChange={(e) => setDestination(e.target.value)} className={select}>
              <option value="">Any destination</option>
              {groups.map((g) => (
                <optgroup key={g.label} label={g.label}>
                  {g.items.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </span>
        </label>
        <label className="relative flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors focus-within:bg-surface hover:bg-surface lg:rounded-full lg:px-5 lg:before:absolute lg:before:left-0 lg:before:top-1/4 lg:before:h-1/2 lg:before:w-px lg:before:bg-line">
          <Sparkles className="size-5 text-ocean" aria-hidden />
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold uppercase tracking-wider text-ocean-deep">Trip type</span>
            <select value={theme} onChange={(e) => setTheme(e.target.value)} className={select}>
              <option value="">Any theme</option>
              {PACKAGE_THEMES.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.label}
                </option>
              ))}
            </select>
          </span>
        </label>
        <button
          type="submit"
          className="mt-1 inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-adventure px-7 text-base font-semibold text-white shadow-sm transition-colors hover:bg-adventure-dark focus-visible:outline-adventure lg:mt-0 lg:rounded-full"
        >
          <Search className="size-5" aria-hidden />
          Find packages
        </button>
      </div>
    </form>
  );
}
