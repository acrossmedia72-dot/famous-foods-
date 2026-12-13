import "server-only";
import { rzp } from "./razorpay";
import { summaryFromNotes } from "./order";
import { notifyOrder } from "./notify";
import type { OrderSummary } from "@/lib/types";
import { recordOrder } from "./orders";

/**
 * Confirms a Razorpay payment against the server-created order and notifies the owner exactly once.
 * Idempotency without a database: an `ff_notified` flag is written back to the Razorpay order's notes.
 */
export async function confirmPaidOrder(razorpayOrderId: string, paymentId: string): Promise<OrderSummary> {
  const client = rzp();
  const [order, payment] = await Promise.all([client.orders.fetch(razorpayOrderId), client.payments.fetch(paymentId)]);
  if (payment.order_id !== order.id) throw new Error("Payment does not belong to this order");
  if (!["captured", "authorized"].includes(payment.status)) throw new Error(`Payment not successful (${payment.status})`);
  if (Number(payment.amount) !== Number(order.amount)) throw new Error("Amount mismatch");
  const notes = (order.notes || {}) as Record<string, string>;
  const summary = summaryFromNotes(notes, "razorpay", Number(order.amount) / 100, payment.id);
  if (notes.ff_notified !== "1") {
    const r = await notifyOrder(summary);
    if (r.whatsapp) await client.orders.edit(order.id, { notes: { ...notes, ff_notified: "1" } });
  }
  // Idempotent upsert on order_id (verify-payment and the webhook may both get here).
  await recordOrder(summary, "paid", { razorpay_order_id: order.id, razorpay_payment_id: payment.id });
  return summary;
}
