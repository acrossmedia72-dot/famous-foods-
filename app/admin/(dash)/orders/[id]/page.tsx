import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { query } from "@/lib/server/db";
import { Card, PageHead, StatusPill, inr, when } from "@/components/admin/ui";
import { StatusSelect } from "@/components/admin/client";
import { waTo } from "@/components/admin/wa";

export const metadata: Metadata = { title: "Order" };
type Item = { id: string; name: string; size: string; qty: number; unit: number; total: number; picks?: string[] };

export default async function OrderDetail(props: PageProps<"/admin/orders/[id]">) {
  const { id } = await props.params;
  const [o] = await query<Record<string, string> & { items: Item[] }>(`SELECT * FROM orders WHERE order_id = $1`, [decodeURIComponent(id)]);
  if (!o) notFound();
  const history = await query<{ order_id: string; created_at: string; status: string; total: string }>(`SELECT order_id, created_at, status, total FROM orders WHERE phone = $1 AND order_id <> $2 ORDER BY created_at DESC LIMIT 10`, [o.phone, o.order_id]);
  const n = (k: string) => Number(o[k] || 0);
  return (
    <>
      <Link href="/admin/orders" className="mb-2 inline-flex min-h-11 items-center text-sm text-second-text">← All orders</Link>
      <PageHead title={o.order_id} sub={`${when(o.created_at)} · ${o.payment}`}>
        <StatusSelect id={o.order_id} kind="order" value={o.status} options={["pending", "paid", "cod", "shipped", "delivered", "failed", "cancelled", "demo"]} />
        <a href={waTo(o.phone, `Hi ${o.customer_name?.split(" ")[0] || ""}, this is Famous Foods about your order ${o.order_id}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-xl bg-[#25D366] px-4 text-sm font-semibold text-white">WhatsApp customer</a>
        <a href={`tel:+91${String(o.phone).replace(/\D/g, "").slice(-10)}`} className="inline-flex min-h-11 items-center rounded-xl border border-line bg-white px-4 text-sm font-semibold">Call</a>
      </PageHead>
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card title="Items">
          <ul className="divide-y divide-line text-sm">{(o.items || []).map((i, k) => <li key={k} className="flex justify-between gap-3 py-2"><span>{i.name} <span className="text-muted">{i.size} × {i.qty}{i.picks?.length ? ` · ${i.picks.join(", ")}` : ""}</span></span><b className="tabular-nums">{inr(i.total)}</b></li>)}</ul>
          <dl className="mt-3 space-y-1 border-t border-line pt-3 text-sm tabular-nums">
            {[["Subtotal", n("subtotal")], ["Discount" + (o.coupon ? ` (${o.coupon})` : ""), -n("discount")], ["Delivery", n("delivery")], ["COD fee", n("cod_fee")], ["Gift wrap", n("gift_wrap_fee")]].filter(([, v]) => v).map(([k, v]) => <div key={k as string} className="flex justify-between"><dt>{k}</dt><dd>{inr(v as number)}</dd></div>)}
            <div className="flex justify-between pt-1 text-base font-semibold"><dt>Total</dt><dd>{inr(n("total"))}</dd></div>
          </dl>
        </Card>
        <div className="space-y-4">
          <Card title="Customer">
            <p className="font-semibold">{o.customer_name}</p>
            <p className="text-sm">+91 {String(o.phone).slice(-10)}{o.email && <><br />{o.email}</>}</p>
            <p className="mt-2 text-sm text-muted">{o.city}, {o.state} {o.pincode}</p>
            <p className="mt-2 text-xs text-muted">Full delivery address is in the WhatsApp/email order notification.</p>
          </Card>
          <Card title="Attribution & payment">
            <dl className="space-y-1 text-sm">
              <div className="flex justify-between gap-2"><dt className="text-muted">Source</dt><dd>{o.utm_source || "Direct / unknown"}</dd></div>
              <div className="flex justify-between gap-2"><dt className="text-muted">Razorpay order</dt><dd className="truncate font-mono text-xs">{o.razorpay_order_id || "—"}</dd></div>
              <div className="flex justify-between gap-2"><dt className="text-muted">Payment ID</dt><dd className="truncate font-mono text-xs">{o.razorpay_payment_id || "—"}</dd></div>
              <div className="flex justify-between gap-2"><dt className="text-muted">Last update</dt><dd>{when(o.updated_at)}</dd></div>
            </dl>
          </Card>
          <Card title="Other orders from this number">
            {history.length ? <ul className="space-y-1 text-sm">{history.map((h) => <li key={h.order_id} className="flex justify-between gap-2"><Link className="font-mono text-second-text hover:underline" href={`/admin/orders/${encodeURIComponent(h.order_id)}`}>{h.order_id}</Link><span className="flex items-center gap-2"><StatusPill s={h.status} /><span className="tabular-nums">{inr(Number(h.total))}</span></span></li>)}</ul> : <p className="text-sm text-muted">First order from this customer.</p>}
          </Card>
        </div>
      </div>
    </>
  );
}
