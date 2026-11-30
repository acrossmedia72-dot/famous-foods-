import { NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/lib/server/razorpay";
import { confirmPaidOrder } from "@/lib/server/confirm";

export const maxDuration = 30;

/**
 * Razorpay webhook (event: payment.captured). Ensures the order reaches WhatsApp even if the
 * customer closes the browser right after paying. Idempotent via the order's `ff_notified` note.
 */
export async function POST(req: Request) {
  const raw = await req.text();
  if (!verifyWebhookSignature(raw, req.headers.get("x-razorpay-signature"))) return NextResponse.json({ ok: false }, { status: 401 });
  try {
    const evt = JSON.parse(raw);
    if (evt.event !== "payment.captured") return NextResponse.json({ ok: true, ignored: evt.event });
    const p = evt.payload?.payment?.entity;
    if (!p?.order_id) return NextResponse.json({ ok: true, ignored: "no order" });
    // Give the browser's /api/verify-payment a head start so the two paths rarely race.
    await new Promise((r) => setTimeout(r, 8000));
    await confirmPaidOrder(p.order_id, p.id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[webhook]", e);
    return NextResponse.json({ ok: false }, { status: 500 }); // Razorpay retries
  }
}
