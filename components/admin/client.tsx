"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { cx, formatINR } from "@/lib/format";

/* ---------------- navigation ---------------- */
export const NAV = [
  { href: "/admin", label: "Overview", short: "Home", icon: "M3 12l9-8 9 8M5 10v10h14V10" },
  { href: "/admin/orders", label: "Orders", short: "Orders", icon: "M6 7h12l-1 13H7L6 7zm3 0a3 3 0 016 0" },
  { href: "/admin/abandoned", label: "Abandoned checkouts", short: "Abandoned", icon: "M4 5h2l2 11h10l2-8H7M10 20h.01M17 20h.01" },
  { href: "/admin/products", label: "Products", short: "Products", icon: "M4 7l8-4 8 4-8 4-8-4zm0 0v10l8 4 8-4V7" },
  { href: "/admin/customers", label: "Customers", short: "Customers", icon: "M16 19v-1a4 4 0 00-8 0v1M12 11a3 3 0 100-6 3 3 0 000 6" },
  { href: "/admin/traffic", label: "Traffic", short: "Traffic", icon: "M4 19V9m6 10V5m6 14v-7m4 7H2" },
  { href: "/admin/search", label: "Search", short: "Search", icon: "M11 18a7 7 0 110-14 7 7 0 010 14zm9 3l-4.3-4.3" },
  { href: "/admin/marketing", label: "Marketing", short: "Marketing", icon: "M4 10v4l12 5V5L4 10zm12 0h3" },
  { href: "/admin/leads", label: "Leads", short: "Leads", icon: "M4 6h16v12H4zM4 6l8 7 8-7" },
  { href: "/admin/live", label: "Live", short: "Live", icon: "M12 12h.01M8.5 8.5a5 5 0 000 7m7 0a5 5 0 000-7M5.6 5.6a9 9 0 000 12.8m12.8 0a9 9 0 000-12.8" },
];
const Ico = ({ d }: { d: string }) => <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;

export function AdminNav() {
  const path = usePathname();
  const active = (h: string) => (h === "/admin" ? path === "/admin" : path.startsWith(h));
  const primary = ["/admin", "/admin/orders", "/admin/abandoned", "/admin/traffic"];
  const [more, setMore] = useState(false);
  useEffect(() => setMore(false), [path]);
  return (
    <>
      <nav aria-label="Dashboard" className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-line bg-white px-3 py-5 lg:flex">
        <Link href="/admin" className="mb-6 px-3 font-display text-xl text-primary">Famous Foods<span className="block font-sans text-xs font-medium text-muted">Owner dashboard</span></Link>
        <ul className="space-y-0.5">
          {NAV.map((n) => <li key={n.href}><Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={cx("flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium", active(n.href) ? "bg-beige text-primary" : "text-ink hover:bg-cream")}><Ico d={n.icon} />{n.label}</Link></li>)}
        </ul>
        <div className="mt-auto space-y-1 px-1">
          <Link href="/" className="flex min-h-11 items-center rounded-xl px-2 text-sm text-muted hover:bg-cream">← View shop</Link>
          <form action="/api/admin/logout" method="post"><button className="flex min-h-11 w-full items-center rounded-xl px-2 text-left text-sm text-muted hover:bg-cream">Log out</button></form>
        </div>
      </nav>
      {/* Mobile bottom tabs */}
      <nav aria-label="Dashboard" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
        <ul className="grid grid-cols-5">
          {NAV.filter((n) => primary.includes(n.href)).map((n) => (
            <li key={n.href}><Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={cx("flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium", active(n.href) ? "text-primary" : "text-muted")}><Ico d={n.icon} />{n.short}</Link></li>
          ))}
          <li><button type="button" aria-expanded={more} aria-controls="adm-more" onClick={() => setMore((m) => !m)} className={cx("flex min-h-14 w-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium", more || !NAV.filter((n) => primary.includes(n.href)).some((n) => active(n.href)) ? "text-primary" : "text-muted")}><Ico d="M4 6h16M4 12h16M4 18h16" />More</button></li>
        </ul>
        {more && (
          <ul id="adm-more" className="grid grid-cols-2 gap-1 border-t border-line p-2">
            {NAV.filter((n) => !primary.includes(n.href)).map((n) => <li key={n.href}><Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={cx("flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm", active(n.href) ? "bg-beige text-primary" : "text-ink")}><Ico d={n.icon} />{n.label}</Link></li>)}
            <li><Link href="/" className="flex min-h-11 items-center rounded-xl px-3 text-sm text-muted">← View shop</Link></li>
            <li><form action="/api/admin/logout" method="post"><button className="flex min-h-11 w-full items-center rounded-xl px-3 text-left text-sm text-muted">Log out</button></form></li>
          </ul>
        )}
      </nav>
    </>
  );
}

/* ---------------- toolbar: date range + test orders ---------------- */
const setCookie = (k: string, v: string) => { document.cookie = `${k}=${encodeURIComponent(v)}; path=/; max-age=31536000; samesite=strict`; };
const RANGES = [["today", "Today"], ["yesterday", "Yesterday"], ["7d", "7 days"], ["30d", "30 days"], ["90d", "90 days"], ["custom", "Custom"]] as const;

export function RangeBar({ range, test, from, to, label }: { range: string; test: boolean; from?: string; to?: string; label: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [f, setF] = useState(from || ""), [t, setT] = useState(to || "");
  const apply = (fn: () => void) => { fn(); start(() => router.refresh()); };
  return (
    <div className={cx("mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow-card)] transition-opacity", pending && "opacity-60")} aria-busy={pending}>
      <div role="group" aria-label="Date range" className="flex flex-wrap gap-1">
        {RANGES.map(([k, l]) => <button key={k} type="button" aria-pressed={range === k} onClick={() => apply(() => setCookie("ff_adm_range", k))} className={cx("min-h-11 rounded-xl px-3 text-sm font-medium", range === k ? "bg-ink text-white" : "text-ink hover:bg-cream")}>{l}</button>)}
      </div>
      {range === "custom" && (
        <form className="flex flex-wrap items-center gap-1.5" onSubmit={(e) => { e.preventDefault(); apply(() => { setCookie("ff_adm_from", f); setCookie("ff_adm_to", t); }); }}>
          <label className="sr-only" htmlFor="adm-from">From</label><input id="adm-from" type="date" value={f} onChange={(e) => setF(e.target.value)} className="min-h-11 rounded-xl border border-line-2 px-2 text-sm" />
          <span aria-hidden>→</span>
          <label className="sr-only" htmlFor="adm-to">To</label><input id="adm-to" type="date" value={t} onChange={(e) => setT(e.target.value)} className="min-h-11 rounded-xl border border-line-2 px-2 text-sm" />
          <button className="min-h-11 rounded-xl bg-second-text px-3 text-sm font-semibold text-white">Apply</button>
        </form>
      )}
      <span className="hidden text-xs text-muted sm:inline">{label} · compared with the previous period</span>
      <label className="ml-auto flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-2 text-sm">
        <input type="checkbox" checked={test} onChange={(e) => apply(() => setCookie("ff_adm_test", e.target.checked ? "1" : "0"))} className="h-5 w-5 accent-[var(--second-text)]" />
        Include test orders
      </label>
    </div>
  );
}

/* ---------------- line/area chart with crosshair tooltip ---------------- */
type Pt = { label: string; value: number };
export function TrendChart({ points, kind = "number", title, height = 200 }: { points: Pt[]; kind?: "inr" | "number"; title: string; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(320);
  const [hover, setHover] = useState<number | null>(null);
  useEffect(() => { const el = ref.current; if (!el) return; const ro = new ResizeObserver(([e]) => setW(e.contentRect.width)); ro.observe(el); return () => ro.disconnect(); }, []);
  const fmt = (v: number) => (kind === "inr" ? formatINR(v) : Math.round(v).toLocaleString("en-IN"));
  const total = points.reduce((s, p) => s + p.value, 0);
  const max = Math.max(...points.map((p) => p.value), 1);
  const nice = niceMax(max);
  const padL = 8, padR = 8, padT = 12, padB = 24;
  const iw = Math.max(10, w - padL - padR), ih = height - padT - padB;
  const x = (i: number) => padL + (points.length <= 1 ? iw / 2 : (i / (points.length - 1)) * iw);
  const y = (v: number) => padT + ih - (v / nice) * ih;
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join("");
  const area = points.length ? `${line}L${x(points.length - 1)},${padT + ih}L${x(0)},${padT + ih}Z` : "";
  const tickEvery = Math.max(1, Math.ceil(points.length / Math.max(2, Math.floor(iw / 70))));
  const onMove = (e: React.PointerEvent) => {
    const r = (e.currentTarget as SVGElement).getBoundingClientRect();
    const rel = (e.clientX - r.left - padL) / iw;
    setHover(Math.max(0, Math.min(points.length - 1, Math.round(rel * (points.length - 1)))));
  };
  if (!total) return <div className="grid h-[160px] place-items-center rounded-xl border border-dashed border-line-2 bg-cream/60 text-sm text-muted">No {title.toLowerCase()} in this range yet.</div>;
  const h = hover != null ? points[hover] : null;
  return (
    <div ref={ref} className="relative w-full min-w-0 overflow-hidden">
      <svg width={w} height={height} role="img" aria-label={`${title}: ${fmt(total)} total over ${points.length} periods`} onPointerMove={onMove} onPointerLeave={() => setHover(null)} className="block touch-none">
        {[0, 0.5, 1].map((g) => <g key={g}><line x1={padL} x2={padL + iw} y1={y(nice * g)} y2={y(nice * g)} stroke="#efe6d8" strokeWidth="1" /><text x={padL + 2} y={y(nice * g) - 3} fontSize="10" fill="#6b5e52">{fmt(nice * g)}</text></g>)}
        <path d={area} fill="#048ecf" opacity="0.1" />
        <path d={line} fill="none" stroke="#048ecf" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p, i) => i % tickEvery === 0 && <text key={i} x={x(i)} y={height - 6} fontSize="10" fill="#6b5e52" textAnchor={i === 0 ? "start" : i === points.length - 1 ? "end" : "middle"}>{p.label}</text>)}
        {h && hover != null && <g><line x1={x(hover)} x2={x(hover)} y1={padT} y2={padT + ih} stroke="#2b2420" strokeOpacity="0.3" strokeDasharray="3 3" /><circle cx={x(hover)} cy={y(h.value)} r="5" fill="#048ecf" stroke="#fff" strokeWidth="2" /></g>}
      </svg>
      {h && hover != null && (
        <div role="status" className="pointer-events-none absolute top-0 z-10 rounded-lg border border-line bg-white px-2.5 py-1.5 text-xs shadow-[var(--shadow-hover)]" style={{ left: Math.min(Math.max(0, x(hover) - 60), w - 130) }}>
          <p className="text-muted">{h.label}</p><p className="font-semibold tabular-nums text-ink">{fmt(h.value)} <span className="font-normal text-muted">{title.toLowerCase()}</span></p>
        </div>
      )}
      <details className="mt-2 text-xs text-muted"><summary className="cursor-pointer">Show as table</summary>
        <table className="mt-2 w-full tabular-nums"><tbody>{points.filter((p) => p.value).map((p) => <tr key={p.label}><td className="py-0.5">{p.label}</td><td className="text-right">{fmt(p.value)}</td></tr>)}</tbody></table>
      </details>
    </div>
  );
}
function niceMax(v: number) { const p = Math.pow(10, Math.floor(Math.log10(v))); const m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; }

/* ---------------- small actions ---------------- */
export function StatusSelect({ id, value, kind, options }: { id: string; value: string; kind: "order" | "lead" | "recovery"; options: string[] }) {
  const router = useRouter();
  const [v, setV] = useState(value);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);
  return (
    <span className="inline-flex items-center gap-1">
      <label className="sr-only" htmlFor={`st-${kind}-${id}`}>Status</label>
      <select id={`st-${kind}-${id}`} value={v} disabled={busy} onChange={async (e) => {
        const nv = e.target.value; const old = v; setV(nv); setBusy(true); setErr(false);
        const r = await fetch("/api/admin/update", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, id, status: nv }) }).catch(() => null);
        setBusy(false); if (!r?.ok) { setV(old); setErr(true); } else router.refresh();
      }} className="min-h-11 rounded-xl border border-line-2 bg-white px-2 text-sm capitalize">
        {options.map((o) => <option key={o} value={o}>{o || "—"}</option>)}
      </select>
      {err && <span role="alert" className="text-xs text-primary">Not saved</span>}
    </span>
  );
}

export function AutoRefresh({ seconds = 15 }: { seconds?: number }) {
  const router = useRouter();
  const [at, setAt] = useState<string>("");
  useEffect(() => {
    setAt(new Date().toLocaleTimeString("en-IN"));
    const t = setInterval(() => { if (document.visibilityState === "visible") { router.refresh(); setAt(new Date().toLocaleTimeString("en-IN")); } }, seconds * 1000);
    return () => clearInterval(t);
  }, [router, seconds]);
  return <p className="text-xs text-muted" aria-live="polite"><span className="mr-1.5 inline-block h-2 w-2 animate-pulse rounded-full bg-veg" aria-hidden />Refreshes every {seconds}s · updated {at}</p>;
}
