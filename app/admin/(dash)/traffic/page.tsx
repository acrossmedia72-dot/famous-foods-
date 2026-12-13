import type { Metadata } from "next";
import { getRange } from "@/lib/server/admin-range";
import { SOURCE_SQL } from "@/lib/server/admin-data";
import { query } from "@/lib/server/db";
import { BarList, Card, PageHead, Table, int, ms } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Traffic" };
const num = (v: unknown) => Number(v || 0);

export default async function Traffic() {
  const r = await getRange();
  const p = [r.from, r.to];
  const firstHit = `SELECT DISTINCT ON (session_id) * FROM events WHERE ts >= $1 AND ts < $2 ORDER BY session_id, ts`;
  const [sources, mediums, devices, browsers, oses, cities, states, landing, pages] = await Promise.all([
    query(`SELECT ${SOURCE_SQL} k, COUNT(*) v FROM (${firstHit}) s GROUP BY 1 ORDER BY 2 DESC LIMIT 10`, p),
    query(`SELECT COALESCE(utm_campaign, '(none)') k, COUNT(*) v FROM (${firstHit}) s WHERE utm_campaign IS NOT NULL GROUP BY 1 ORDER BY 2 DESC LIMIT 8`, p),
    query(`SELECT COALESCE(device,'unknown') k, COUNT(*) v FROM (${firstHit}) s GROUP BY 1 ORDER BY 2 DESC`, p),
    query(`SELECT COALESCE(browser,'unknown') k, COUNT(*) v FROM (${firstHit}) s GROUP BY 1 ORDER BY 2 DESC LIMIT 8`, p),
    query(`SELECT COALESCE(os,'unknown') k, COUNT(*) v FROM (${firstHit}) s GROUP BY 1 ORDER BY 2 DESC LIMIT 8`, p),
    query(`SELECT COALESCE(city,'Unknown') k, COUNT(*) v FROM (${firstHit}) s GROUP BY 1 ORDER BY 2 DESC LIMIT 10`, p),
    query(`SELECT COALESCE(region,'Unknown') k, COUNT(*) v FROM (${firstHit}) s GROUP BY 1 ORDER BY 2 DESC LIMIT 10`, p),
    query(`SELECT split_part(path,'?',1) k, COUNT(*) v FROM (${firstHit}) s GROUP BY 1 ORDER BY 2 DESC LIMIT 10`, p),
    query<{ path: string; views: string; visitors: string; avg_ms: string; scroll: string }>(
      `SELECT split_part(path,'?',1) path, COUNT(*) FILTER (WHERE name='page_view') views, COUNT(DISTINCT visitor_id) visitors,
         AVG((props->>'time_on_page_ms')::numeric) FILTER (WHERE name='page_leave' AND (props->>'time_on_page_ms') ~ '^[0-9]+$' AND (props->>'time_on_page_ms')::numeric < 3600000) avg_ms,
         AVG((props->>'scroll_depth')::numeric) FILTER (WHERE name='page_leave' AND (props->>'scroll_depth') ~ '^[0-9]+$') scroll
       FROM events WHERE ts >= $1 AND ts < $2 AND name IN ('page_view','page_leave') GROUP BY 1 ORDER BY 2 DESC LIMIT 25`, p),
  ]);
  const list = (rows: Record<string, unknown>[]) => rows.map((x) => ({ label: String(x.k), value: num(x.v) }));
  return (
    <>
      <PageHead title="Traffic" sub="Where visitors come from, what they use and what they read. Counted per session (first page)." />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Sources" id="t-src" className="lg:col-span-2"><BarList rows={list(sources)} /></Card>
        <Card title="Devices" id="t-dev"><BarList rows={list(devices)} /></Card>
        <Card title="Browsers" id="t-br"><BarList rows={list(browsers)} /></Card>
        <Card title="Operating systems" id="t-os"><BarList rows={list(oses)} /></Card>
        <Card title="Campaigns (utm_campaign)" id="t-camp"><BarList rows={list(mediums)} empty="No tagged campaigns. Add ?utm_source=…&utm_campaign=… to your ad and Instagram links." /></Card>
        <Card title="Cities" id="t-city"><BarList rows={list(cities)} empty="Location comes from Vercel's edge headers — it appears once the site runs on Vercel." /></Card>
        <Card title="States" id="t-state"><BarList rows={list(states)} empty="Location comes from Vercel's edge headers." /></Card>
        <Card title="Landing pages" id="t-land"><BarList rows={list(landing)} /></Card>
      </div>
      <Card title="Top pages" id="t-pages" className="mt-4">
        <Table empty={!pages.length} head={["Page", { label: "Views", right: true }, { label: "Visitors", right: true }, { label: "Avg. time on page", right: true }, { label: "Avg. scroll depth", right: true }]}>
          {pages.map((x) => (
            <tr key={x.path}><td className="max-w-[320px] truncate px-3 py-2 font-mono text-xs">{x.path}</td><td className="px-3 py-2 text-right">{int(num(x.views))}</td><td className="px-3 py-2 text-right">{int(num(x.visitors))}</td><td className="px-3 py-2 text-right">{x.avg_ms ? ms(num(x.avg_ms)) : "—"}</td><td className="px-3 py-2 text-right">{x.scroll ? `${Math.round(num(x.scroll))}%` : "—"}</td></tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
