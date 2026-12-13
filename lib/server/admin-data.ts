import "server-only";
import { query } from "./db";
import type { Range } from "./admin-range";

/* ---------- shared SQL fragments ---------- */
export const REVENUE_STATUSES = ["paid", "cod", "shipped", "delivered"];
/** Orders counted as real sales; with "test orders" on, demo/test-key orders count too. */
export const salesWhere = (test: boolean) => test
  ? `status IN ('paid','cod','shipped','delivered','demo')`
  : `status IN ('paid','cod','shipped','delivered') AND COALESCE(payment,'') <> 'razorpay_test'`;
export const testFilter = (test: boolean) => (test ? "TRUE" : `status <> 'demo' AND COALESCE(payment,'') <> 'razorpay_test'`);
export const purchaseEvt = (test: boolean) => (test ? "TRUE" : `COALESCE(props->>'demo','') <> 'true'`);
const RAW_SOURCE = `lower(COALESCE(NULLIF(utm_source,''), CASE WHEN COALESCE(referrer,'') = '' THEN 'direct' ELSE regexp_replace(referrer, '^https?://(www\\.)?([^/:]+).*$', '\\2') END))`;
/** Traffic source per event: utm_source, else referrer host; common networks merged (l.instagram.com → instagram). */
export const SOURCE_SQL = `(CASE
  WHEN ${RAW_SOURCE} = 'direct' THEN 'Direct'
  WHEN ${RAW_SOURCE} ~ '(^|\\.)(instagram|ig)(\\.|$)' THEN 'Instagram'
  WHEN ${RAW_SOURCE} ~ '(^|\\.)(facebook|fb)(\\.|$)' THEN 'Facebook'
  WHEN ${RAW_SOURCE} ~ '(^|\\.)google(\\.|$)' THEN 'Google'
  WHEN ${RAW_SOURCE} ~ '(^|\\.)(youtube|youtu)(\\.|$)' THEN 'YouTube'
  WHEN ${RAW_SOURCE} ~ '(whatsapp|wa\\.me)' THEN 'WhatsApp'
  WHEN ${RAW_SOURCE} ~ '(^|\\.)bing(\\.|$)' THEN 'Bing'
  ELSE ${RAW_SOURCE} END)`;
const n = (v: unknown) => Number(v || 0);

export type Kpis = { revenue: number; orders: number; aov: number; visitors: number; sessions: number; conversion: number; atcRate: number; abandoned: number; abandonedValue: number; returningPct: number };

async function kpisFor(from: Date, to: Date, test: boolean): Promise<Kpis> {
  const [o] = await query(`SELECT COALESCE(SUM(total),0) revenue, COUNT(*) orders FROM orders WHERE created_at >= $1 AND created_at < $2 AND ${salesWhere(test)}`, [from, to]);
  const [e] = await query(`SELECT COUNT(DISTINCT visitor_id) visitors, COUNT(DISTINCT session_id) sessions,
      COUNT(DISTINCT session_id) FILTER (WHERE name = 'add_to_cart') atc FROM events WHERE ts >= $1 AND ts < $2`, [from, to]);
  const [a] = await query(`SELECT COUNT(*) c, COALESCE(SUM(total),0) v FROM orders WHERE created_at >= $1 AND created_at < $2 AND ${abandonedWhere(test)}`, [from, to]);
  const [r] = await query(`SELECT COUNT(DISTINCT e.visitor_id) c FROM events e WHERE e.ts >= $1 AND e.ts < $2
      AND EXISTS (SELECT 1 FROM events p WHERE p.visitor_id = e.visitor_id AND p.ts < $1)`, [from, to]);
  const revenue = n(o?.revenue), orders = n(o?.orders), sessions = n(e?.sessions), visitors = n(e?.visitors);
  return { revenue, orders, aov: orders ? revenue / orders : 0, visitors, sessions, conversion: sessions ? orders / sessions : 0, atcRate: sessions ? n(e?.atc) / sessions : 0, abandoned: n(a?.c), abandonedValue: n(a?.v), returningPct: visitors ? n(r?.c) / visitors : 0 };
}
/** Abandoned = pending for over an hour, or failed/cancelled — unless that phone later bought. */
export const abandonedWhere = (test: boolean) => `(
  (status = 'pending' AND created_at < now() - interval '1 hour') OR status IN ('failed','cancelled')
) AND ${testFilter(test)} AND NOT EXISTS (
  SELECT 1 FROM orders o2 WHERE o2.phone = orders.phone AND o2.created_at > orders.created_at AND o2.status IN ('paid','cod','shipped','delivered')
)`;

export async function getKpis(r: Range) {
  const [cur, prev] = await Promise.all([kpisFor(r.from, r.to, r.test), kpisFor(r.prevFrom, r.prevTo, r.test)]);
  return { cur, prev };
}

/** Day (or hour for ≤2-day ranges) buckets in IST, zero-filled. */
export async function getSeries(r: Range) {
  const hourly = r.days <= 2;
  const unit = hourly ? "hour" : "day";
  const rows = await query<{ b: string; revenue: string; orders: string }>(
    `SELECT to_char(date_trunc('${unit}', created_at AT TIME ZONE 'Asia/Kolkata'), 'YYYY-MM-DD"T"HH24') b, SUM(total) revenue, COUNT(*) orders
     FROM orders WHERE created_at >= $1 AND created_at < $2 AND ${salesWhere(r.test)} GROUP BY 1`, [r.from, r.to]);
  const vis = await query<{ b: string; visitors: string; sessions: string }>(
    `SELECT to_char(date_trunc('${unit}', ts AT TIME ZONE 'Asia/Kolkata'), 'YYYY-MM-DD"T"HH24') b, COUNT(DISTINCT visitor_id) visitors, COUNT(DISTINCT session_id) sessions
     FROM events WHERE ts >= $1 AND ts < $2 GROUP BY 1`, [r.from, r.to]);
  const step = hourly ? 3_600_000 : 86_400_000;
  const out: { key: string; label: string; revenue: number; orders: number; visitors: number; sessions: number }[] = [];
  const om = new Map(rows.map((x) => [x.b, x])), vm = new Map(vis.map((x) => [x.b, x]));
  for (let t = r.from.getTime(); t < r.to.getTime(); t += step) {
    const ist = new Date(t + 330 * 60_000);
    const key = ist.toISOString().slice(0, 13);
    const label = hourly ? `${ist.getUTCDate()} ${ist.toLocaleString("en-IN", { month: "short", timeZone: "UTC" })}, ${String(ist.getUTCHours()).padStart(2, "0")}:00` : `${ist.getUTCDate()} ${ist.toLocaleString("en-IN", { month: "short", timeZone: "UTC" })}`;
    out.push({ key, label, revenue: n(om.get(key)?.revenue), orders: n(om.get(key)?.orders), visitors: n(vm.get(key)?.visitors), sessions: n(vm.get(key)?.sessions) });
  }
  return out;
}

export async function getFunnel(r: Range) {
  const [f] = await query(`SELECT
      COUNT(DISTINCT session_id) sessions,
      COUNT(DISTINCT session_id) FILTER (WHERE name = 'view_item') viewed,
      COUNT(DISTINCT session_id) FILTER (WHERE name = 'add_to_cart') carted,
      COUNT(DISTINCT session_id) FILTER (WHERE name = 'begin_checkout') checkout,
      COUNT(DISTINCT session_id) FILTER (WHERE name = 'purchase' AND ${purchaseEvt(r.test)}) purchased
    FROM events WHERE ts >= $1 AND ts < $2`, [r.from, r.to]);
  return [
    { label: "Sessions", value: n(f?.sessions) },
    { label: "Viewed a product", value: n(f?.viewed) },
    { label: "Added to cart", value: n(f?.carted) },
    { label: "Started checkout", value: n(f?.checkout) },
    { label: "Purchased", value: n(f?.purchased) },
  ];
}

export async function topProducts(r: Range, limit = 5) {
  return (await query<{ id: string; name: string; units: string; revenue: string }>(
    `SELECT i->>'id' id, MAX(i->>'name') name, SUM((i->>'qty')::numeric) units, SUM((i->>'total')::numeric) revenue
     FROM orders, jsonb_array_elements(items) i WHERE created_at >= $1 AND created_at < $2 AND ${salesWhere(r.test)}
     GROUP BY 1 ORDER BY revenue DESC LIMIT ${limit}`, [r.from, r.to])).map((x) => ({ ...x, units: n(x.units), revenue: n(x.revenue) }));
}
export async function topSources(r: Range, limit = 5) {
  return (await query<{ source: string; sessions: string }>(
    `SELECT src source, COUNT(*) sessions FROM (
       SELECT DISTINCT ON (session_id) session_id, ${SOURCE_SQL} src FROM events WHERE ts >= $1 AND ts < $2 ORDER BY session_id, ts
     ) s GROUP BY 1 ORDER BY 2 DESC LIMIT ${limit}`, [r.from, r.to])).map((x) => ({ ...x, sessions: n(x.sessions) }));
}
export async function topCities(r: Range, limit = 5) {
  return (await query<{ city: string; orders: string; revenue: string }>(
    `SELECT COALESCE(NULLIF(city,''),'Unknown') city, COUNT(*) orders, SUM(total) revenue FROM orders
     WHERE created_at >= $1 AND created_at < $2 AND ${salesWhere(r.test)} GROUP BY 1 ORDER BY revenue DESC LIMIT ${limit}`, [r.from, r.to])).map((x) => ({ ...x, orders: n(x.orders), revenue: n(x.revenue) }));
}
export async function liveNow() {
  const [x] = await query(`SELECT COUNT(DISTINCT visitor_id) c FROM events WHERE ts > now() - interval '5 minutes'`);
  return n(x?.c);
}
export { n as num };
