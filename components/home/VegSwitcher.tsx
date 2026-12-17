"use client";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { cx } from "@/lib/format";
import { VegDot } from "@/components/ui/brand";
import { ProductCard } from "@/components/product/ProductCard";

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
        {list.map((p) => <ProductCard key={p.id} product={p} list={isVeg ? "home_veg_masalas" : "home_nonveg_masalas"} />)}
      </div>
    </div>
  );
}
