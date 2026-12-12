import "server-only";
import { siteConfig } from "@/config/site";
import type { LeadEnv } from "./env";
import type { LeadInsert } from "./leads";

const TIMEOUT_MS = 8000;

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function travelLine(lead: LeadInsert) {
  if (lead.checkin && lead.checkout) return `${lead.checkin} to ${lead.checkout}`;
  if (lead.travel_month === "flexible") return "Flexible";
  if (lead.travel_month) {
    const [y, m] = lead.travel_month.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
  }
  return "Not given";
}

/** Sends the "new lead" notification through Resend. Throws on failure; the lead is already saved by then. */
export async function sendLeadEmail(env: LeadEnv, lead: LeadInsert, leadId: string) {
  if (!env.resendApiKey || !env.enquiryToEmail) throw new Error("RESEND_API_KEY or ENQUIRY_TO_EMAIL is not set");

  const received = new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
  const digits = lead.phone.replace(/\D/g, "");
  const waNumber = digits.length === 10 ? `91${digits}` : digits;
  const rows: [string, string][] = [
    ["Enquiring about", lead.interest_label],
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email ?? "Not given"],
    [lead.checkin ? "Preferred dates" : "Travel month", travelLine(lead)],
    ["Travellers", `${lead.adults} adult(s), ${lead.children} child(ren)`],
    ["Message", lead.message || "None"],
    ["Sent from", lead.page_url],
    ["Received", `${received} IST`],
    ["Lead ID", leadId],
  ];

  const text = [
    `New enquiry from the ${siteConfig.name} website`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    `Call: tel:${lead.phone}`,
    `WhatsApp: https://wa.me/${waNumber}`,
  ].join("\n");

  const html = `
<div style="font-family:Arial,sans-serif;font-size:15px;color:#252525;max-width:560px">
  <h2 style="color:#1f5a70;margin:0 0 4px">New enquiry: ${escape(lead.interest_label)}</h2>
  <p style="margin:0 0 16px;color:#555">From the ${escape(siteConfig.name)} website</p>
  <table cellpadding="8" style="border-collapse:collapse;width:100%">
    ${rows
      .map(
        ([k, v]) =>
          `<tr><td style="border-bottom:1px solid #eee;color:#555;white-space:nowrap;vertical-align:top">${escape(k)}</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escape(v)}</td></tr>`,
      )
      .join("")}
  </table>
  <p style="margin-top:20px">
    <a href="tel:${escape(lead.phone)}" style="background:#c53925;color:#fff;padding:10px 16px;border-radius:999px;text-decoration:none;font-weight:bold">Call ${escape(lead.name)}</a>
    &nbsp;
    <a href="https://wa.me/${waNumber}" style="background:#047052;color:#fff;padding:10px 16px;border-radius:999px;text-decoration:none;font-weight:bold">WhatsApp</a>
  </p>
</div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.resendApiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: siteConfig.enquiryEmailFrom,
      to: env.enquiryToEmail.split(",").map((address) => address.trim()).filter(Boolean),
      subject: `New enquiry: ${lead.interest_label} · ${lead.name}`,
      text,
      html,
      ...(lead.email ? { reply_to: lead.email } : {}),
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Resend failed (${res.status}): ${(await res.text()).slice(0, 300)}`);
}
