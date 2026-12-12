import "server-only";
import type { LeadEnv } from "./env";

/** One row of the Supabase "leads" table (see supabase/leads.sql) */
export type LeadInsert = {
  name: string;
  phone: string;
  email: string | null;
  interest_type: "package" | "destination" | "stay" | "general";
  interest_slug: string | null;
  interest_label: string;
  travel_month: string | null;
  checkin: string | null;
  checkout: string | null;
  adults: number;
  children: number;
  message: string;
  page_url: string;
  ip_hash: string | null;
  /** When the visitor ticked the consent box and sent the form */
  consent_at: string;
};

const TIMEOUT_MS = 8000;

/**
 * Talks to Supabase's REST API with the service role key, which only the server holds.
 * New secret keys (sb_secret_…) go in the apikey header only; legacy service_role keys are JWTs and
 * also go in the Authorization header.
 */
function headers(env: LeadEnv, extra: Record<string, string> = {}) {
  const h: Record<string, string> = { apikey: env.serviceRoleKey, "Content-Type": "application/json", ...extra };
  if (env.serviceRoleKey.startsWith("eyJ")) h.Authorization = `Bearer ${env.serviceRoleKey}`;
  return h;
}

const table = (env: LeadEnv, query = "") => `${env.supabaseUrl}/rest/v1/leads${query}`;

/** Saves a lead and returns its id. Throws if Supabase doesn't accept it. */
export async function insertLead(env: LeadEnv, lead: LeadInsert): Promise<string> {
  const res = await fetch(table(env, "?select=id"), {
    method: "POST",
    headers: headers(env, { Prefer: "return=representation" }),
    body: JSON.stringify(lead),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Supabase insert failed (${res.status}): ${(await res.text()).slice(0, 300)}`);
  const [row] = (await res.json()) as { id: string }[];
  return row.id;
}

/** Number of leads matching a column value since a given time (for rate limiting) */
export async function countLeadsSince(
  env: LeadEnv,
  column: "ip_hash" | "phone",
  value: string,
  since: Date,
): Promise<number> {
  const query = `?select=id&${column}=eq.${encodeURIComponent(value)}&created_at=gte.${encodeURIComponent(since.toISOString())}`;
  const res = await fetch(table(env, query), {
    method: "HEAD",
    headers: headers(env, { Prefer: "count=exact" }),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Supabase count failed (${res.status})`);
  // Content-Range looks like "*/3" or "0-2/3"
  const total = res.headers.get("content-range")?.split("/")[1];
  return Number(total) || 0;
}

/** Records whether the notification email went out, so a failed email can be followed up */
export async function markLeadEmail(env: LeadEnv, id: string, result: { sent: true } | { error: string }) {
  const body = "sent" in result ? { email_sent_at: new Date().toISOString(), email_error: null } : { email_error: result.error.slice(0, 500) };
  const res = await fetch(table(env, `?id=eq.${encodeURIComponent(id)}`), {
    method: "PATCH",
    headers: headers(env, { Prefer: "return=minimal" }),
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Supabase update failed (${res.status})`);
}
