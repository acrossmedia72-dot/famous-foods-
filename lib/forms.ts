"use client";
import { siteConfig } from "@/site.config";

/**
 * Sends a form to Famousfoodsin@gmail.com via Web3Forms (no backend needed).
 * Set NEXT_PUBLIC_WEB3FORMS_KEY (free at web3forms.com, created with the shop email).
 * Without a key the site runs in demo mode and resolves without sending.
 */
export type Lead = { type: "wholesale" | "contact" | "newsletter" | "back_in_stock"; name?: string; phone?: string; email?: string; business?: string; city?: string; data?: Record<string, unknown> };

/** Saves a lead to the owner's dashboard (/api/lead). Never throws; does nothing without a database. */
export function saveLead(lead: Lead) {
  try {
    fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead), keepalive: true }).catch(() => {});
  } catch {}
}

export async function sendForm(subject: string, fields: Record<string, string | boolean | string[] | undefined>, opts: { replyTo?: string; fromName?: string; botcheck?: string; lead?: Lead } = {}) {
  if (opts.botcheck) return { ok: true, demo: false }; // honeypot filled → silently drop
  if (opts.lead) saveLead(opts.lead);
  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(fields)) if (v !== undefined && v !== "") clean[k] = Array.isArray(v) ? v.join(", ") : String(v);
  if (!siteConfig.web3formsKey) {
    console.info("[demo] form not sent (no NEXT_PUBLIC_WEB3FORMS_KEY):", subject, clean);
    return { ok: true, demo: true };
  }
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: siteConfig.web3formsKey, subject, from_name: opts.fromName || "Famous Foods website", replyto: opts.replyTo, ...clean }),
  });
  const json = await res.json().catch(() => ({}));
  return { ok: res.ok && json.success !== false, demo: false };
}
export { isIndianMobile, isEmail } from "./validate";
