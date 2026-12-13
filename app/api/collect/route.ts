import { after } from "next/server";
import { isEventName, PII_KEYS } from "@/lib/events";
import { dbEnabled, safeQuery } from "@/lib/server/db";
import { rateLimit, clientIp } from "@/lib/server/ratelimit";
import { BOT_RE, parseUA, geo } from "@/lib/server/ua";

export const runtime = "nodejs";
const MAX = 4096;
const str = (v: unknown, n = 300) => (typeof v === "string" && v ? v.slice(0, n) : null);

export async function POST(req: Request) {
  const ok = new Response(null, { status: 204 });
  if (!dbEnabled()) return ok; // no database → silently do nothing
  const ua = req.headers.get("user-agent") || "";
  if (!ua || BOT_RE.test(ua)) return ok;
  if (!rateLimit("collect:" + clientIp(req.headers), 120, 60_000)) return new Response(null, { status: 429 });

  const text = await req.text();
  if (text.length > MAX) return new Response(null, { status: 413 });
  let b: Record<string, unknown>;
  try { b = JSON.parse(text); } catch { return new Response(null, { status: 400 }); }
  if (!b || !isEventName(b.name)) return new Response(null, { status: 400 });
  const path = str(b.path, 500);
  if (path?.startsWith("/admin")) return ok;

  const props: Record<string, unknown> = {};
  if (b.props && typeof b.props === "object") for (const [k, v] of Object.entries(b.props as object)) if (!PII_KEYS.includes(k.toLowerCase())) props[k] = v;
  const { device, browser, os } = parseUA(ua);
  const { country, region, city } = geo(req.headers);
  const value = typeof b.value === "number" && isFinite(b.value) ? b.value : null;

  after(() =>
    safeQuery(
      `INSERT INTO events (name, visitor_id, session_id, path, referrer, utm_source, utm_medium, utm_campaign, device, browser, os, country, region, city, product_id, value, props)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)`,
      [b.name, str(b.visitor_id, 64), str(b.session_id, 64), path, str(b.referrer, 500), str(b.utm_source, 100), str(b.utm_medium, 100), str(b.utm_campaign, 100), device, browser, os, country, region, city, str(b.product_id, 100), value, JSON.stringify(props)],
    ),
  );
  return ok;
}
