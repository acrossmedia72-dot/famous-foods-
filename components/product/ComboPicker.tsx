"use client";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { productSlot } from "@/lib/mediaSlots";
import { useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { products } from "@/lib/catalog";
import { cx, formatINR } from "@/lib/format";
import { unitPrice } from "@/lib/pricing";
import { useAddToCart } from "@/lib/useAddToCart";
import { VegDot } from "@/components/ui/brand";

export function ComboPicker({ combo }: { combo: Product }) {
  const pick = combo.combo!.pick!;
  const options = products.filter((p) => pick.categories.includes(p.category));
  const [chosen, setChosen] = useState<string[]>([]);
  const [diet, setDiet] = useState<"all" | "veg" | "nonveg">("all");
  const ref = useRef<HTMLButtonElement>(null);
  const add = useAddToCart();
  const full = chosen.length === pick.count;
  const price = full ? unitPrice(combo, combo.variants[0].size, chosen) : null;
  const toggle = (id: string) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length < pick.count ? [...c, id] : c));
  const shown = options.filter((p) => diet === "all" || (diet === "veg" ? p.isVeg : !p.isVeg));
  return (
    <div className="card rounded-2xl p-4 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-xl text-text">Pick any {pick.count} masalas</p>
        <div className="glass flex gap-1 rounded-full p-1 font-mono text-[11px] tracking-[0.1em]">
          {(["all", "veg", "nonveg"] as const).map((d) => <button key={d} onClick={() => setDiet(d)} aria-pressed={diet === d} className={cx("h-9 rounded-full px-3 transition", diet === d ? "bg-blue/25 text-text" : "text-dim")}>{d === "all" ? "All" : d === "veg" ? "Veg" : "Non-Veg"}</button>)}
        </div>
      </div>
      <div className="mt-6 flex items-center gap-5" aria-live="polite">
        <div className="relative h-24 w-24 shrink-0">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
            <circle cx="50" cy="50" r="42" fill="none" stroke="#F3EBDD" strokeWidth="6" />
            <circle cx="50" cy="50" r="42" fill="none" stroke="#AF2620" strokeWidth="6" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - chosen.length / pick.count} style={{ transition: "stroke-dashoffset .7s var(--ease)" }} />
            
          </svg>
          <span className="absolute inset-0 grid place-items-center font-mono text-xl text-text">{chosen.length}<span className="text-dim">/{pick.count}</span></span>
        </div>
        <div>
          <p className="font-medium">{chosen.length} of {pick.count} chosen</p>
          {full ? <p className="mono-label mt-1 text-[10.5px] text-veg">◆ {Math.round(combo.combo!.discount * 100)}% off applied</p> : <p className="mono-label mt-1 text-[10.5px] text-dim">Choose {pick.count - chosen.length} more</p>}
        </div>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {shown.map((p) => {
          const on = chosen.includes(p.id);
          const disabled = !on && full;
          return (
            <li key={p.id}>
              <button type="button" aria-pressed={on} disabled={disabled} onClick={() => toggle(p.id)} className={cx("relative flex w-full flex-col items-center rounded-xl border p-2 text-center text-sm font-semibold transition", on ? "border-blue-glow/70 bg-blue/15" : "border-line bg-surface hover:border-line-2", disabled && "opacity-40")}>
                <span className="relative aspect-square w-full overflow-hidden rounded-xl"><MediaSlot id={productSlot(p.slug)} fill compact reveal={false} label={p.name} sizes="140px" /></span>
                <span className="mt-2 flex items-center gap-1 leading-tight"><VegDot veg={p.isVeg} size={11} />{p.name.replace(/ Masala$/, "")}</span>
                {on && <span className="absolute right-2 top-2 grid h-7 w-7 rotate-45 place-items-center rounded-xl bg-blue text-text"><span className="-rotate-45 text-xs">✓</span></span>}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <p className="text-3xl">{price ? <><span className="price">{formatINR(price.price)}</span> <span className="price text-sm text-dim line-through">{formatINR(price.mrp)}</span></> : <span className="text-base font-semibold text-dim">Choose {pick.count - chosen.length} more</span>}</p>
        <button ref={ref} disabled={!full} onClick={() => { add(combo.id, combo.variants[0].size, 1, { picks: chosen, from: ref.current }); setChosen([]); }} className="btn btn-red h-12 rounded-full px-7 font-semibold disabled:opacity-40">Add box to cart</button>
      </div>
    </div>
  );
}
