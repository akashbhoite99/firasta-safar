"use client";

import { useSyncExternalStore } from "react";

/** Local calendar date as YYYY-MM-DD */
export function toISODate(date: Date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

const noSubscribe = () => () => {};

/**
 * Today's date (YYYY-MM-DD), read only in the browser.
 * On the server it is undefined, so a prerendered page never bakes in a stale date.
 */
export function useToday() {
  return useSyncExternalStore(
    noSubscribe,
    () => toISODate(new Date()),
    () => undefined,
  );
}
