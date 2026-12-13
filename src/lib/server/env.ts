import "server-only";

/**
 * Server-only settings for lead collection, read from environment variables (.env.local locally,
 * the host's settings in production). None of these use the NEXT_PUBLIC_ prefix, so they never reach
 * the browser. Values are never logged: only variable names and what is wrong with them.
 */
const NAMES = [
  "SUPABASE_URL",
  "SUPABASE_SERVICE_ROLE_KEY",
  "RESEND_API_KEY",
  "ENQUIRY_TO_EMAIL",
  "RATE_LIMIT_SALT",
] as const;

type Name = (typeof NAMES)[number];

export type LeadEnv = {
  supabaseUrl: string;
  serviceRoleKey: string;
  resendApiKey: string | null;
  /** One inbox, or several separated by commas */
  enquiryToEmail: string | null;
  /** Secret mixed into IP hashes; without it, IPs aren't stored and only the per-phone limit applies */
  rateLimitSalt: string | null;
};

/**
 * Reads a variable, forgiving the usual copy-paste slips in a host's dashboard: surrounding spaces,
 * line breaks, and quotes around the whole value (dashboards store quotes literally, unlike .env files).
 */
function read(name: Name): string | null {
  let value = process.env[name]?.trim() ?? "";
  if (value.length >= 2 && (value[0] === '"' || value[0] === "'") && value.at(-1) === value[0]) {
    value = value.slice(1, -1).trim();
  }
  return value || null;
}

/**
 * Accepts "abc.supabase.co", "https://abc.supabase.co/", or the REST URL ".../rest/v1" and returns
 * "https://abc.supabase.co". null if it isn't a usable URL.
 */
function normaliseSupabaseUrl(raw: string): string | null {
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    return url.origin;
  } catch {
    return null;
  }
}

/**
 * The leads table only accepts the secret (service role) key. A publishable or anon key is the most
 * common mix-up, so it's caught here with a clear log line instead of a vague "permission denied".
 */
function keyProblem(key: string): string | null {
  if (key.startsWith("sb_publishable_")) return "is the publishable key; use the secret key (sb_secret_…)";
  if (key.startsWith("sb_secret_")) return null;
  const parts = key.split(".");
  if (parts.length === 3 && key.startsWith("eyJ")) {
    try {
      const role = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8")).role;
      return role === "service_role" ? null : `is the "${role}" key; use the service_role or secret key`;
    } catch {
      return "looks like a JWT but can't be read; copy the key again";
    }
  }
  return "doesn't look like a Supabase secret key (sb_secret_…) or service_role key; copy it again";
}

/** null (and an error log naming the problem) when the database settings are missing or wrong */
export function getLeadEnv(): LeadEnv | null {
  const missing = NAMES.filter((name) => !read(name));
  if (missing.length) console.warn(`[leads] Missing environment variables: ${missing.join(", ")}`);

  const rawUrl = read("SUPABASE_URL");
  const serviceRoleKey = read("SUPABASE_SERVICE_ROLE_KEY");
  const supabaseUrl = rawUrl ? normaliseSupabaseUrl(rawUrl) : null;
  const problem = !rawUrl
    ? "SUPABASE_URL is not set"
    : !supabaseUrl
      ? "SUPABASE_URL is not a valid URL (expected https://<project>.supabase.co)"
      : !serviceRoleKey
        ? "SUPABASE_SERVICE_ROLE_KEY is not set"
        : keyProblem(serviceRoleKey)
          ? `SUPABASE_SERVICE_ROLE_KEY ${keyProblem(serviceRoleKey)}`
          : null;

  if (problem || !supabaseUrl || !serviceRoleKey) {
    console.error(`[leads] Can't save enquiries: ${problem}`);
    return null;
  }
  return {
    supabaseUrl,
    serviceRoleKey,
    resendApiKey: read("RESEND_API_KEY"),
    enquiryToEmail: read("ENQUIRY_TO_EMAIL"),
    rateLimitSalt: read("RATE_LIMIT_SALT"),
  };
}
