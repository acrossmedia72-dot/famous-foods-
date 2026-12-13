/** Every event the site may send to /api/collect (anything else is rejected server-side). */
export const EVENT_NAMES = [
  "page_view", "page_leave", "view_item", "view_item_list", "select_item", "quick_view",
  "add_to_cart", "remove_from_cart", "update_cart_qty", "view_cart", "add_to_wishlist",
  "search", "apply_coupon", "begin_checkout", "add_shipping_info", "add_payment_info",
  "purchase", "payment_failed", "whatsapp_click", "generate_lead", "notify_back_in_stock",
  "popup_view", "popup_convert", "pincode_check",
] as const;
export type EventName = (typeof EVENT_NAMES)[number];
export const isEventName = (n: unknown): n is EventName => typeof n === "string" && (EVENT_NAMES as readonly string[]).includes(n);

/** Keys that must never leave the browser in analytics payloads. */
export const PII_KEYS = ["name", "phone", "mobile", "email", "address", "house", "street", "landmark", "customer", "whatsapp", "contact", "pincode_full", "gift_message", "note"];
