import "server-only";

/**
 * Server-only settings for lead collection, read from environment variables (.env.local locally,
 * the host's settings in production). None of these use the NEXT_PUBLIC_ prefix, so they never reach
 * the browser. Values are never logged.
 */
const NAMES = [
  "SUPABASE_URL",
  "SUPABASE_SERVICE_ROLE_KEY",
  "RESEND_API_KEY",
  "ENQUIRY_TO_EMAIL",
  "RATE_LIMIT_SALT",
] as const;

export type LeadEnv = {
  supabaseUrl: string;
  serviceRoleKey: string;
  resendApiKey: string | null;
  /** One inbox, or several separated by commas */
  enquiryToEmail: string | null;
  /** Secret mixed into IP hashes; without it, IPs aren't stored and only the per-phone limit applies */
  rateLimitSalt: string | null;
};

/** null (and a warning naming the missing variables) when the database settings are missing */
export function getLeadEnv(): LeadEnv | null {
  const read = (name: (typeof NAMES)[number]) => process.env[name]?.trim() || null;
  const missing = NAMES.filter((name) => !read(name));
  if (missing.length) console.warn(`[leads] Missing environment variables: ${missing.join(", ")}`);

  const supabaseUrl = read("SUPABASE_URL");
  const serviceRoleKey = read("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) return null;
  return {
    supabaseUrl: supabaseUrl.replace(/\/+$/, ""),
    serviceRoleKey,
    resendApiKey: read("RESEND_API_KEY"),
    enquiryToEmail: read("ENQUIRY_TO_EMAIL"),
    rateLimitSalt: read("RATE_LIMIT_SALT"),
  };
}
