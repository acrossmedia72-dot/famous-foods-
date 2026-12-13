import type { Metadata } from "next";
import { getRange } from "@/lib/server/admin-range";
import { purchaseEvt } from "@/lib/server/admin-data";
import { query } from "@/lib/server/db";
import { Card, Kpi, PageHead, Table, int, pct } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Search" };
const TERM = `lower(trim(COALESCE(props->>'search_term', props->>'query')))`;

export default async function Search() {
  const r = await getRange();
  const p = [r.from, r.to];
  const [top, zero, [conv]] = await Promise.all([
    query<{ term: string; c: string; results: string }>(`SELECT ${TERM} term, COUNT(*) c, ROUND(AVG((props->>'result_count')::numeric)) results FROM events WHERE ts >= $1 AND ts < $2 AND name = 'search' AND ${TERM} <> '' GROUP BY 1 ORDER BY 2 DESC LIMIT 30`, p),
    query<{ term: string; c: string }>(`SELECT ${TERM} term, COUNT(*) c FROM events WHERE ts >= $1 AND ts < $2 AND name = 'search' AND ${TERM} <> '' AND props->>'result_count' = '0' GROUP BY 1 ORDER BY 2 DESC LIMIT 30`, p),
    query<{ searched: string; bought: string }>(`SELECT COUNT(DISTINCT session_id) searched,
        COUNT(DISTINCT session_id) FILTER (WHERE session_id IN (SELECT session_id FROM events WHERE ts >= $1 AND ts < $2 AND name = 'purchase' AND ${purchaseEvt(r.test)})) bought
      FROM events WHERE ts >= $1 AND ts < $2 AND name = 'search'`, p),
  ]);
  const searched = Number(conv?.searched || 0), bought = Number(conv?.bought || 0);
  return (
    <>
      <PageHead title="Search" sub="What shoppers type in the search box — zero-result searches show products or words to add." />
      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-3">
        <Kpi label="Sessions that searched" value={int(searched)} />
        <Kpi label="Search → purchase" value={pct(searched ? bought / searched : 0)} hint={`${int(bought)} bought`} />
        <Kpi label="Zero-result terms" value={int(zero.length)} invert />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Top searches" id="s-top">
          <Table empty={!top.length} minW={300} head={["Term", { label: "Searches", right: true }, { label: "Avg. results", right: true }]}>
            {top.map((t) => <tr key={t.term}><td className="px-3 py-2">{t.term}</td><td className="px-3 py-2 text-right">{int(Number(t.c))}</td><td className="px-3 py-2 text-right">{t.results ?? "—"}</td></tr>)}
          </Table>
        </Card>
        <Card title="Searches with no results" id="s-zero">
          <Table empty={!zero.length} minW={300} head={["Term", { label: "Searches", right: true }]}>
            {zero.map((t) => <tr key={t.term}><td className="px-3 py-2">{t.term}</td><td className="px-3 py-2 text-right">{int(Number(t.c))}</td></tr>)}
          </Table>
        </Card>
      </div>
    </>
  );
}
