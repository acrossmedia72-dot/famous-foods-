"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { cx, formatINR } from "@/lib/format";
import { useAddToCart } from "@/lib/useAddToCart";
import { VegDot } from "@/components/ui/brand";
import Link from "next/link";

function Pack({ p }: { p: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const add = useAddToCart();
  const v = p.variants[0];
  return (
    <div className="flex flex-col items-center rounded-[12px] bg-white p-3 text-center shadow-soft">
      <div ref={ref} className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-sand"><Link href={`/product/${p.slug}`} aria-label={p.name}><Image src={p.images[0]} alt={`${p.name} pack`} fill sizes="(max-width:640px) 45vw, 22vw" className="object-cover transition duration-500 hover:scale-105" /></Link></div>
      <p className="mt-3 font-serif font-semibold leading-tight">{p.name.replace(/ Masala$/, "")}</p>
      <p className="text-xs text-ink-soft">Makes 4–5 servings</p>
      <button onClick={() => add(p.id, v.size, 1, { from: ref.current })} className="mt-3 h-10 w-full rounded-full bg-red text-sm font-bold text-white hover:bg-red-deep" aria-label={`Add ${p.name} to cart`}>Add · {formatINR(v.price)}</button>
    </div>
  );
}

export function VegSwitcher({ veg, nonVeg }: { veg: Product[]; nonVeg: Product[] }) {
  const [isVeg, setVeg] = useState(true);
  const list = isVeg ? veg : nonVeg;
  return (
    <div>
      <div className="mb-8 flex justify-center">
        <div role="radiogroup" aria-label="Masala range" className="relative flex rounded-full bg-white p-1.5 shadow-soft">
          <motion.span aria-hidden className={cx("absolute inset-y-1.5 w-[calc(50%-6px)] rounded-full", isVeg ? "bg-veg" : "bg-red-deep")} animate={{ x: isVeg ? 0 : "100%" }} transition={{ type: "spring", stiffness: 380, damping: 30 }} />
          {[true, false].map((v) => (
            <button key={String(v)} role="radio" aria-checked={isVeg === v} onClick={() => setVeg(v)} className={cx("relative z-10 flex h-12 w-40 items-center justify-center gap-2 rounded-full font-bold transition-colors", isVeg === v ? "text-white" : "text-ink")}>
              <VegDot veg={v} size={16} /> {v ? "Veg range" : "Non-Veg range"}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 30, rotate: isVeg ? -4 : 4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -20, scale: 0.9 }} transition={{ duration: 0.35, delay: i * 0.04 }}>
              <Pack p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
