"use client";
import Link from "next/link";
import { LayoutGroup, motion, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { cx, formatINR } from "@/lib/format";
import { productSlot } from "@/lib/mediaSlots";
import { useAddToCart } from "@/lib/useAddToCart";
import { VegDot } from "@/components/ui/brand";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { PlusIcon } from "@/components/ui/icons";

function Pack({ p }: { p: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const add = useAddToCart();
  const v = p.variants[0];
  return (
    <div className="spotlight glass group flex h-full flex-col rounded-[20px] p-2">
      <div ref={ref} className="overflow-hidden rounded-[14px]"><Link href={`/product/${p.slug}`} aria-label={p.name} data-cursor="view"><MediaSlot id={productSlot(p.slug)} ratio="4:5" idAt="bottom" label="Pack shot" alt={`${p.name} pack`} sizes="(max-width:640px) 45vw, 22vw" /></Link></div>
      <div className="flex flex-1 items-end justify-between gap-2 px-2 pb-1.5 pt-3">
        <div className="min-w-0">
          <p className="font-medium leading-tight">{p.name.replace(/ Masala$/, "")}</p>
          <p className="mono-label mt-1 text-[10px] text-dim">Makes 4–5 servings</p>
          <p className="price mt-1.5 text-sm">{formatINR(v.price)}</p>
        </div>
        <button data-cursor="add" onClick={() => add(p.id, v.size, 1, { from: ref.current })} className="btn btn-red btn-plus grid h-11 w-11 shrink-0 place-items-center rounded-full" aria-label={`Add ${p.name} to cart`}><PlusIcon size={18} /></button>
      </div>
    </div>
  );
}

export function VegSwitcher({ veg, nonVeg }: { veg: Product[]; nonVeg: Product[] }) {
  const [isVeg, setVeg] = useState(true);
  const list = isVeg ? veg : nonVeg;
  return (
    <div>
      <div className="mb-10 flex justify-center">
        <div role="radiogroup" aria-label="Masala range" className="glass-strong relative flex rounded-full p-1.5">
          <motion.span aria-hidden className="absolute inset-y-1.5 w-[calc(50%-6px)] rounded-full" animate={{ x: isVeg ? 0 : "100%", backgroundColor: isVeg ? "rgba(61,220,132,.18)" : "rgba(175,38,32,.35)", boxShadow: isVeg ? "0 0 30px -4px rgba(61,220,132,.7), inset 0 0 0 1px rgba(61,220,132,.5)" : "0 0 30px -4px rgba(255,74,61,.7), inset 0 0 0 1px rgba(255,74,61,.5)" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} />
          {[true, false].map((v) => (
            <button key={String(v)} role="radio" aria-checked={isVeg === v} onClick={() => setVeg(v)} className={cx("relative z-10 flex h-14 w-40 items-center justify-center gap-2 rounded-full font-mono text-xs uppercase tracking-[0.12em] transition-colors sm:w-48", isVeg === v ? "text-text" : "text-dim")}>
              <VegDot veg={v} size={14} /> {v ? "Veg range" : "Non-Veg range"}
            </button>
          ))}
        </div>
      </div>
      <LayoutGroup>
        <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.div key={p.id} layout initial={{ opacity: 0, y: 40, scale: 0.94, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }} transition={{ duration: 0.6, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}>
                <Pack p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </div>
  );
}
