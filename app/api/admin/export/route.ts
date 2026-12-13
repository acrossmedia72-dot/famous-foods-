import { isAdmin, unauthorized } from "@/lib/server/admin-auth";
import { query } from "@/lib/server/db";
import { getRange } from "@/lib/server/admin-range";
import { salesWhere, testFilter } from "@/lib/server/admin-data";

const esc = (v: unknown) => {
  if (v == null) return "";
  let s = typeof v === "object" ? (v instanceof Date ? v.toISOString() : JSON.stringify(v)) : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // block spreadsheet formula injection
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const csv = (rows: Record<string, unknown>[]) => rows.length ? [Object.keys(rows[0]).join(","), ...rows.map((r) => Object.values(r).map(esc).join(","))].join("\n") : "no rows\n";

export async function GET(req: Request) {
  if (!(await isAdmin())) return unauthorized();
  const type = new URL(req.url).searchParams.get("type");
  const r = await getRange();
  let rows: Record<string, unknown>[] = [];
  if (type === "orders") rows = await query(`SELECT order_id, created_at, status, payment, total, subtotal, discount, delivery, cod_fee, gift_wrap_fee, coupon, customer_name, phone, email, city, state, pincode, items, utm_source, razorpay_order_id, razorpay_payment_id FROM orders WHERE created_at >= $1 AND created_at < $2 AND ${testFilter(r.test)} ORDER BY created_at DESC`, [r.from, r.to]);
  else if (type === "customers") rows = await query(`SELECT phone, MAX(customer_name) name, MAX(email) email, MAX(city) city, COUNT(*) orders, SUM(total) spent, MIN(created_at) first_order, MAX(created_at) last_order FROM orders WHERE ${salesWhere(r.test)} GROUP BY phone ORDER BY COUNT(*) DESC, SUM(total) DESC`);
  else if (type === "leads") rows = await query(`SELECT id, ts, type, status, name, phone, email, business, city, data FROM leads WHERE ts >= $1 AND ts < $2 ORDER BY ts DESC`, [r.from, r.to]);
  else return Response.json({ error: "Unknown export" }, { status: 400 });
  return new Response("﻿" + csv(rows), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="famous-foods-${type}-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" } });
}
