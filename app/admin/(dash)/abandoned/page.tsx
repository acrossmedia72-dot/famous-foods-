import type { Metadata } from "next";
import Link from "next/link";
import { getRange } from "@/lib/server/admin-range";
import { abandonedWhere } from "@/lib/server/admin-data";
import { query } from "@/lib/server/db";
import { Card, Kpi, PageHead, StatusPill, Table, inr, int, when } from "@/components/admin/ui";
import { StatusSelect } from "@/components/admin/client";
import { waTo } from "@/components/admin/wa";

export const metadata: Metadata = { title: "Abandoned checkouts" };
const RECOVER_CODE = "WELCOME10";

export default async function Abandoned() {
  const r = await getRange();
  const rows = await query<{ order_id: string; created_at: string; status: string; total: string; customer_name: string; phone: string; city: string; recovery: string | null; items: { name: string; qty: number }[] }>(
    `SELECT order_id, created_at, status, total, customer_name, phone, city, recovery, items FROM orders WHERE created_at >= $1 AND created_at < $2 AND ${abandonedWhere(r.test)} ORDER BY created_at DESC LIMIT 300`, [r.from, r.to]);
  const value = rows.reduce((s, x) => s + Number(x.total), 0);
  const contacted = rows.filter((x) => x.recovery).length;
  const recovered = rows.filter((x) => x.recovery === "recovered").length;
  return (
    <>
      <PageHead title="Abandoned checkouts" sub="Checkouts left unpaid for over an hour, or where payment failed or was cancelled. Hidden once the same number buys." />
      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi label="Abandoned" value={int(rows.length)} />
        <Kpi label="Value left behind" value={inr(value)} />
        <Kpi label="Contacted" value={int(contacted)} />
        <Kpi label="Recovered" value={int(recovered)} />
      </div>
      <Card>
        <Table empty={!rows.length} head={["Customer", "", "Follow-up", "Cart", "Why", "Checkout"]} minW={900}>
          {rows.map((o) => {
            const first = o.customer_name?.split(" ")[0] || "there";
            const msg = `Hi ${first}, this is Famous Foods 👋 You left ${(o.items || []).map((i) => i.name).slice(0, 2).join(" & ")} in your cart. Here's 10% off to complete your order: use code ${RECOVER_CODE} at checkout. Need help? Just reply here.`;
            return (
              <tr key={o.order_id}>
                <td className="px-3 py-2"><span className="font-medium">{o.customer_name}</span> · <b className="tabular-nums">{inr(Number(o.total))}</b><span className="block text-xs text-muted">{o.city} · {when(o.created_at)}</span></td>
                <td className="px-3 py-2"><a href={waTo(o.phone, msg)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center whitespace-nowrap rounded-xl bg-[#25D366] px-3 text-sm font-semibold text-white">Recover on WhatsApp</a></td>
                <td className="px-3 py-2"><StatusSelect id={o.order_id} kind="recovery" value={o.recovery || ""} options={["", "contacted", "recovered"]} /></td>
                <td className="max-w-[220px] truncate px-3 py-2 text-muted">{(o.items || []).map((i) => `${i.name} ×${i.qty}`).join(", ")}</td>
                <td className="px-3 py-2"><StatusPill s={o.status} /></td>
                <td className="whitespace-nowrap px-3 py-2"><Link href={`/admin/orders/${encodeURIComponent(o.order_id)}`} className="font-mono text-second-text hover:underline">{o.order_id}</Link></td>
              </tr>
            );
          })}
        </Table>
        <p className="mt-3 text-xs text-muted">The WhatsApp message includes the code {RECOVER_CODE} (10% off, max ₹300). Mark the row “contacted” after sending.</p>
      </Card>
    </>
  );
}
