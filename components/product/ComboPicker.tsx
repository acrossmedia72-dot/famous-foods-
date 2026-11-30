"use client";
import Image from "next/image";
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
    <div className="rounded-[14px] bg-white p-4 shadow-soft sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-serif text-xl font-semibold text-blue-deep">Pick any {pick.count} masalas</p>
        <div className="flex gap-1 rounded-full bg-sand p-1 text-sm font-bold">
          {(["all", "veg", "nonveg"] as const).map((d) => <button key={d} onClick={() => setDiet(d)} aria-pressed={diet === d} className={cx("h-9 rounded-full px-3", diet === d && "bg-white shadow-soft")}>{d === "all" ? "All" : d === "veg" ? "Veg" : "Non-Veg"}</button>)}
        </div>
      </div>
      <div className="mt-4" aria-live="polite">
        <div className="flex justify-between text-sm font-semibold"><span>{chosen.length} of {pick.count} chosen</span>{full && <span className="text-veg">{Math.round(combo.combo!.discount * 100)}% off applied</span>}</div>
        <div className="mt-2 flex gap-1.5">{Array.from({ length: pick.count }, (_, i) => <span key={i} className={cx("h-2 flex-1 rounded-full transition-colors duration-300", i < chosen.length ? "bg-blue" : "bg-sand")} />)}</div>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {shown.map((p) => {
          const on = chosen.includes(p.id);
          const disabled = !on && full;
          return (
            <li key={p.id}>
              <button type="button" aria-pressed={on} disabled={disabled} onClick={() => toggle(p.id)} className={cx("relative flex w-full flex-col items-center rounded-[10px] border-2 p-2 text-center text-sm font-semibold transition", on ? "border-blue bg-blue/5" : "border-transparent bg-sand/70 hover:border-ink/15", disabled && "opacity-40")}>
                <span className="relative aspect-square w-full overflow-hidden rounded-[8px]"><Image src={p.images[0]} alt="" fill sizes="140px" className="object-cover" /></span>
                <span className="mt-2 flex items-center gap-1 leading-tight"><VegDot veg={p.isVeg} size={11} />{p.name.replace(/ Masala$/, "")}</span>
                {on && <span className="absolute right-2 top-2 grid h-7 w-7 rotate-45 place-items-center rounded-[6px] bg-blue text-white"><span className="-rotate-45 text-xs">✓</span></span>}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
        <p className="text-2xl font-extrabold text-red">{price ? <>{formatINR(price.price)} <span className="text-base font-normal text-ink-soft line-through">{formatINR(price.mrp)}</span></> : <span className="text-base font-semibold text-ink-soft">Choose {pick.count - chosen.length} more</span>}</p>
        <button ref={ref} disabled={!full} onClick={() => { add(combo.id, combo.variants[0].size, 1, { picks: chosen, from: ref.current }); setChosen([]); }} className="h-12 rounded-full bg-red px-7 font-bold text-white hover:bg-red-deep disabled:opacity-40">Add box to cart</button>
      </div>
    </div>
  );
}
