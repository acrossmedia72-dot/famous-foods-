"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { cx } from "@/lib/format";
import { ProductCard } from "@/components/product/ProductCard";

const tabs = [
  { id: "all", label: "All", match: () => true },
  { id: "masalas", label: "Masalas", match: (p: Product) => p.category.includes("masalas") },
  { id: "pastes", label: "Pastes & Birista", match: (p: Product) => ["ginger-garlic-paste", "birista"].includes(p.category) },
  { id: "ghee", label: "Ghee & Chai", match: (p: Product) => ["ghee", "chai-patti"].includes(p.category) },
];

export function Bestsellers({ products }: { products: Product[] }) {
  const [tab, setTab] = useState("all");
  const list = products.filter(tabs.find((t) => t.id === tab)!.match).sort((a, b) => b.popularity - a.popularity).slice(0, 8);
  return (
    <div>
      <div role="tablist" aria-label="Bestseller categories" className="glass mb-8 inline-flex max-w-full gap-1 overflow-x-auto rounded-full p-1 no-scrollbar">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={cx("relative h-11 shrink-0 rounded-full px-5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors", tab === t.id ? "text-text" : "text-dim hover:text-text")}>
            {tab === t.id && <motion.span layoutId="tabpill" className="absolute inset-0 rounded-full border border-blue-glow/60 bg-blue/25 shadow-[0_0_24px_-4px_rgba(39,180,255,.8)]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>
      <motion.div layout role="tabpanel" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div key={p.id} layout initial={{ opacity: 0, y: 40, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-40px" }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.7, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}>
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
