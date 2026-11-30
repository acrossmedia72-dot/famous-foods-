"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { cx } from "@/lib/format";
import { ProductCard } from "@/components/product/ProductCard";
import { ChevronLeft, ChevronRight } from "@/components/ui/icons";

const tabs = [
  { id: "all", label: "All", match: () => true },
  { id: "masalas", label: "Masalas", match: (p: Product) => p.category.includes("masalas") },
  { id: "pastes", label: "Pastes & Birista", match: (p: Product) => ["ginger-garlic-paste", "birista"].includes(p.category) },
  { id: "ghee", label: "Ghee & Chai", match: (p: Product) => ["ghee", "chai-patti"].includes(p.category) },
];

export function Bestsellers({ products }: { products: Product[] }) {
  const [tab, setTab] = useState("all");
  const ref = useRef<HTMLDivElement>(null);
  const list = products.filter(tabs.find((t) => t.id === tab)!.match).sort((a, b) => b.popularity - a.popularity).slice(0, 10);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Bestseller categories" className="flex gap-1 overflow-x-auto rounded-full bg-sand p-1 no-scrollbar">
          {tabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={cx("relative h-10 shrink-0 rounded-full px-4 text-sm font-bold transition", tab === t.id ? "text-white" : "text-ink hover:text-blue-deep")}>
              {tab === t.id && <motion.span layoutId="tabpill" className="absolute inset-0 rounded-full bg-blue-deep" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
        <div className="hidden gap-2 sm:flex">
          <button onClick={() => scroll(-1)} aria-label="Scroll left" className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 hover:bg-sand"><ChevronLeft /></button>
          <button onClick={() => scroll(1)} aria-label="Scroll right" className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 hover:bg-sand"><ChevronRight /></button>
        </div>
      </div>
      <div ref={ref} role="tabpanel" className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 no-scrollbar sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }} className="w-[68vw] max-w-[290px] shrink-0 snap-start sm:w-[290px]">
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
