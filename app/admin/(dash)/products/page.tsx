import type { Metadata } from "next";
import { getRange } from "@/lib/server/admin-range";
import { salesWhere } from "@/lib/server/admin-data";
import { query } from "@/lib/server/db";
import { allProducts } from "@/lib/catalog";
import { Card, PageHead, Table, inr, int, pct } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Products" };

export default async function Products() {
  const r = await getRange();
  const ev = await query<{ pid: string; views: string; carts: string; wish: string }>(
    `SELECT COALESCE(product_id, props->'items'->0->>'item_id') pid,
       COUNT(*) FILTER (WHERE name = 'view_item') views,
       COUNT(*) FILTER (WHERE name = 'add_to_cart') carts,
       COUNT(*) FILTER (WHERE name = 'add_to_wishlist') wish
     FROM events WHERE ts >= $1 AND ts < $2 AND name IN ('view_item','add_to_cart','add_to_wishlist') GROUP BY 1`, [r.from, r.to]);
  const sales = await query<{ pid: string; units: string; revenue: string }>(
    `SELECT i->>'id' pid, SUM((i->>'qty')::numeric) units, SUM((i->>'total')::numeric) revenue FROM orders, jsonb_array_elements(items) i
     WHERE created_at >= $1 AND created_at < $2 AND ${salesWhere(r.test)} GROUP BY 1`, [r.from, r.to]);
  const em = new Map(ev.map((e) => [e.pid, e])), sm = new Map(sales.map((s) => [s.pid, s]));
  const rows = allProducts.map((p) => {
    const e = em.get(p.id), s = sm.get(p.id);
    const views = Number(e?.views || 0), carts = Number(e?.carts || 0);
    return { p, views, carts, rate: views ? carts / views : 0, wish: Number(e?.wish || 0), units: Number(s?.units || 0), revenue: Number(s?.revenue || 0),
      stock: p.variants.every((v) => !v.inStock) ? "Out of stock" : p.variants.some((v) => !v.inStock || v.lowStock) ? "Some sizes low/out" : "In stock" };
  }).sort((a, b) => b.revenue - a.revenue || b.views - a.views);
  const medianViews = [...rows].map((x) => x.views).sort((a, b) => a - b)[Math.floor(rows.length / 2)] || 0;
  const flag = (x: (typeof rows)[number]) => x.views >= Math.max(10, medianViews * 1.5) && x.rate < 0.05;
  const flagged = rows.filter(flag);
  return (
    <>
      <PageHead title="Products" sub="Views, add-to-carts and sales per product." />
      {flagged.length > 0 && (
        <div role="note" className="mb-4 rounded-2xl border border-[#f0d9a8] bg-[#fff8e8] p-4 text-sm">
          <b>Lots of views, few add-to-carts:</b> {flagged.map((x) => x.p.name).join(", ")}. Check the price, photos and description on these pages.
        </div>
      )}
      <Card>
        <Table head={["Product", { label: "Views", right: true }, { label: "Add to cart", right: true }, { label: "View → cart", right: true }, { label: "Units sold", right: true }, { label: "Revenue", right: true }, { label: "Wishlist", right: true }, "Stock"]} minW={900}>
          {rows.map((x) => (
            <tr key={x.p.id} className={flag(x) ? "bg-[#fff8e8]" : undefined}>
              <td className="px-3 py-2"><a href={`/product/${x.p.slug}`} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">{x.p.name}</a>{flag(x) && <span className="ml-2 rounded-full bg-[#fff4dc] px-2 py-0.5 text-xs font-semibold text-[#7a5200]">High views, low carts</span>}</td>
              <td className="px-3 py-2 text-right">{int(x.views)}</td>
              <td className="px-3 py-2 text-right">{int(x.carts)}</td>
              <td className="px-3 py-2 text-right">{x.views ? pct(x.rate, 0) : "—"}</td>
              <td className="px-3 py-2 text-right">{int(x.units)}</td>
              <td className="px-3 py-2 text-right font-semibold">{inr(x.revenue)}</td>
              <td className="px-3 py-2 text-right">{int(x.wish)}</td>
              <td className="px-3 py-2 text-xs">{x.stock}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
