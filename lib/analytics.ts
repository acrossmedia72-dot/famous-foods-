"use client";
type Params = Record<string, unknown>;
declare global {
  interface Window { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void; dataLayer?: unknown[] }
}
const fbMap: Record<string, string> = { view_item: "ViewContent", add_to_cart: "AddToCart", begin_checkout: "InitiateCheckout", purchase: "Purchase", add_to_wishlist: "AddToWishlist", generate_lead: "Lead" };
/** GA4 + Meta Pixel e-commerce events. No-ops until IDs are set and consent is given. */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", event, { currency: "INR", ...params });
    if (fbMap[event]) window.fbq?.("track", fbMap[event], { currency: "INR", value: params.value, content_ids: params.items ? (params.items as { item_id: string }[]).map((i) => i.item_id) : undefined });
  } catch {}
}
