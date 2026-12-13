import { NextResponse } from "next/server";
import { markOrderUnpaid } from "@/lib/server/orders";
import { rateLimit, clientIp } from "@/lib/server/ratelimit";

/** Browser reports a failed or dismissed Razorpay payment. Only a pending order is changed, and only when both ids match. */
export async function POST(req: Request) {
  if (!rateLimit("ostatus:" + clientIp(req.headers), 20, 60_000)) return NextResponse.json({ ok: false }, { status: 429 });
  try {
    const b = await req.json();
    const id = typeof b.orderId === "string" ? b.orderId.slice(0, 40) : "";
    const rzpId = typeof b.razorpayOrderId === "string" ? b.razorpayOrderId.slice(0, 40) : "";
    const status = b.status === "cancelled" ? "cancelled" : "failed";
    if (id && rzpId) await markOrderUnpaid(id, rzpId, status);
  } catch {}
  return NextResponse.json({ ok: true });
}
