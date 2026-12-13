import type { Metadata } from "next";
import { getRange } from "@/lib/server/admin-range";
import { salesWhere } from "@/lib/server/admin-data";
import { query } from "@/lib/server/db";
import { Card, Kpi, PageHead, Table, inr, int, when } from "@/components/admin/ui";
import { waTo } from "@/components/admin/wa";

export const metadata: Metadata = { title: "Customers" };

export default async function Customers() {
  const r = await getRange();
  // Customers who ordered in the range; lifetime totals across all time, grouped by phone.
  const rows = await query<{ phone: string; name: string; city: string; orders: string; spent: string; first_order: string; last_order: string }>(
    `SELECT phone, MAX(customer_name) name, MAX(city) city, COUNT(*) orders, SUM(total) spent, MIN(created_at) first_order, MAX(created_at) last_order
     FROM orders WHERE ${salesWhere(r.test)} GROUP BY phone
     HAVING MAX(created_at) >= $1 AND MIN(created_at) < $2
     ORDER BY (COUNT(*) > 1) DESC, COUNT(*) DESC, SUM(total) DESC LIMIT 500`, [r.from, r.to]);
  const repeat = rows.filter((x) => Number(x.orders) > 1).length;
  const ltv = rows.length ? rows.reduce((s, x) => s + Number(x.spent), 0) / rows.length : 0;
  return (
    <>
      <PageHead title="Customers" sub="Grouped by phone number. Repeat customers first.">
        <a href="/api/admin/export?type=customers" className="inline-flex min-h-11 items-center rounded-xl border border-line bg-white px-3 text-sm font-semibold">Download CSV</a>
      </PageHead>
      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-3">
        <Kpi label="Customers" value={int(rows.length)} />
        <Kpi label="Repeat customers" value={`${int(repeat)} (${rows.length ? Math.round((repeat / rows.length) * 100) : 0}%)`} />
        <Kpi label="Avg. lifetime spend" value={inr(ltv)} />
      </div>
      <Card>
        <Table empty={!rows.length} head={["Customer", "City", { label: "Orders", right: true }, { label: "Total spent", right: true }, "First order", "Last order", ""]} minW={820}>
          {rows.map((c) => (
            <tr key={c.phone}>
              <td className="px-3 py-2"><span className="font-medium">{c.name}</span>{Number(c.orders) > 1 && <span className="ml-2 rounded-full bg-[#e7f3e8] px-2 py-0.5 text-xs font-semibold text-[#1f5f23]">Repeat</span>}<span className="block text-xs text-muted">+91 {String(c.phone).slice(-10)}</span></td>
              <td className="px-3 py-2">{c.city}</td>
              <td className="px-3 py-2 text-right">{int(Number(c.orders))}</td>
              <td className="px-3 py-2 text-right font-semibold">{inr(Number(c.spent))}</td>
              <td className="px-3 py-2">{when(c.first_order)}</td>
              <td className="px-3 py-2">{when(c.last_order)}</td>
              <td className="px-3 py-2"><a href={waTo(c.phone, `Hi ${c.name?.split(" ")[0] || ""}, this is Famous Foods.`)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-xl bg-[#25D366]/15 px-3 text-sm font-semibold text-[#126b34]">WhatsApp</a></td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
