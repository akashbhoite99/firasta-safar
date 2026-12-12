/**
 * Site-wide stay policies. A property can override the times in `property-details.ts`.
 * Cancellation and payment policies are not shown until the owner supplies them.
 */
export const stayPolicies = {
  checkInTime: "2 pm",
  checkOutTime: "11 am",
  idNote: "Every adult guest needs a valid government photo ID at check-in.",
} as const;
