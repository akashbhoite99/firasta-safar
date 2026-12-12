/**
 * Site-wide stay policies. A property can override the times in `property-details.ts`.
 * The owner hasn't supplied a cancellation policy yet, so the wording stays neutral.
 */
export const stayPolicies = {
  checkInTime: "2 pm",
  checkOutTime: "11 am",
  cancellation: "Ask us about the cancellation policy for this stay. We'll confirm it with your quote.",
  idNote: "Every adult guest needs a valid government photo ID at check-in.",
} as const;
