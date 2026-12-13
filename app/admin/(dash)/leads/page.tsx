import type { Metadata } from "next";
import Link from "next/link";
import { getRange } from "@/lib/server/admin-range";
import { query } from "@/lib/server/db";
import { Card, PageHead, Table, int, when } from "@/components/admin/ui";
import { StatusSelect } from "@/components/admin/client";
import { waTo } from "@/components/admin/wa";

export const metadata: Metadata = { title: "Leads" };
const TYPES = ["wholesale", "contact", "newsletter", "back_in_stock"];
type Lead = { id: string; ts: string; type: string; status: string; name: string | null; phone: string | null; email: string | null; business: string | null; city: string | null; data: Record<string, unknown> | null };

const summary = (l: Lead) => {
  const d = l.data || {};
  if (l.type === "wholesale") return [d.business_type, Array.isArray(d.products) ? d.products.join(", ") : "", d.quantity && `qty ${d.quantity}`, d.sample ? "wants sample" : ""].filter(Boolean).join(" · ");
  if (l.type === "back_in_stock") return `${d.product ?? ""} ${d.size ?? ""}`;
  if (l.type === "contact") return `${d.subject ?? ""}: ${String(d.message ?? "").slice(0, 80)}`;
  return String(d.source ?? "");
};

export default async function Leads(props: PageProps<"/admin/leads">) {
  const sp = await props.searchParams;
  const type = typeof sp.type === "string" && TYPES.includes(sp.type) ? sp.type : "";
  const r = await getRange();
  const params: unknown[] = [r.from, r.to];
  if (type) params.push(type);
  const rows = await query<Lead>(`SELECT id, ts, type, status, name, phone, email, business, city, data FROM leads WHERE ts >= $1 AND ts < $2 ${type ? "AND type = $3" : ""} ORDER BY (status = 'new') DESC, ts DESC LIMIT 300`, params);
  const counts = await query<{ type: string; c: string }>(`SELECT type, COUNT(*) c FROM leads WHERE ts >= $1 AND ts < $2 GROUP BY 1`, [r.from, r.to]);
  const cm = Object.fromEntries(counts.map((c) => [c.type, Number(c.c)]));
  return (
    <>
      <PageHead title="Leads" sub="Wholesale enquiries, contact messages, newsletter sign-ups and back-in-stock requests.">
        <a href="/api/admin/export?type=leads" className="inline-flex min-h-11 items-center rounded-xl border border-line bg-white px-3 text-sm font-semibold">Download CSV</a>
      </PageHead>
      <Card>
        <div className="-mx-1 mb-3 flex gap-1 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by type">
          {["", ...TYPES].map((t) => <Link key={t || "all"} href={t ? `/admin/leads?type=${t}` : "/admin/leads"} aria-current={type === t ? "true" : undefined} className={`inline-flex min-h-11 shrink-0 items-center gap-1 rounded-xl px-3 text-sm capitalize ${type === t ? "bg-ink text-white" : "bg-cream"}`}>{(t || "all").replace(/_/g, " ")} <span className="tabular-nums opacity-70">{t ? cm[t] || 0 : counts.reduce((s, c) => s + Number(c.c), 0)}</span></Link>)}
        </div>
        <Table empty={!rows.length} head={["When", "Type", "Who", "Details", "Status", ""]} minW={900}>
          {rows.map((l) => (
            <tr key={l.id}>
              <td className="whitespace-nowrap px-3 py-2">{when(l.ts)}</td>
              <td className="px-3 py-2 capitalize">{l.type.replace(/_/g, " ")}</td>
              <td className="px-3 py-2">{l.name || l.email || (l.phone ? `+91 ${l.phone.slice(-10)}` : "Anonymous")}{(l.business || l.city) && <span className="block text-xs text-muted">{[l.business, l.city].filter(Boolean).join(", ")}</span>}{l.name && l.phone && <span className="block text-xs text-muted">+91 {l.phone.slice(-10)}</span>}</td>
              <td className="max-w-[280px] truncate px-3 py-2 text-muted" title={summary(l)}>{summary(l)}</td>
              <td className="px-3 py-2"><StatusSelect id={l.id} kind="lead" value={l.status} options={["new", "contacted", "won", "lost"]} /></td>
              <td className="whitespace-nowrap px-3 py-2">
                {l.phone && <a href={waTo(l.phone, `Hi ${l.name?.split(" ")[0] || ""}, this is Famous Foods replying to your ${l.type.replace(/_/g, " ")} enquiry.`)} target="_blank" rel="noopener noreferrer" className="mr-1 inline-flex min-h-11 items-center rounded-xl bg-[#25D366]/15 px-3 text-sm font-semibold text-[#126b34]">WhatsApp</a>}
                {l.phone && <a href={`tel:+91${l.phone.replace(/\D/g, "").slice(-10)}`} className="inline-flex min-h-11 items-center rounded-xl border border-line px-3 text-sm font-semibold">Call</a>}
                {!l.phone && l.email && <a href={`mailto:${l.email}`} className="inline-flex min-h-11 items-center rounded-xl border border-line px-3 text-sm font-semibold">Email</a>}
              </td>
            </tr>
          ))}
        </Table>
        <p className="mt-2 text-xs text-muted">{int(rows.length)} shown. Back-in-stock requests come from the “Notify me on WhatsApp” button, so the phone arrives in your WhatsApp chat.</p>
      </Card>
    </>
  );
}
