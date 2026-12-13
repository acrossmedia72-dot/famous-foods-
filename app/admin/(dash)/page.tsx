import type { Metadata } from "next";
import Link from "next/link";
import { getRange } from "@/lib/server/admin-range";
import { getFunnel, getKpis, getSeries, liveNow, topCities, topProducts, topSources } from "@/lib/server/admin-data";
import { BarList, Card, Funnel, Kpi, PageHead, inr, int, pct } from "@/components/admin/ui";
import { TrendChart } from "@/components/admin/client";

export const metadata: Metadata = { title: "Overview" };

export default async function Overview() {
  const r = await getRange();
  const [{ cur, prev }, series, funnel, prods, sources, cities, live] = await Promise.all([getKpis(r), getSeries(r), getFunnel(r), topProducts(r), topSources(r), topCities(r), liveNow()]);
  return (
    <>
      <PageHead title="Overview" sub={`${r.label}${r.test ? " · including test orders" : ""}`}>
        <Link href="/admin/live" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-white px-3 text-sm font-semibold"><span className="h-2 w-2 rounded-full bg-veg" aria-hidden />{int(live)} live now</Link>
      </PageHead>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <Kpi label="Revenue" value={inr(cur.revenue)} cur={cur.revenue} prev={prev.revenue} />
        <Kpi label="Orders" value={int(cur.orders)} cur={cur.orders} prev={prev.orders} />
        <Kpi label="Avg. order value" value={inr(cur.aov)} cur={cur.aov} prev={prev.aov} />
        <Kpi label="Conversion rate" value={pct(cur.conversion, 2)} cur={cur.conversion} prev={prev.conversion} hint="orders ÷ sessions" />
        <Kpi label="Visitors" value={int(cur.visitors)} cur={cur.visitors} prev={prev.visitors} />
        <Kpi label="Sessions" value={int(cur.sessions)} cur={cur.sessions} prev={prev.sessions} />
        <Kpi label="Add-to-cart rate" value={pct(cur.atcRate)} cur={cur.atcRate} prev={prev.atcRate} hint="of sessions" />
        <Kpi label="Abandoned checkouts" value={`${int(cur.abandoned)} · ${inr(cur.abandonedValue)}`} cur={cur.abandoned} prev={prev.abandoned} invert />
        <Kpi label="Returning visitors" value={pct(cur.returningPct, 0)} cur={cur.returningPct} prev={prev.returningPct} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title="Revenue" id="c-rev"><TrendChart title="Revenue" kind="inr" points={series.map((s) => ({ label: s.label, value: s.revenue }))} /></Card>
        <Card title="Orders" id="c-ord"><TrendChart title="Orders" points={series.map((s) => ({ label: s.label, value: s.orders }))} /></Card>
        <Card title="Visitors" id="c-vis"><TrendChart title="Visitors" points={series.map((s) => ({ label: s.label, value: s.visitors }))} /></Card>
        <Card title="Conversion funnel" id="c-fun"><Funnel steps={funnel} /></Card>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card title="Top products" id="c-tp" action={<Link href="/admin/products" className="text-sm text-second-text hover:underline">All</Link>}><BarList format={inr} rows={prods.map((p) => ({ label: p.name || p.id, value: p.revenue, sub: `${int(p.units)} sold` }))} empty="No sales in this range yet." /></Card>
        <Card title="Top sources" id="c-ts" action={<Link href="/admin/traffic" className="text-sm text-second-text hover:underline">All</Link>}><BarList rows={sources.map((s) => ({ label: s.source, value: s.sessions, sub: "sessions" }))} /></Card>
        <Card title="Top cities" id="c-tc"><BarList format={inr} rows={cities.map((c) => ({ label: c.city, value: c.revenue, sub: `${int(c.orders)} orders` }))} empty="No sales in this range yet." /></Card>
      </div>
    </>
  );
}
