import { NextResponse, after } from "next/server";
import { siteConfig } from "@/site.config";
import { UserError, priceOrder, sanitizeCustomer, sanitizeItems } from "@/lib/server/order";
import { notifyOrder } from "@/lib/server/notify";
import { newOrderId } from "@/lib/orderId";
import { deliveryEstimate, genericEta } from "@/lib/delivery";
import type { OrderSummary } from "@/lib/types";
import { recordOrder, sanitizeTrack } from "@/lib/server/orders";

export async function POST(req: Request) {
  if (!siteConfig.codEnabled) return NextResponse.json({ error: "Cash on Delivery is not available." }, { status: 403 });
  try {
    const body = await req.json();
    if (body.botcheck) return NextResponse.json({ error: "Rejected" }, { status: 400 });
    const items = sanitizeItems(body.items);
    const customer = sanitizeCustomer(body.customer);
    const t = priceOrder(items, typeof body.coupon === "string" ? body.coupon : undefined, customer, true);
    const summary: OrderSummary = { orderId: newOrderId(), lines: t.lines, subtotal: t.subtotal, discount: t.discount, delivery: t.delivery, codFee: t.codFee, giftWrapFee: t.giftWrapFee, total: t.total, coupon: t.coupon?.code, customer, payment: "cod", eta: deliveryEstimate(customer.pincode)?.text || genericEta(), createdAt: new Date().toISOString() };
    await notifyOrder(summary);
    const trk = sanitizeTrack(body.track);
    after(() => recordOrder(summary, "cod", trk));
    return NextResponse.json({ ok: true, summary });
  } catch (e) {
    console.error("[cod-order]", e);
    return NextResponse.json({ error: e instanceof UserError ? e.message : "Could not place order. Please WhatsApp us." }, { status: e instanceof UserError ? 400 : 502 });
  }
}
