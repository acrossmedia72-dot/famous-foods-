import type { Metadata } from "next";
import Link from "next/link";
import { getRange } from "@/lib/server/admin-range";
import { testFilter } from "@/lib/server/admin-data";
import { query } from "@/lib/server/db";
import { Card, PageHead, StatusPill, Table, inr, int, when } from "@/components/admin/ui";
import { StatusSelect } from "@/components/admin/client";
import { waTo } from "@/components/admin/wa";

export const metadata: Metadata = { title: "Orders" };
const STATUSES = ["pending", "paid", "cod", "shipped", "delivered", "failed", "cancelled", "demo"];
type Row = { order_id: string; created_at: string; status: string; payment: string; total: string; customer_name: string; phone: string; city: string; items: { name: string; qty: number }[] };

export default async function Orders(props: PageProps<"/admin/orders">) {
  const sp = await props.searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 60) : "";
  const status = typeof sp.status === "string" && STATUSES.includes(sp.status) ? sp.status : "";
  const r = await getRange();
  const params: unknown[] = [r.from, r.to];
  let where = `created_at >= $1 AND created_at < $2 AND ${testFilter(r.test)}`;
  if (status) { params.push(status); where += ` AND status = $${params.length}`; }
  if (q) { params.push(`%${q}%`); where += ` AND (order_id ILIKE $${params.length} OR customer_name ILIKE $${params.length} OR phone ILIKE $${params.length} OR city ILIKE $${params.length})`; }
  const rows = await query<Row>(`SELECT order_id, created_at, status, payment, total, customer_name, phone, city, items FROM orders WHERE ${where} ORDER BY created_at DESC LIMIT 100`, params);
  const counts = await query<{ status: string; c: string }>(`SELECT status, COUNT(*) c FROM orders WHERE created_at >= $1 AND created_at < $2 AND ${testFilter(r.test)} GROUP BY 1`, [r.from, r.to]);
  const cm = Object.fromEntries(counts.map((c) => [c.status, Number(c.c)]));
  const total = counts.reduce((s, c) => s + Number(c.c), 0);
  return (
    <>
      <PageHead title="Orders" sub={`${int(total)} orders in ${r.label.toLowerCase()}`}>
        <a href="/api/admin/export?type=orders" className="inline-flex min-h-11 items-center rounded-xl border border-line bg-white px-3 text-sm font-semibold">Download CSV</a>
      </PageHead>
      <Card>
        <form className="mb-3 flex flex-wrap gap-2" role="search">
          <label htmlFor="oq" className="sr-only">Search orders</label>
          <input id="oq" name="q" defaultValue={q} placeholder="Order ID, name, phone or city" className="min-h-11 min-w-0 flex-1 rounded-xl border border-line-2 px-3 text-sm" />
          {status && <input type="hidden" name="status" value={status} />}
          <button className="min-h-11 rounded-xl bg-ink px-4 text-sm font-semibold text-white">Search</button>
        </form>
        <div className="-mx-1 mb-3 flex gap-1 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by status">
          {["", ...STATUSES].map((s) => (
            <Link key={s || "all"} href={`/admin/orders?${new URLSearchParams({ ...(q ? { q } : {}), ...(s ? { status: s } : {}) })}`} aria-current={status === s ? "true" : undefined}
              className={`inline-flex min-h-11 shrink-0 items-center gap-1 rounded-xl px-3 text-sm capitalize ${status === s ? "bg-ink text-white" : "bg-cream text-ink"}`}>{s || "All"} <span className="tabular-nums opacity-70">{s ? cm[s] || 0 : total}</span></Link>
          ))}
        </div>
        <Table empty={!rows.length} head={["Order", "Date", "Customer", "Items", { label: "Total", right: true }, "Status", ""]} minW={860}>
          {rows.map((o) => (
            <tr key={o.order_id} className="align-middle">
              <td className="whitespace-nowrap px-3 py-2"><Link href={`/admin/orders/${encodeURIComponent(o.order_id)}`} className="font-mono font-semibold text-second-text hover:underline">{o.order_id}</Link><span className="block text-xs text-muted">{o.payment}</span></td>
              <td className="whitespace-nowrap px-3 py-2">{when(o.created_at)}</td>
              <td className="px-3 py-2">{o.customer_name}<span className="block text-xs text-muted">{o.city}</span></td>
              <td className="max-w-[220px] truncate px-3 py-2 text-muted">{(o.items || []).map((i) => `${i.name} ×${i.qty}`).join(", ")}</td>
              <td className="px-3 py-2 text-right font-semibold">{inr(Number(o.total))}</td>
              <td className="px-3 py-2"><StatusSelect id={o.order_id} kind="order" value={o.status} options={STATUSES} /></td>
              <td className="px-3 py-2"><a href={waTo(o.phone, `Hi ${o.customer_name?.split(" ")[0] || ""}, this is Famous Foods about your order ${o.order_id}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-xl bg-[#25D366]/15 px-3 text-sm font-semibold text-[#126b34]">WhatsApp</a></td>
            </tr>
          ))}
        </Table>
        {rows.length === 100 && <p className="mt-2 text-xs text-muted">Showing the latest 100. Narrow the date range or search to see more, or download the CSV.</p>}
      </Card>
      <p className="mt-3 text-xs text-muted">Status legend: <StatusPill s="paid" /> <StatusPill s="cod" /> <StatusPill s="pending" /> <StatusPill s="failed" /></p>
    </>
  );
}
