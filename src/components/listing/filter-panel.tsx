"use client";

import { useState, type ReactNode } from "react";
import { Minus, Plus, Search, Star } from "lucide-react";
import { addDays, useToday } from "@/lib/dates";
import {
  AMENITY_FILTERS,
  PRICE_BOUNDS,
  PROPERTY_TYPES,
  RATING_OPTIONS,
  stayFiltersHref,
  type StayFilters,
} from "@/lib/search-params";
import { cn, formatINR } from "@/lib/utils";
import { reviewsConfig } from "@/config/reviews";
import { useListing } from "./listing-provider";

type Props = {
  filters: StayFilters;
  basePath: string;
  /** Hide the destination box on pages already scoped to one destination */
  showLocation?: boolean;
};

export function FilterPanel({ filters, basePath, showLocation = true }: Props) {
  const { navigate } = useListing();
  const apply = (changes: Partial<StayFilters>) => navigate(stayFiltersHref(basePath, filters, changes));

  function toggle(list: string[], value: string) {
    return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
  }

  return (
    <div className="divide-y divide-line">
      {showLocation && (
        <Section title="Destination">
          <LocationInput key={filters.location} value={filters.location} onCommit={(location) => apply({ location })} />
        </Section>
      )}

      <Section title="Your dates">
        <p className="-mt-1 mb-3 text-xs text-charcoal/60">Added to your enquiry. Dates don&apos;t filter stays.</p>
        <DatesInput
          key={`${filters.checkin}-${filters.checkout}`}
          checkin={filters.checkin}
          checkout={filters.checkout}
          onCommit={(checkin, checkout) => apply({ checkin, checkout })}
        />
      </Section>

      <Section title="Guests">
        <div className="flex items-center justify-between">
          <span className="text-sm text-charcoal/70">{filters.guests ? `${filters.guests} or more` : "Any number"}</span>
          <div className="flex items-center gap-3">
            <StepButton
              label="Fewer guests"
              disabled={!filters.guests}
              onClick={() => apply({ guests: filters.guests && filters.guests > 1 ? filters.guests - 1 : null })}
            >
              <Minus className="size-4" aria-hidden />
            </StepButton>
            <span className="w-6 text-center font-semibold tabular-nums">{filters.guests ?? "–"}</span>
            <StepButton
              label="More guests"
              disabled={(filters.guests ?? 0) >= 30}
              onClick={() => apply({ guests: (filters.guests ?? 0) + 1 })}
            >
              <Plus className="size-4" aria-hidden />
            </StepButton>
          </div>
        </div>
      </Section>

      <Section title="Price per night">
        <PriceRange
          key={`${filters.minPrice}-${filters.maxPrice}`}
          min={filters.minPrice}
          max={filters.maxPrice}
          onCommit={(minPrice, maxPrice) => apply({ minPrice, maxPrice })}
        />
      </Section>

      <Section title="Property type">
        <div className="space-y-2.5">
          {PROPERTY_TYPES.map((t) => (
            <Checkbox
              key={t.slug}
              label={t.label}
              checked={filters.types.includes(t.slug)}
              onChange={() => apply({ types: toggle(filters.types, t.slug) })}
            />
          ))}
        </div>
      </Section>

      <Section title="Amenities">
        <div className="space-y-2.5">
          {AMENITY_FILTERS.map((a) => (
            <Checkbox
              key={a.slug}
              label={a.label}
              checked={filters.amenities.includes(a.slug)}
              onChange={() => apply({ amenities: toggle(filters.amenities, a.slug) })}
            />
          ))}
        </div>
      </Section>

      {reviewsConfig.show && (
      <Section title="Guest rating">
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Minimum guest rating">
          {[null, ...RATING_OPTIONS].map((value) => {
            const selected = filters.minRating === value;
            return (
              <button
                key={value ?? "any"}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => apply({ minRating: value })}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                  selected ? "border-ocean bg-ocean text-white" : "border-line text-charcoal hover:border-ocean",
                )}
              >
                {value === null ? (
                  "Any"
                ) : (
                  <>
                    <Star className={cn("size-3.5", selected ? "fill-white" : "fill-sunshine text-sunshine")} aria-hidden />
                    {value}+
                  </>
                )}
              </button>
            );
          })}
        </div>
      </Section>
      )}
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="py-5 first:pt-0">
      <legend className="mb-3 font-heading text-sm font-bold text-ocean-deep">{title}</legend>
      {children}
    </fieldset>
  );
}

function StepButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-full border border-line text-ocean transition-colors hover:border-ocean disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}

export function Checkbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-charcoal">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-4.5 cursor-pointer rounded accent-ocean"
      />
      {label}
    </label>
  );
}

function LocationInput({ value, onCommit }: { value: string; onCommit: (v: string) => void }) {
  const [text, setText] = useState(value);
  const commit = () => text.trim() !== value && onCommit(text.trim());
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        commit();
      }}
      className="relative"
    >
      <label htmlFor="filter-location" className="sr-only">
        Destination, area or property
      </label>
      <input
        id="filter-location"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={commit}
        placeholder="e.g. Goa, Lonavala"
        className="h-11 w-full rounded-xl border border-line bg-white pl-4 pr-11 text-sm focus:border-ocean focus:outline-none"
      />
      <button
        type="submit"
        className="absolute right-1 top-1 flex size-9 items-center justify-center rounded-lg text-ocean hover:bg-surface"
      >
        <Search className="size-4" aria-hidden />
        <span className="sr-only">Search destination</span>
      </button>
    </form>
  );
}

function DatesInput({
  checkin,
  checkout,
  onCommit,
}: {
  checkin: string | null;
  checkout: string | null;
  onCommit: (checkin: string | null, checkout: string | null) => void;
}) {
  const today = useToday();
  const [start, setStart] = useState(checkin ?? "");
  const [end, setEnd] = useState(checkout ?? "");

  function update(nextStart: string, nextEnd: string) {
    setStart(nextStart);
    setEnd(nextEnd);
    if (nextStart && nextEnd && nextEnd > nextStart) onCommit(nextStart, nextEnd);
    if (!nextStart && !nextEnd && (checkin || checkout)) onCommit(null, null);
  }

  const field = "h-11 w-full rounded-xl border border-line bg-white px-3 text-sm focus:border-ocean focus:outline-none";
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
        <label className="text-xs font-medium text-charcoal/70">
          Check-in
          <input
            type="date"
            value={start}
            min={today}
            onChange={(e) => {
              const s = e.target.value;
              update(s, s && (!end || end <= s) ? addDays(s, 1) : end);
            }}
            className={cn(field, "mt-1")}
          />
        </label>
        <label className="text-xs font-medium text-charcoal/70">
          Check-out
          <input
            type="date"
            value={end}
            min={start ? addDays(start, 1) : today}
            onChange={(e) => update(start, e.target.value)}
            className={cn(field, "mt-1")}
          />
        </label>
      </div>
      {(start || end) && (
        <button type="button" onClick={() => update("", "")} className="text-sm font-medium text-ocean hover:underline">
          Clear dates
        </button>
      )}
    </div>
  );
}

type PriceBounds = { min: number; max: number; step: number };

/** Two-thumb price slider. Commits when the thumb is released (pointer, key or blur). */
export function PriceRange({
  min,
  max,
  onCommit,
  bounds = PRICE_BOUNDS,
  unitLabel = "per night",
}: {
  min: number | null;
  max: number | null;
  onCommit: (min: number | null, max: number | null) => void;
  bounds?: PriceBounds;
  /** Used in the slider labels, e.g. "Maximum price per night" */
  unitLabel?: string;
}) {
  const PRICE_BOUNDS = bounds;
  const [low, setLow] = useState(min ?? PRICE_BOUNDS.min);
  const [high, setHigh] = useState(max ?? PRICE_BOUNDS.max);
  function commit() {
    const nextMin = low <= PRICE_BOUNDS.min ? null : low;
    const nextMax = high >= PRICE_BOUNDS.max ? null : high;
    if (nextMin !== min || nextMax !== max) onCommit(nextMin, nextMax);
  }

  const span = PRICE_BOUNDS.max - PRICE_BOUNDS.min;
  const left = ((low - PRICE_BOUNDS.min) / span) * 100;
  const right = ((high - PRICE_BOUNDS.min) / span) * 100;
  const thumb =
    "pointer-events-none absolute inset-0 h-1.5 w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-ocean [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-ocean [&::-webkit-slider-thumb]:shadow";

  return (
    <div>
      <p className="mb-4 text-sm font-semibold text-charcoal">
        {formatINR(low)} – {formatINR(high)}
        {high >= PRICE_BOUNDS.max ? "+" : ""}
      </p>
      <div className="relative h-1.5 rounded-full bg-line">
        <div className="absolute h-full rounded-full bg-ocean" style={{ left: `${left}%`, right: `${100 - right}%` }} />
        <input
          type="range"
          aria-label={`Minimum price ${unitLabel}`}
          min={PRICE_BOUNDS.min}
          max={PRICE_BOUNDS.max}
          step={PRICE_BOUNDS.step}
          value={low}
          onChange={(e) => setLow(Math.min(Number(e.target.value), high - PRICE_BOUNDS.step))}
          onPointerUp={commit}
          onKeyUp={commit}
          onBlur={commit}
          className={thumb}
        />
        <input
          type="range"
          aria-label={`Maximum price ${unitLabel}`}
          min={PRICE_BOUNDS.min}
          max={PRICE_BOUNDS.max}
          step={PRICE_BOUNDS.step}
          value={high}
          onChange={(e) => setHigh(Math.max(Number(e.target.value), low + PRICE_BOUNDS.step))}
          onPointerUp={commit}
          onKeyUp={commit}
          onBlur={commit}
          className={thumb}
        />
      </div>
      <div className="mt-2 flex justify-between text-xs text-charcoal/60">
        <span>{formatINR(PRICE_BOUNDS.min)}</span>
        <span>{formatINR(PRICE_BOUNDS.max)}+</span>
      </div>
    </div>
  );
}
