/**
 * Ratings and reviews on the site are SAMPLE data until real guest reviews are collected.
 *
 * - `show`: set to false at launch to hide every star rating, review and testimonial across the site.
 * - `isSample`: while true, review sections carry a visible "Sample reviews" label.
 */
export const reviewsConfig = {
  show: true,
  isSample: true,
} as const;

export const SAMPLE_REVIEWS_LABEL = "Sample reviews, shown for demonstration";
