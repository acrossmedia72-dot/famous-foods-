import { NextResponse, after } from "next/server";
import { paymentMode } from "@/lib/server/env";
import { rzp } from "@/lib/server/razorpay";
import { UserError, buildNotes, priceOrder, sanitizeCustomer, sanitizeItems } from "@/lib/server/order";
import { newOrderId } from "@/lib/orderId";
import { deliveryEstimate, genericEta } from "@/lib/delivery";
import type { OrderSummary } from "@/lib/types";
import { recordOrder, sanitizeTrack } from "@/lib/server/orders";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const items = sanitizeItems(body.items);
    const customer = sanitizeCustomer(body.customer);
    const coupon = typeof body.coupon === "string" ? body.coupon.slice(0, 30) : undefined;
    const t = priceOrder(items, coupon, customer);
    const ffId = newOrderId();
    const mode = paymentMode();
    const trk = sanitizeTrack(body.track);

    if (mode === "demo") {
      // No keys configured: simulate so the site can be previewed. Nothing is charged or sent.
      const summary: OrderSummary = { orderId: ffId, lines: t.lines, subtotal: t.subtotal, discount: t.discount, delivery: t.delivery, codFee: 0, giftWrapFee: t.giftWrapFee, total: t.total, coupon: t.coupon?.code, customer, payment: "demo", eta: deliveryEstimate(customer.pincode)?.text || genericEta(), createdAt: new Date().toISOString() };
      after(() => recordOrder(summary, "demo", trk));
      return NextResponse.json({ mode, summary });
    }

    const order = await rzp().orders.create({ amount: Math.round(t.total * 100), currency: "INR", receipt: ffId, notes: buildNotes(ffId, items, customer, coupon, t) });
    const pending: OrderSummary = { orderId: ffId, lines: t.lines, subtotal: t.subtotal, discount: t.discount, delivery: t.delivery, codFee: 0, giftWrapFee: t.giftWrapFee, total: t.total, coupon: t.coupon?.code, customer, payment: "razorpay", eta: "", createdAt: new Date().toISOString() };
    after(() => recordOrder(pending, "pending", { ...trk, razorpay_order_id: order.id }));
    return NextResponse.json({ mode, keyId: process.env.RAZORPAY_KEY_ID, razorpayOrderId: order.id, amount: order.amount, ffId, couponApplied: t.coupon?.code || null, total: t.total });
  } catch (e) {
    console.error("[create-order]", e);
    return NextResponse.json({ error: e instanceof UserError ? e.message : "Payments are temporarily unavailable. Please try again or WhatsApp us." }, { status: e instanceof UserError ? 400 : 502 });
  }
}
