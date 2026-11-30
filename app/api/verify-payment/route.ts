import { NextResponse } from "next/server";
import { verifyPaymentSignature } from "@/lib/server/razorpay";
import { confirmPaidOrder } from "@/lib/server/confirm";

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();
    // 1) The signature proves Razorpay produced this success callback — a fake callback fails here.
    if (!verifyPaymentSignature(String(razorpay_order_id || ""), String(razorpay_payment_id || ""), String(razorpay_signature || ""))) {
      return NextResponse.json({ ok: false, error: "Payment could not be verified." }, { status: 400 });
    }
    // 2) Re-fetch order + payment from Razorpay, check status/amount, then notify once.
    const summary = await confirmPaidOrder(razorpay_order_id, razorpay_payment_id);
    return NextResponse.json({ ok: true, summary });
  } catch (e) {
    console.error("[verify-payment]", e);
    return NextResponse.json({ ok: false, error: "Payment could not be verified." }, { status: 400 });
  }
}
