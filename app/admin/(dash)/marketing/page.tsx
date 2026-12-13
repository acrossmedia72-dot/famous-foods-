import type { Metadata } from "next";
import { getRange } from "@/lib/server/admin-range";
import { salesWhere } from "@/lib/server/admin-data";
import { query } from "@/lib/server/db";
import { BarList, Card, Kpi, PageHead, Table, inr, int, pct } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Marketing" };
const num = (v: unknown) => Number(v || 0);

export default async function Marketing() {
  const r = await getRange();
  const p = [r.from, r.to];
  const [coupons, tries, [popup], wa] = await Promise.all([
    query<{ coupon: string; orders: string; revenue: string; discount: string }>(`SELECT coupon, COUNT(*) orders, SUM(total) revenue, SUM(discount) discount FROM orders WHERE created_at >= $1 AND created_at < $2 AND ${salesWhere(r.test)} AND coupon IS NOT NULL GROUP BY 1 ORDER BY 2 DESC`, p),
    query<{ code: string; ok: string; bad: string }>(`SELECT upper(props->>'coupon') code, COUNT(*) FILTER (WHERE props->>'success' = 'true') ok, COUNT(*) FILTER (WHERE props->>'success' <> 'true') bad FROM events WHERE ts >= $1 AND ts < $2 AND name = 'apply_coupon' GROUP BY 1 ORDER BY 2 DESC LIMIT 20`, p),
    query<{ views: string; converts: string }>(`SELECT COUNT(*) FILTER (WHERE name = 'popup_view') views, COUNT(DISTINCT visitor_id) FILTER (WHERE name = 'popup_convert') converts FROM events WHERE ts >= $1 AND ts < $2 AND name IN ('popup_view','popup_convert')`, p),
    query<{ k: string; v: string }>(`SELECT COALESCE(props->>'location','unknown') k, COUNT(*) v FROM events WHERE ts >= $1 AND ts < $2 AND name = 'whatsapp_click' GROUP BY 1 ORDER BY 2 DESC`, p),
  ]);
  const pv = num(popup?.views), pc = num(popup?.converts);
  const waTotal = wa.reduce((s, x) => s + num(x.v), 0);
  return (
    <>
      <PageHead title="Marketing" sub="Coupons, the welcome popup and WhatsApp clicks." />
      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi label="Orders with a coupon" value={int(coupons.reduce((s, c) => s + num(c.orders), 0))} />
        <Kpi label="Popup shown" value={int(pv)} />
        <Kpi label="Popup conversion" value={pct(pv ? pc / pv : 0)} hint={`${int(pc)} copied/applied`} />
        <Kpi label="WhatsApp clicks" value={int(waTotal)} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Coupons used in orders" id="m-c">
          <Table empty={!coupons.length} minW={360} head={["Code", { label: "Orders", right: true }, { label: "Revenue", right: true }, { label: "Discount given", right: true }]}>
            {coupons.map((c) => <tr key={c.coupon}><td className="px-3 py-2 font-mono">{c.coupon}</td><td className="px-3 py-2 text-right">{int(num(c.orders))}</td><td className="px-3 py-2 text-right">{inr(num(c.revenue))}</td><td className="px-3 py-2 text-right">{inr(num(c.discount))}</td></tr>)}
          </Table>
        </Card>
        <Card title="Coupon attempts" id="m-t">
          <Table empty={!tries.length} minW={300} head={["Code typed", { label: "Worked", right: true }, { label: "Rejected", right: true }]}>
            {tries.map((c) => <tr key={c.code}><td className="px-3 py-2 font-mono">{c.code}</td><td className="px-3 py-2 text-right">{int(num(c.ok))}</td><td className="px-3 py-2 text-right">{int(num(c.bad))}</td></tr>)}
          </Table>
        </Card>
        <Card title="WhatsApp clicks by location" id="m-wa" className="lg:col-span-2"><BarList rows={wa.map((x) => ({ label: x.k.replace(/_/g, " "), value: num(x.v) }))} /></Card>
      </div>
    </>
  );
}
