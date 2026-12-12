"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { CalendarDays, MapPin, Minus, Plus, Search, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const MAX_ADULTS = 20;
const MAX_CHILDREN = 10;

function toISODate(date: Date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

const noSubscribe = () => () => {};

/**
 * Today's date (YYYY-MM-DD), read only in the browser.
 * On the server it is undefined, so the prerendered page never bakes in a stale date.
 */
function useToday() {
  return useSyncExternalStore(
    noSubscribe,
    () => toISODate(new Date()),
    () => undefined,
  );
}

export function SearchBar({ destinations }: { destinations: string[] }) {
  const router = useRouter();
  const listId = useId();
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const today = useToday();
  const [error, setError] = useState("");

  function onCheckInChange(value: string) {
    setCheckIn(value);
    setError("");
    if (value && (!checkOut || checkOut <= value)) setCheckOut(addDays(value, 1));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (Boolean(checkIn) !== Boolean(checkOut)) {
      setError("Please choose both check-in and check-out dates, or leave both empty.");
      return;
    }
    if (checkIn && today && checkIn < today) {
      setError("Check-in can't be in the past.");
      return;
    }
    if (checkIn && checkOut <= checkIn) {
      setError("Check-out must be at least one night after check-in.");
      return;
    }
    const params = new URLSearchParams();
    if (location.trim()) params.set("location", location.trim());
    if (checkIn) params.set("checkin", checkIn);
    if (checkOut) params.set("checkout", checkOut);
    params.set("guests", String(adults + children));
    params.set("adults", String(adults));
    if (children) params.set("children", String(children));
    router.push(`/stays?${params.toString()}`);
  }

  const guestLabel = `${adults + children} guest${adults + children === 1 ? "" : "s"}`;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Search stays"
      className="w-full rounded-3xl bg-white p-2 text-charcoal shadow-float lg:rounded-full"
    >
      <div className="grid gap-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto] lg:items-center lg:gap-0">
        <Field icon={<MapPin className="size-5" aria-hidden />} label="Where" htmlFor="search-location">
          <input
            id="search-location"
            list={listId}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Where are you going?"
            autoComplete="off"
            className="w-full bg-transparent text-sm font-medium placeholder:font-normal placeholder:text-charcoal/50 focus:outline-none"
          />
          <datalist id={listId}>
            {destinations.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </Field>

        <Field icon={<CalendarDays className="size-5" aria-hidden />} label="Check-in" htmlFor="search-checkin" divider>
          <input
            id="search-checkin"
            type="date"
            value={checkIn}
            min={today}
            onChange={(e) => onCheckInChange(e.target.value)}
            className={cn("w-full bg-transparent text-sm font-medium focus:outline-none", !checkIn && "text-charcoal/50")}
          />
        </Field>

        <Field icon={<CalendarDays className="size-5" aria-hidden />} label="Check-out" htmlFor="search-checkout" divider>
          <input
            id="search-checkout"
            type="date"
            value={checkOut}
            min={checkIn ? addDays(checkIn, 1) : today}
            onChange={(e) => {
              setCheckOut(e.target.value);
              setError("");
            }}
            className={cn("w-full bg-transparent text-sm font-medium focus:outline-none", !checkOut && "text-charcoal/50")}
          />
        </Field>

        <GuestPicker
          label={guestLabel}
          adults={adults}
          childCount={children}
          onAdults={setAdults}
          onChildren={setChildren}
        />

        <button
          type="submit"
          className="mt-1 inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-adventure px-7 text-base font-semibold text-white shadow-sm transition-colors hover:bg-adventure-dark focus-visible:outline-adventure lg:mt-0 lg:rounded-full"
        >
          <Search className="size-5" aria-hidden />
          <span>Search</span>
        </button>
      </div>

      {error && (
        <p role="alert" className="px-5 pb-2 pt-2 text-sm font-medium text-adventure lg:pt-3">
          {error}
        </p>
      )}
    </form>
  );
}

function Field({
  icon,
  label,
  htmlFor,
  divider,
  children,
}: {
  icon: ReactNode;
  label: string;
  htmlFor: string;
  divider?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors focus-within:bg-surface hover:bg-surface lg:rounded-full lg:px-5",
        divider && "lg:before:absolute lg:before:left-0 lg:before:top-1/4 lg:before:h-1/2 lg:before:w-px lg:before:bg-line",
      )}
    >
      <span className="text-ocean">{icon}</span>
      <div className="min-w-0 flex-1">
        <label htmlFor={htmlFor} className="block text-xs font-semibold uppercase tracking-wider text-ocean-deep">
          {label}
        </label>
        {children}
      </div>
    </div>
  );
}

function GuestPicker({
  label,
  adults,
  childCount,
  onAdults,
  onChildren,
}: {
  label: string;
  adults: number;
  childCount: number;
  onAdults: (n: number) => void;
  onChildren: (n: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative lg:before:absolute lg:before:left-0 lg:before:top-1/4 lg:before:h-1/2 lg:before:w-px lg:before:bg-line"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors hover:bg-surface lg:rounded-full lg:px-5"
      >
        <Users className="size-5 text-ocean" aria-hidden />
        <span>
          <span className="block text-xs font-semibold uppercase tracking-wider text-ocean-deep">Guests</span>
          <span className="block text-sm font-medium">{label}</span>
        </span>
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute left-0 right-0 top-full z-20 mt-2 rounded-2xl bg-white p-5 shadow-card-hover ring-1 ring-line lg:left-auto lg:w-80"
        >
          <Counter label="Adults" hint="Ages 13 or above" value={adults} min={1} max={MAX_ADULTS} onChange={onAdults} />
          <div className="my-4 border-t border-line" />
          <Counter label="Children" hint="Ages 2–12" value={childCount} min={0} max={MAX_CHILDREN} onChange={onChildren} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-5 w-full rounded-full bg-ocean py-2.5 text-sm font-semibold text-white hover:bg-ocean-dark"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}

function Counter({
  label,
  hint,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  const btn =
    "flex size-9 items-center justify-center rounded-full border border-line text-ocean transition-colors hover:border-ocean disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="font-semibold">{label}</p>
        <p className="text-sm text-charcoal/60">{hint}</p>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min}>
          <Minus className="size-4" aria-hidden />
          <span className="sr-only">Fewer {label.toLowerCase()}</span>
        </button>
        <span className="w-6 text-center font-semibold tabular-nums" aria-live="polite">
          {value}
        </span>
        <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max}>
          <Plus className="size-4" aria-hidden />
          <span className="sr-only">More {label.toLowerCase()}</span>
        </button>
      </div>
    </div>
  );
}
