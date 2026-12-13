import { cx, formatINR } from "@/lib/format";

/* Shared, server-safe dashboard building blocks (brand style: white cards on cream, Fraunces headings, tabular numbers). */

export const inr = (v: number) => formatINR(v);
export const int = (v: number) => Math.round(v).toLocaleString("en-IN");
export const pct = (v: number, digits = 1) => `${(v * 100).toFixed(digits)}%`;
export const ms = (v: number) => { const s = Math.round(v / 1000); return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`; };
export const when = (d: string | Date) => new Date(d).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export function PageHead({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="text-[clamp(26px,3vw,34px)] leading-tight">{title}</h1>{sub && <p className="mt-1 text-sm text-muted">{sub}</p>}</div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function Card({ title, children, className, action, id }: { title?: string; children: React.ReactNode; className?: string; action?: React.ReactNode; id?: string }) {
  return (
    <section aria-labelledby={title && id ? id : undefined} className={cx("min-w-0 rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)] sm:p-5", className)}>
      {(title || action) && <div className="mb-3 flex items-center justify-between gap-2">{title && <h2 id={id} className="font-sans text-[15px] font-semibold tracking-normal text-ink">{title}</h2>}{action}</div>}
      {children}
    </section>
  );
}

export function Delta({ cur, prev, invert }: { cur: number; prev: number; invert?: boolean }) {
  if (!prev && !cur) return <span className="text-xs text-muted">—</span>;
  if (!prev) return <span className="text-xs text-muted">new</span>;
  const d = (cur - prev) / prev;
  const good = invert ? d < 0 : d > 0;
  const flat = Math.abs(d) < 0.005;
  return (
    <span className={cx("inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums", flat ? "bg-beige text-muted" : good ? "bg-[#e7f3e8] text-[#1f5f23]" : "bg-[#fbe9e7] text-[#8f1e19]")}>
      <span aria-hidden>{flat ? "→" : d > 0 ? "▲" : "▼"}</span>{Math.abs(d * 100).toFixed(Math.abs(d) < 0.1 ? 1 : 0)}%
      <span className="sr-only"> vs previous period</span>
    </span>
  );
}

export function Kpi({ label, value, cur = 0, prev, invert, hint }: { label: string; value: string; cur?: number; prev?: number; invert?: boolean; hint?: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)]">
      <p className="text-[13px] font-medium text-muted">{label}</p>
      <p className="mt-1 font-sans text-[clamp(20px,2.2vw,26px)] font-semibold tabular-nums text-ink">{value}</p>
      <div className="mt-1 flex min-h-5 items-center gap-2">{prev !== undefined && <Delta cur={cur} prev={prev} invert={invert} />}{hint && <span className="truncate text-xs text-muted">{hint}</span>}</div>
    </div>
  );
}

export function Empty({ title = "No data yet", children }: { title?: string; children?: React.ReactNode }) {
  return (
    <div className="grid place-items-center rounded-xl border border-dashed border-line-2 bg-cream/60 px-4 py-8 text-center">
      <p className="font-semibold text-ink">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted">{children || "Nothing in this date range. Try a longer range."}</p>
    </div>
  );
}

/** Horizontal bar list — single series, magnitude by length, value text in ink. */
export function BarList({ rows, format = int, empty }: { rows: { label: string; value: number; sub?: string; href?: string }[]; format?: (v: number) => string; empty?: string }) {
  if (!rows.length) return <Empty>{empty}</Empty>;
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <ul className="space-y-1.5">
      {rows.map((r) => (
        <li key={r.label} className="relative" title={`${r.label}: ${format(r.value)}${r.sub ? ` · ${r.sub}` : ""}`}>
          <span aria-hidden className="absolute inset-y-0 left-0 rounded-md bg-[#d6ecf7]" style={{ width: `${Math.max(2, (r.value / max) * 100)}%` }} />
          <span className="relative flex min-h-9 items-center justify-between gap-3 px-2.5 text-sm">
            <span className="min-w-0 truncate">{r.label}{r.sub && <span className="ml-1.5 text-muted">{r.sub}</span>}</span>
            <span className="shrink-0 font-semibold tabular-nums">{format(r.value)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Funnel({ steps }: { steps: { label: string; value: number }[] }) {
  const top = steps[0]?.value || 0;
  if (!top) return <Empty>No sessions in this range yet.</Empty>;
  return (
    <ol className="space-y-2">
      {steps.map((s, i) => {
        const prev = i ? steps[i - 1].value : s.value;
        const drop = i && prev ? 1 - s.value / prev : 0;
        return (
          <li key={s.label}>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-sm"><span>{s.label}</span><span className="tabular-nums"><b>{int(s.value)}</b> <span className="text-muted">· {pct(top ? s.value / top : 0, 0)} of sessions</span></span></div>
            <div className="h-6 overflow-hidden rounded-md bg-beige" title={`${s.label}: ${int(s.value)}`}><div className="h-full rounded-md bg-second" style={{ width: `${Math.max(1, (s.value / top) * 100)}%` }} /></div>
            {i > 0 && <p className="mt-0.5 text-xs text-muted">{drop > 0 ? <>↓ {pct(drop, 0)} dropped off from previous step</> : "No drop-off"}</p>}
          </li>
        );
      })}
    </ol>
  );
}

export function Table({ head, children, empty, minW = 640 }: { head: (string | { label: string; right?: boolean })[]; children: React.ReactNode; empty?: boolean; minW?: number }) {
  if (empty) return <Empty />;
  return (
    <div className="-mx-4 overflow-x-auto sm:mx-0">
      <table className="w-full border-collapse text-sm" style={{ minWidth: minW }}>
        <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wide text-muted">{head.map((h) => { const o = typeof h === "string" ? { label: h } : h; return <th key={o.label} scope="col" className={cx("px-3 py-2 font-semibold", o.right && "text-right")}>{o.label}</th>; })}</tr></thead>
        <tbody className="divide-y divide-line tabular-nums">{children}</tbody>
      </table>
    </div>
  );
}

const STATUS_STYLE: Record<string, string> = {
  paid: "bg-[#e7f3e8] text-[#1f5f23]", delivered: "bg-[#e7f3e8] text-[#1f5f23]", shipped: "bg-[#e3f1f9] text-[#03699a]", cod: "bg-[#e3f1f9] text-[#03699a]",
  pending: "bg-[#fff4dc] text-[#7a5200]", failed: "bg-[#fbe9e7] text-[#8f1e19]", cancelled: "bg-beige text-muted", demo: "bg-beige text-muted",
  new: "bg-[#fff4dc] text-[#7a5200]", contacted: "bg-[#e3f1f9] text-[#03699a]", won: "bg-[#e7f3e8] text-[#1f5f23]", lost: "bg-beige text-muted", recovered: "bg-[#e7f3e8] text-[#1f5f23]",
};
export function StatusPill({ s }: { s: string }) {
  return <span className={cx("inline-flex rounded-full px-2 py-0.5 text-xs font-semibold capitalize", STATUS_STYLE[s] || "bg-beige text-muted")}>{s}</span>;
}

export function SetupScreen() {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
      <h1 className="text-3xl">Connect your database</h1>
      <p className="mt-3 text-muted">The dashboard reads orders, visits and leads from a Postgres database. Until one is connected, the shop works normally but nothing is recorded.</p>
      <ol className="mt-5 list-decimal space-y-2 pl-5 text-sm">
        <li>Create a free Postgres database at <b>neon.tech</b> (or add the Neon integration in Vercel → Storage).</li>
        <li>Add its connection string as <code className="rounded bg-beige px-1">DATABASE_URL</code> in Vercel → Project → Settings → Environment Variables.</li>
        <li>Run <code className="rounded bg-beige px-1">DATABASE_URL=… npm run db:migrate</code> once to create the tables.</li>
        <li>Redeploy. Visits and orders start appearing here within a minute.</li>
      </ol>
    </div>
  );
}
