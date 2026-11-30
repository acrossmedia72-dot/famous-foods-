"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { clientSlot } from "@/lib/mediaSlots";
import type { Client } from "@/lib/types";
import cities from "@/data/cities.json";
import { cx } from "@/lib/format";

// Simplified, stylised outline of India (lat, lng) — decorative only.
const outline: [number, number][] = [[35.5,74],[36.9,75.5],[35.8,77.8],[34.5,78.9],[32.5,79.3],[31,79],[30.2,80.9],[28.6,80.5],[27.3,83.5],[26.6,85.8],[26.5,88],[27.9,88.2],[28.1,88.8],[26.9,89.8],[26.8,92],[28.2,93],[29.3,94.6],[29,96.2],[28.2,97.4],[27.2,96.9],[26,95.2],[24.5,94.2],[23.9,93.4],[22,93.2],[23.2,92.3],[24.6,92.2],[25.2,92],[25.2,90],[26,89.8],[25.4,88.5],[24.3,88.7],[22.6,88.9],[21.6,88.2],[21.5,87],[20.3,86.7],[19.3,85],[18,83.5],[17,82.3],[16,81.2],[15.5,80.2],[13.3,80.3],[12,79.9],[10.3,79.8],[9.2,79],[8.1,77.5],[8.9,76.5],[10.5,75.9],[12,75],[14,74.4],[15.5,73.8],[17.5,73.2],[19,72.8],[20.7,72.9],[22.2,72.6],[21,72.1],[20.9,70.5],[21.9,69.2],[22.4,69],[23,68.5],[23.7,68.3],[24.3,68.8],[24.3,71.1],[25.4,70.6],[26.6,70],[27.8,70.6],[28,71.9],[29.2,73.3],[30,73.9],[31,74.6],[32.2,74.8],[32.9,74],[34,73.9]];
const proj = (lat: number, lng: number) => [(lng - 68) * 10, (37.5 - lat) * 10] as const;
function inside([x, y]: readonly [number, number], poly: (readonly [number, number])[]) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
const path = "M" + outline.map(([la, ln]) => proj(la, ln).map((n) => n.toFixed(1)).join(" ")).join("L") + "Z";

export function WhereOurProductsGo({ clients }: { clients: Client[] }) {
  const [city, setCity] = useState<string | null>(null);
  const served = cities.filter((c) => clients.some((x) => x.city === c.city));
  const list = city ? clients.map((c, i) => ({ c, i })).filter(({ c }) => c.city === city) : clients.map((c, i) => ({ c, i }));
  // Dot-matrix India: sample a grid inside the outline.
  const dots = useMemo(() => {
    const poly = outline.map(([la, ln]) => proj(la, ln));
    const out: [number, number][] = [];
    for (let y = 2; y < 300; y += 6) for (let x = 2; x < 300; x += 6) if (inside([x, y], poly)) out.push([x, y]);
    return out;
  }, []);
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(300px,420px)_1fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="glass-strong rounded-[28px] p-5">
          <div className="flex items-center justify-between"><p className="mono-label text-dim">[ India · {served.length} cities ]</p><p className="mono-label text-red-glow">● Live</p></div>
          <svg viewBox="-5 -5 310 310" className="mt-3 w-full" role="img" aria-label="Map of India showing cities we supply">
            {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.25" fill="#F4EFE6" opacity=".22" />)}
            <path d={path} fill="none" stroke="#F4EFE6" strokeOpacity=".08" strokeWidth="1" />
            {served.map((c) => {
              const [x, y] = proj(c.lat, c.lng);
              const on = city === c.city;
              return (
                <g key={c.city} transform={`translate(${x} ${y})`} className="cursor-pointer" role="button" tabIndex={0} aria-label={`Show places in ${c.city}`} aria-pressed={on}
                  onClick={() => setCity(on ? null : c.city)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setCity(on ? null : c.city))}>
                  <circle r="10" fill={on ? "#FF4A3D" : "#27B4FF"} opacity=".3"><animate attributeName="r" values="3;14;3" dur="2.4s" repeatCount="indefinite" /><animate attributeName="opacity" values=".55;0;.55" dur="2.4s" repeatCount="indefinite" /></circle>
                  <rect x="-3.5" y="-3.5" width="7" height="7" transform="rotate(45)" fill={on ? "#FF4A3D" : "#27B4FF"} style={{ filter: `drop-shadow(0 0 4px ${on ? "#FF4A3D" : "#27B4FF"})` }} />
                  <circle r="14" fill="transparent" />
                </g>
              );
            })}
          </svg>
          <div className="mt-4 flex flex-wrap gap-1.5">
            <button onClick={() => setCity(null)} aria-pressed={!city} className={cx("mono-label h-9 rounded-full border px-3 text-[10px] transition", !city ? "border-red-glow/60 bg-red/25 text-text" : "border-line-2 text-dim hover:text-text")}>All cities</button>
            {served.map((c) => <button key={c.city} onClick={() => setCity(c.city)} aria-pressed={city === c.city} className={cx("mono-label h-9 rounded-full border px-3 text-[10px] transition", city === c.city ? "border-red-glow/60 bg-red/25 text-text" : "border-line-2 text-dim hover:text-text")}>{c.city}</button>)}
          </div>
        </div>
      </div>
      <div className="columns-1 gap-4 sm:columns-2 xl:columns-3" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {list.map(({ c, i }, k) => (
            <motion.article key={c.name} layout initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.7, delay: (k % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="spotlight spotlight-red glass group relative mb-4 break-inside-avoid overflow-hidden rounded-[24px] p-2">
              <div className="relative overflow-hidden rounded-[18px]">
                <MediaSlot id={clientSlot(i)} ratio={i % 3 === 0 ? "3:4" : i % 3 === 1 ? "1:1" : "4:5"} label={`${c.name} — photo of the place`} sizes="(max-width:640px) 100vw, 33vw" className="transition-transform duration-700 group-hover:scale-[1.05]" />
              </div>
              <div className="p-3">
                <span className="mono-label rounded-full border border-red-glow/40 bg-red/20 px-2.5 py-1 text-[10px]">{c.type}</span>
                <h3 className="mt-3 text-lg uppercase leading-tight">{c.name}</h3>
                <p className="mono-label mt-1 text-[10px] text-dim">{c.area}, {c.city}</p>
                <p className="mt-2 text-sm text-dim">Supplying {c.productsSupplied.join(" & ")} since {c.since}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.productsSupplied.map((p) => <span key={p} className="mono-label rounded-full border border-line-2 bg-surface px-2.5 py-1 text-[9.5px] text-text">{p}</span>)}
                </div>
                {c.placeholder && <p className="mono-label mt-3 text-[9.5px] text-dim/70">Placeholder card</p>}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
