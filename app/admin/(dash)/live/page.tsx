import type { Metadata } from "next";
import { query } from "@/lib/server/db";
import { BarList, Card, PageHead, Table, int } from "@/components/admin/ui";
import { AutoRefresh } from "@/components/admin/client";

export const metadata: Metadata = { title: "Live" };
const LABEL: Record<string, string> = { page_view: "Viewed page", view_item: "Viewed product", add_to_cart: "Added to cart", remove_from_cart: "Removed from cart", begin_checkout: "Started checkout", purchase: "Purchased", search: "Searched", whatsapp_click: "Clicked WhatsApp", payment_failed: "Payment failed", add_to_wishlist: "Wishlisted", apply_coupon: "Tried coupon", generate_lead: "Sent a form", view_cart: "Opened cart" };

export default async function Live() {
  const [[now], pages, feed] = await Promise.all([
    query<{ v: string; s: string }>(`SELECT COUNT(DISTINCT visitor_id) v, COUNT(DISTINCT session_id) s FROM events WHERE ts > now() - interval '5 minutes'`),
    query<{ k: string; v: string }>(`SELECT split_part(path,'?',1) k, COUNT(DISTINCT visitor_id) v FROM (SELECT DISTINCT ON (visitor_id) visitor_id, path FROM events WHERE ts > now() - interval '5 minutes' ORDER BY visitor_id, ts DESC) x GROUP BY 1 ORDER BY 2 DESC LIMIT 15`),
    query<{ ts: string; name: string; path: string; device: string; city: string | null; value: string | null; props: Record<string, unknown> | null; visitor_id: string }>(`SELECT ts, name, path, device, city, value, props, visitor_id FROM events WHERE name <> 'page_leave' ORDER BY ts DESC LIMIT 60`),
  ]);
  return (
    <>
      <PageHead title="Live" sub="Activity in the last few minutes."><AutoRefresh seconds={15} /></PageHead>
      <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          <Card><p className="text-sm text-muted">Visitors right now (last 5 min)</p><p className="mt-1 text-4xl font-semibold tabular-nums">{int(Number(now?.v || 0))}</p><p className="text-sm text-muted">{int(Number(now?.s || 0))} sessions</p></Card>
          <Card title="Active pages" id="l-pages"><BarList rows={pages.map((p) => ({ label: p.k, value: Number(p.v) }))} empty="Nobody on the site in the last 5 minutes." /></Card>
        </div>
        <Card title="Latest events" id="l-feed">
          <Table empty={!feed.length} minW={520} head={["Time", "Event", "Page", "Visitor"]}>
            {feed.map((e, i) => (
              <tr key={i}>
                <td className="whitespace-nowrap px-3 py-1.5 text-xs">{new Date(e.ts).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" })}</td>
                <td className="px-3 py-1.5">{LABEL[e.name] || e.name.replace(/_/g, " ")}{e.value && Number(e.value) > 0 ? <span className="text-muted"> · ₹{Math.round(Number(e.value)).toLocaleString("en-IN")}</span> : null}{e.name === "search" && e.props?.search_term ? <span className="text-muted"> “{String(e.props.search_term)}”</span> : null}</td>
                <td className="max-w-[200px] truncate px-3 py-1.5 font-mono text-xs">{e.path}</td>
                <td className="whitespace-nowrap px-3 py-1.5 text-xs text-muted">{e.device}{e.city ? ` · ${e.city}` : ""} · {String(e.visitor_id || "").slice(0, 5)}</td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
    </>
  );
}
