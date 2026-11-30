"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Client } from "@/lib/types";
import cities from "@/data/cities.json";
import { cx } from "@/lib/format";

// Simplified, stylised outline of India (lat, lng) — decorative only.
const outline: [number, number][] = [[35.5,74],[36.9,75.5],[35.8,77.8],[34.5,78.9],[32.5,79.3],[31,79],[30.2,80.9],[28.6,80.5],[27.3,83.5],[26.6,85.8],[26.5,88],[27.9,88.2],[28.1,88.8],[26.9,89.8],[26.8,92],[28.2,93],[29.3,94.6],[29,96.2],[28.2,97.4],[27.2,96.9],[26,95.2],[24.5,94.2],[23.9,93.4],[22,93.2],[23.2,92.3],[24.6,92.2],[25.2,92],[25.2,90],[26,89.8],[25.4,88.5],[24.3,88.7],[22.6,88.9],[21.6,88.2],[21.5,87],[20.3,86.7],[19.3,85],[18,83.5],[17,82.3],[16,81.2],[15.5,80.2],[13.3,80.3],[12,79.9],[10.3,79.8],[9.2,79],[8.1,77.5],[8.9,76.5],[10.5,75.9],[12,75],[14,74.4],[15.5,73.8],[17.5,73.2],[19,72.8],[20.7,72.9],[22.2,72.6],[21,72.1],[20.9,70.5],[21.9,69.2],[22.4,69],[23,68.5],[23.7,68.3],[24.3,68.8],[24.3,71.1],[25.4,70.6],[26.6,70],[27.8,70.6],[28,71.9],[29.2,73.3],[30,73.9],[31,74.6],[32.2,74.8],[32.9,74],[34,73.9]];
const proj = (lat: number, lng: number) => [(lng - 68) * 10, (37.5 - lat) * 10] as const;
const path = "M" + outline.map(([la, ln]) => proj(la, ln).map((n) => n.toFixed(1)).join(" ")).join("L") + "Z";

export function WhereOurProductsGo({ clients }: { clients: Client[] }) {
  const [city, setCity] = useState<string | null>(null);
  const served = cities.filter((c) => clients.some((x) => x.city === c.city));
  const list = city ? clients.filter((c) => c.city === city) : clients;
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(280px,380px)_1fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[16px] bg-white p-5 shadow-soft">
          <svg viewBox="-5 -5 310 310" className="w-full" role="img" aria-label="Map of India showing cities we supply">
            <path d={path} fill="#F1E8DA" stroke="#035C88" strokeOpacity=".35" strokeWidth="1.2" strokeLinejoin="round" />
            {served.map((c) => {
              const [x, y] = proj(c.lat, c.lng);
              const on = city === c.city;
              return (
                <g key={c.city} transform={`translate(${x} ${y})`} className="cursor-pointer" role="button" tabIndex={0} aria-label={`Show places in ${c.city}`} aria-pressed={on}
                  onClick={() => setCity(on ? null : c.city)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setCity(on ? null : c.city))}>
                  <circle r="9" fill="#048ECF" opacity=".25"><animate attributeName="r" values="4;12;4" dur="2.4s" repeatCount="indefinite" /><animate attributeName="opacity" values=".45;0;.45" dur="2.4s" repeatCount="indefinite" /></circle>
                  <rect x="-4.5" y="-4.5" width="9" height="9" transform="rotate(45)" fill={on ? "#AF2620" : "#048ECF"} stroke="#fff" strokeWidth="1.5" />
                  <circle r="14" fill="transparent" />
                </g>
              );
            })}
          </svg>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <button onClick={() => setCity(null)} aria-pressed={!city} className={cx("h-9 rounded-full px-3 text-sm font-bold", !city ? "bg-blue-deep text-white" : "bg-sand")}>All cities</button>
            {served.map((c) => <button key={c.city} onClick={() => setCity(c.city)} aria-pressed={city === c.city} className={cx("h-9 rounded-full px-3 text-sm font-bold", city === c.city ? "bg-blue-deep text-white" : "bg-sand")}>{c.city}</button>)}
          </div>
        </div>
      </div>
      <div className="columns-1 gap-4 sm:columns-2 xl:columns-3" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {list.map((c, i) => (
            <motion.article key={c.name} layout initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="group relative mb-4 break-inside-avoid overflow-hidden rounded-[14px] bg-ink text-white shadow-soft">
              <div className={cx("relative", i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]")}>
                <Image src={c.image} alt={`${c.name}, ${c.city}`} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider backdrop-blur">{c.type}</span>
                <h3 className="mt-2 text-xl font-bold">{c.name}</h3>
                <p className="text-sm text-white/80">{c.area}, {c.city}</p>
                <p className="mt-1 text-sm text-white/80">Supplying {c.productsSupplied.join(" & ")} since {c.since}</p>
                <div className="mt-3 flex max-h-0 flex-wrap gap-1.5 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 group-focus-within:max-h-20 group-focus-within:opacity-100">
                  {c.productsSupplied.map((p) => <span key={p} className="rounded-full bg-turmeric px-2.5 py-0.5 text-xs font-bold text-ink">{p}</span>)}
                </div>
                {c.placeholder && <p className="mt-2 text-[0.7rem] uppercase tracking-wider text-white/50">Placeholder card</p>}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
