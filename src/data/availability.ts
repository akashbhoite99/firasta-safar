import type { BlockedDateRange } from "./types";

/**
 * SAMPLE availability: made-up booked periods so date filtering can be demonstrated.
 * Replace with real bookings and owner-blocked dates from Supabase.
 */
export const blockedDates: BlockedDateRange[] = [
  // Christmas and New Year are busy everywhere
  { propertyId: "prop-001", start: "2026-12-24", end: "2026-12-28" },
  { propertyId: "prop-001", start: "2027-01-09", end: "2027-01-11" },
  { propertyId: "prop-002", start: "2026-12-30", end: "2027-01-02" },
  { propertyId: "prop-002", start: "2027-01-23", end: "2027-01-26" },
  { propertyId: "prop-003", start: "2026-12-19", end: "2026-12-21" },
  { propertyId: "prop-003", start: "2026-12-31", end: "2027-01-02" },
  { propertyId: "prop-004", start: "2026-12-25", end: "2026-12-27" },
  { propertyId: "prop-005", start: "2026-12-20", end: "2026-12-23" },
  { propertyId: "prop-005", start: "2026-12-29", end: "2027-01-03" },
  { propertyId: "prop-006", start: "2027-01-16", end: "2027-01-18" },
  { propertyId: "prop-007", start: "2026-12-18", end: "2027-01-04" },
  { propertyId: "prop-008", start: "2026-12-28", end: "2027-01-01" },
  { propertyId: "prop-008", start: "2027-02-12", end: "2027-02-15" },
  { propertyId: "prop-009", start: "2026-12-24", end: "2026-12-26" },
  { propertyId: "prop-010", start: "2027-01-01", end: "2027-01-05" },
  { propertyId: "prop-011", start: "2026-12-22", end: "2026-12-27" },
  { propertyId: "prop-011", start: "2027-02-13", end: "2027-02-15" },
  { propertyId: "prop-012", start: "2026-12-31", end: "2027-01-02" },
  { propertyId: "prop-013", start: "2026-12-26", end: "2026-12-30" },
  { propertyId: "prop-013", start: "2027-01-24", end: "2027-01-27" },
];
