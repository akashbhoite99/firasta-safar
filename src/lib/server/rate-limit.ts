import "server-only";
import { createHmac } from "node:crypto";
import type { LeadEnv } from "./env";
import { countLeadsSince } from "./leads";

/** At most 5 enquiries per 10 minutes from one network, and 3 per hour for one phone number */
const LIMITS = [
  { column: "ip_hash", max: 5, windowMs: 10 * 60_000 },
  { column: "phone", max: 3, windowMs: 60 * 60_000 },
] as const;

/**
 * One-way keyed hash (HMAC-SHA-256 with the RATE_LIMIT_SALT secret), so raw IP addresses are never stored
 * and the hashes can't be reversed by guessing IPs without the secret. Returns null when either is missing.
 */
export function hashIp(ip: string | null, salt: string | null) {
  return ip && salt ? createHmac("sha256", salt).update(ip).digest("hex") : null;
}

/**
 * true when the sender has hit a limit. Counts come from the leads table, so the limit holds across
 * server restarts and multiple servers. If the check itself fails, the lead is let through rather
 * than lost.
 */
export async function isRateLimited(env: LeadEnv, ipHash: string | null, phone: string) {
  try {
    for (const { column, max, windowMs } of LIMITS) {
      const value = column === "ip_hash" ? ipHash : phone;
      if (!value) continue;
      const count = await countLeadsSince(env, column, value, new Date(Date.now() - windowMs));
      if (count >= max) return true;
    }
  } catch (error) {
    console.error("[leads] Rate-limit check failed; allowing the enquiry.", error instanceof Error ? error.message : error);
  }
  return false;
}
