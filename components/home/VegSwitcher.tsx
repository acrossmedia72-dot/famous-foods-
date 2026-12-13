"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { cx, formatINR } from "@/lib/format";
import { productSlot } from "@/lib/mediaSlots";
import { useAddToCart } from "@/lib/useAddToCart";
import { useHydrated, useShop } from "@/lib/store";
import { VegDot } from "@/components/ui/brand";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { QtyStepper } from "@/components/product/ProductCard";

function Pack({ p }: { p: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const add = useAddToCart();
  const hydrated = useHydrated();
  const v = p.variants[0];
  const line = useShop((s) => s.cart.find((c) => c.id === p.id && c.size === v.size && !c.picks));
  const setQty = useShop((s) => s.setQty);
  return (
    <div className="card card-hover flex h-full flex-col overflow-hidden rounded-2xl">
      <div ref={ref} className="overflow-hidden"><Link href={`/product/${p.slug}`} aria-label={p.name}><MediaSlot id={productSlot(p.slug)} ratio="1:1" label={`${p.name} – pack shot`} alt={`${p.name} pack`} sizes="(max-width:640px) 50vw, 280px" /></Link></div>
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <p className="flex items-start gap-1.5 text-[15px] font-semibold leading-snug"><VegDot veg={p.isVeg} size={12} className="mt-[4px]" /><Link href={`/product/${p.slug}`} className="hover:text-primary">{p.name}</Link></p>
        <p className="text-sm text-muted">Serves 4–5 · {v.size}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="price text-lg">{formatINR(v.price)}</span>
          {hydrated && line ? <QtyStepper small qty={line.qty} onChange={(n) => setQty(line.key, n)} label={p.name} />
            : <button onClick={() => add(p.id, v.size, 1, { from: ref.current })} className="btn btn-primary h-11 px-5 text-sm" aria-label={`Add ${p.name} to cart`}>Add</button>}
        </div>
      </div>
    </div>
  );
}

export function VegSwitcher({ veg, nonVeg }: { veg: Product[]; nonVeg: Product[] }) {
  const [isVeg, setVeg] = useState(true);
  const list = isVeg ? veg : nonVeg;
  return (
    <div>
      <div role="tablist" aria-label="Masala range" className="mb-8 inline-flex rounded-full border border-line bg-white p-1">
        {[true, false].map((v) => (
          <button key={String(v)} role="tab" aria-selected={isVeg === v} onClick={() => setVeg(v)} className={cx("flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors", isVeg === v ? "bg-primary text-white" : "text-ink hover:text-primary")}>
            <VegDot veg={v} size={13} /> {v ? "Veg" : "Non-Veg"}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
        {list.map((p) => <Pack key={p.id} p={p} />)}
      </div>
    </div>
  );
}
