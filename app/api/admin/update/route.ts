import { isAdmin, unauthorized } from "@/lib/server/admin-auth";
import { query } from "@/lib/server/db";

const ORDER = ["pending", "paid", "failed", "cod", "demo", "cancelled", "shipped", "delivered"];
const LEAD = ["new", "contacted", "won", "lost"];
const RECOVERY = ["", "contacted", "recovered"];

export async function POST(req: Request) {
  if (!(await isAdmin())) return unauthorized();
  // same-origin only (cookie is sameSite=strict too)
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(req.url).host) return Response.json({ error: "Bad origin" }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const id = String(b.id || "").slice(0, 60), status = String(b.status ?? "");
  if (!id) return Response.json({ error: "Missing id" }, { status: 400 });
  if (b.kind === "order" && ORDER.includes(status)) await query(`UPDATE orders SET status = $2, updated_at = now() WHERE order_id = $1`, [id, status]);
  else if (b.kind === "recovery" && RECOVERY.includes(status)) await query(`UPDATE orders SET recovery = NULLIF($2,''), updated_at = now() WHERE order_id = $1`, [id, status]);
  else if (b.kind === "lead" && LEAD.includes(status) && /^\d+$/.test(id)) await query(`UPDATE leads SET status = $2 WHERE id = $1`, [Number(id), status]);
  else return Response.json({ error: "Invalid" }, { status: 400 });
  return Response.json({ ok: true });
}
