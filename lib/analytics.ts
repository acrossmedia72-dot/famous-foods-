"use client";
/**
 * One track() for the whole site:
 * - GA4 + Meta Pixel (only when IDs are set and cookie consent is given) — unchanged
 * - first-party: every event is also sent to POST /api/collect (sendBeacon, fetch keepalive fallback)
 * Personal data (name, phone, email, address…) is stripped before sending.
 */
import { isEventName, PII_KEYS } from "./events";

type Params = Record<string, unknown>;
declare global {
  interface Window { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void; dataLayer?: unknown[] }
}
const fbMap: Record<string, string> = { view_item: "ViewContent", add_to_cart: "AddToCart", begin_checkout: "InitiateCheckout", purchase: "Purchase", add_to_wishlist: "AddToWishlist", generate_lead: "Lead", search: "Search" };

const SESSION_MS = 30 * 60 * 1000;
type Session = { id: string; last: number; utm_source?: string; utm_medium?: string; utm_campaign?: string; referrer?: string };

const rid = () => (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/-/g, "").slice(0, 20);
const ls = { get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} } };
const ss = { get: (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch {} } };

/** visitor_id: persistent in localStorage — or sessionStorage only if cookie consent was declined. */
function visitorId(): string {
  const declined = ls.get("ff-consent") === "no";
  const store = declined ? ss : ls;
  let v = store.get("ff_vid");
  if (!v) { v = rid(); store.set("ff_vid", v); }
  return v;
}

/** session_id: new after 30 minutes of inactivity; UTM + referrer captured on the session's first page. */
function session(): Session {
  const now = Date.now();
  let s: Session | null = null;
  try { s = JSON.parse(ls.get("ff_sess") || ss.get("ff_sess") || "null"); } catch {}
  if (!s || now - s.last > SESSION_MS) {
    const u = new URL(location.href);
    const ref = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : "";
    s = { id: rid(), last: now, utm_source: u.searchParams.get("utm_source") || undefined, utm_medium: u.searchParams.get("utm_medium") || undefined, utm_campaign: u.searchParams.get("utm_campaign") || undefined, referrer: ref || undefined };
  }
  s.last = now;
  const raw = JSON.stringify(s);
  if (ls.get("ff-consent") === "no") ss.set("ff_sess", raw); else ls.set("ff_sess", raw);
  return s;
}

/** Ids the checkout sends to the server so orders can be joined to traffic. */
export function trackingIds() {
  if (typeof window === "undefined") return {};
  const s = session();
  return { visitor_id: visitorId(), session_id: s.id, utm_source: s.utm_source || (s.referrer ? new URL(s.referrer).hostname : undefined) };
}

function clean(params: Params): Params {
  const out: Params = {};
  for (const [k, v] of Object.entries(params)) {
    if (PII_KEYS.includes(k.toLowerCase())) continue;
    if (v === undefined) continue;
    out[k] = v;
  }
  return out;
}

export function track(event: string, params: Params = {}, opts: { firstPartyOnly?: boolean } = {}) {
  if (typeof window === "undefined") return;
  if (location.pathname.startsWith("/admin")) return; // never track admin visits
  if (!opts.firstPartyOnly) try {
    window.gtag?.("event", event, { currency: "INR", ...params });
    if (fbMap[event]) window.fbq?.("track", fbMap[event], { currency: "INR", value: params.value, content_ids: params.items ? (params.items as { item_id: string }[]).map((i) => i.item_id) : undefined });
  } catch {}
  if (!isEventName(event)) return;
  try {
    const s = session();
    const props = clean(params);
    const items = props.items as { item_id?: string }[] | undefined;
    const payload = {
      name: event, visitor_id: visitorId(), session_id: s.id,
      // page_leave fires after client-side navigation, so it carries the page it belongs to.
      path: event === "page_leave" && typeof props.page === "string" ? props.page : location.pathname + (event === "page_view" ? location.search.replace(/([?&])(phone|email)=[^&]*/g, "") : ""),
      referrer: s.referrer, utm_source: s.utm_source, utm_medium: s.utm_medium, utm_campaign: s.utm_campaign,
      product_id: (props.product_id as string) || (items?.length === 1 ? items[0].item_id : undefined),
      value: typeof props.value === "number" ? props.value : undefined,
      props,
    };
    const body = JSON.stringify(payload);
    if (body.length > 4000) return;
    if (navigator.sendBeacon && navigator.sendBeacon("/api/collect", new Blob([body], { type: "application/json" }))) return;
    fetch("/api/collect", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(() => {});
  } catch {}
}
