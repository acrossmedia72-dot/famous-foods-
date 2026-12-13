import { NextResponse, after } from "next/server";
import { dbEnabled, safeQuery } from "@/lib/server/db";
import { rateLimit, clientIp } from "@/lib/server/ratelimit";

const TYPES = ["wholesale", "contact", "newsletter", "back_in_stock"];
const s = (v: unknown, n = 200) => (typeof v === "string" && v.trim() ? v.trim().slice(0, n) : null);

/** Stores form leads for the dashboard. Web3Forms email delivery is unchanged and separate. */
export async function POST(req: Request) {
  if (!dbEnabled()) return NextResponse.json({ ok: true });
  if (!rateLimit("lead:" + clientIp(req.headers), 10, 10 * 60_000)) return NextResponse.json({ ok: false }, { status: 429 });
  const text = await req.text();
  if (text.length > 8192) return NextResponse.json({ ok: false }, { status: 413 });
  let b: Record<string, unknown>;
  try { b = JSON.parse(text); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (!TYPES.includes(b.type as string) || b.botcheck) return NextResponse.json({ ok: false }, { status: 400 });
  const data = b.data && typeof b.data === "object" ? JSON.stringify(b.data).slice(0, 4000) : null;
  after(() => safeQuery(`INSERT INTO leads (type, name, phone, email, business, city, data) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
    [b.type, s(b.name, 100), s(b.phone, 20), s(b.email, 120), s(b.business, 120), s(b.city, 80), data && data.length < 4000 ? data : null]));
  return NextResponse.json({ ok: true });
}
