import "server-only";
import { safeQuery } from "./db";
import { paymentMode } from "./env";
import type { OrderSummary } from "@/lib/types";

export type OrderStatus = "pending" | "paid" | "failed" | "cod" | "demo" | "cancelled" | "shipped" | "delivered";
export type Track = { visitor_id?: string; session_id?: string; utm_source?: string };

const s = (v: unknown, n = 64) => (typeof v === "string" && v ? v.slice(0, n) : null);
export function sanitizeTrack(t: unknown): Track {
  const o = (t && typeof t === "object" ? t : {}) as Record<string, unknown>;
  return { visitor_id: s(o.visitor_id) ?? undefined, session_id: s(o.session_id) ?? undefined, utm_source: s(o.utm_source, 100) ?? undefined };
}

/** "razorpay_test" marks orders taken with test keys so the dashboard can hide them. */
export const paymentLabel = (p: OrderSummary["payment"]) => (p === "razorpay" && paymentMode() === "test" ? "razorpay_test" : p);

/**
 * Upsert an order row. Never throws — the checkout must not depend on the database.
 * Paid/cod rows win over pending; shipped/delivered (set by the owner) are never overwritten.
 */
export async function recordOrder(o: OrderSummary, status: OrderStatus, extra: Track & { razorpay_order_id?: string; razorpay_payment_id?: string } = {}) {
  const c = o.customer;
  await safeQuery(
    `INSERT INTO orders (order_id, status, payment, total, subtotal, discount, delivery, cod_fee, gift_wrap_fee, coupon, customer_name, phone, email, city, state, pincode, items, visitor_id, session_id, utm_source, razorpay_order_id, razorpay_payment_id)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22)
     ON CONFLICT (order_id) DO UPDATE SET
       status = CASE WHEN orders.status IN ('shipped','delivered') THEN orders.status ELSE EXCLUDED.status END,
       updated_at = now(),
       total = EXCLUDED.total,
       razorpay_payment_id = COALESCE(EXCLUDED.razorpay_payment_id, orders.razorpay_payment_id),
       razorpay_order_id = COALESCE(EXCLUDED.razorpay_order_id, orders.razorpay_order_id),
       visitor_id = COALESCE(orders.visitor_id, EXCLUDED.visitor_id),
       session_id = COALESCE(orders.session_id, EXCLUDED.session_id),
       utm_source = COALESCE(orders.utm_source, EXCLUDED.utm_source)`,
    [o.orderId, status, paymentLabel(o.payment), o.total, o.subtotal, o.discount, o.delivery, o.codFee, o.giftWrapFee, o.coupon || null, c.name, c.phone, c.email || null, c.city, c.state, c.pincode,
      JSON.stringify(o.lines.map((l) => ({ id: l.id, name: l.name, size: l.size, qty: l.qty, unit: l.unit, total: l.total, picks: l.picks }))),
      extra.visitor_id || null, extra.session_id || null, extra.utm_source || null, extra.razorpay_order_id || null, extra.razorpay_payment_id || null],
  );
}

/** Customer closed the Razorpay modal or the payment failed: only a still-pending order changes. */
export async function markOrderUnpaid(orderId: string, razorpayOrderId: string, status: "failed" | "cancelled") {
  await safeQuery(`UPDATE orders SET status = $3, updated_at = now() WHERE order_id = $1 AND razorpay_order_id = $2 AND status = 'pending'`, [orderId, razorpayOrderId, status]);
}
