"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { Category, Product } from "@/lib/types";
import { cx } from "@/lib/format";
import { minPrice } from "@/lib/pricing";
import { waLink } from "@/lib/whatsapp";
import { ProductCard } from "./ProductCard";
import { CloseIcon, FilterIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Dialog } from "@/components/layout/Dialog";

type Sort = "popular" | "low" | "high" | "new";
type Filters = { diet: "all" | "veg" | "nonveg"; max: number; sizes: string[]; bestseller: boolean; inStock: boolean };

export function ShopClient({ products, categories, active }: { products: Product[]; categories: Category[]; active?: string }) {
  const maxPrice = Math.ceil(Math.max(...products.map(minPrice)) / 100) * 100;
  const init: Filters = { diet: "all", max: maxPrice, sizes: [], bestseller: false, inStock: false };
  const [f, setF] = useState<Filters>(init);
  const [sort, setSort] = useState<Sort>("popular");
  const [drawer, setDrawer] = useState(false);
  const scoped = active ? products.filter((p) => p.category === active) : products;
  const allSizes = useMemo(() => [...new Set(scoped.flatMap((p) => p.variants.map((v) => v.size)))].filter((s) => /\d/.test(s) && !s.includes("×")), [scoped]);

  const list = useMemo(() => {
    let l = scoped.filter((p) =>
      (f.diet === "all" || (f.diet === "veg" ? p.isVeg : !p.isVeg)) &&
      minPrice(p) <= f.max &&
      (!f.sizes.length || p.variants.some((v) => f.sizes.includes(v.size))) &&
      (!f.bestseller || p.badges.includes("Bestseller")) &&
      (!f.inStock || p.variants.some((v) => v.inStock)));
    l = [...l].sort((a, b) => sort === "low" ? minPrice(a) - minPrice(b) : sort === "high" ? minPrice(b) - minPrice(a) : sort === "new" ? Number(b.badges.includes("New")) - Number(a.badges.includes("New")) || b.popularity - a.popularity : b.popularity - a.popularity);
    return l;
  }, [scoped, f, sort]);

  const activeCount = (f.diet !== "all" ? 1 : 0) + (f.max < maxPrice ? 1 : 0) + f.sizes.length + (f.bestseller ? 1 : 0) + (f.inStock ? 1 : 0);

  const panel = (
    <div className="space-y-7">
      <fieldset>
        <legend className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Veg / Non-Veg</legend>
        <div className="flex flex-wrap gap-2">
          {(["all", "veg", "nonveg"] as const).map((d) => (
            <button key={d} type="button" aria-pressed={f.diet === d} onClick={() => setF({ ...f, diet: d })} className={cx("h-10 rounded-full border px-4 text-sm font-semibold", f.diet === d ? "border-blue-deep bg-blue-deep text-white" : "border-ink/15 bg-white")}>{d === "all" ? "All" : d === "veg" ? "Veg" : "Non-Veg"}</button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Price up to</legend>
        <input type="range" min={50} max={maxPrice} step={10} value={f.max} onChange={(e) => setF({ ...f, max: +e.target.value })} className="w-full accent-[var(--brand-blue)]" aria-label="Maximum price" />
        <p className="mt-1 text-sm font-semibold">₹{f.max.toLocaleString("en-IN")}</p>
      </fieldset>
      {allSizes.length > 1 && (
        <fieldset>
          <legend className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Pack size</legend>
          <div className="flex flex-wrap gap-2">
            {allSizes.map((s) => { const on = f.sizes.includes(s); return <button key={s} type="button" aria-pressed={on} onClick={() => setF({ ...f, sizes: on ? f.sizes.filter((x) => x !== s) : [...f.sizes, s] })} className={cx("h-10 rounded-full border px-3.5 text-sm font-semibold", on ? "border-blue-deep bg-blue-deep text-white" : "border-ink/15 bg-white")}>{s}</button>; })}
          </div>
        </fieldset>
      )}
      <fieldset className="space-y-3">
        <legend className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">More</legend>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold"><input type="checkbox" checked={f.bestseller} onChange={(e) => setF({ ...f, bestseller: e.target.checked })} className="h-5 w-5 accent-[var(--brand-blue)]" /> Bestseller</label>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold"><input type="checkbox" checked={f.inStock} onChange={(e) => setF({ ...f, inStock: e.target.checked })} className="h-5 w-5 accent-[var(--brand-blue)]" /> In stock</label>
      </fieldset>
      {activeCount > 0 && <button type="button" onClick={() => setF(init)} className="font-bold text-red hover:underline">Clear all filters</button>}
    </div>
  );

  return (
    <>
      <div className="sticky top-[76px] z-30 -mx-4 border-b border-ink/5 bg-ivory/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <nav aria-label="Categories" className="flex gap-2 overflow-x-auto no-scrollbar">
          <Link href="/shop" aria-current={!active ? "page" : undefined} className={cx("flex h-10 shrink-0 items-center rounded-full px-4 text-sm font-bold transition", !active ? "bg-blue-deep text-white" : "bg-sand hover:bg-white")}>All</Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/shop/${c.id}`} aria-current={active === c.id ? "page" : undefined} className={cx("flex h-10 shrink-0 items-center rounded-full px-4 text-sm font-bold transition", active === c.id ? "bg-blue-deep text-white" : "bg-sand hover:bg-white")}>{c.short}</Link>
          ))}
        </nav>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters"><div className="sticky top-[150px]">{panel}</div></aside>
        <div>
          <div className="mb-5 flex items-center justify-between gap-3">
            <p className="text-sm text-ink-soft" aria-live="polite">{list.length} product{list.length === 1 ? "" : "s"}</p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setDrawer(true)} className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/15 bg-white px-4 text-sm font-bold lg:hidden"><FilterIcon size={18} /> Filters{activeCount > 0 && ` (${activeCount})`}</button>
              <label className="sr-only" htmlFor="sort">Sort by</label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-11 rounded-full border border-ink/15 bg-white px-4 text-sm font-bold">
                <option value="popular">Popular</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="new">New</option>
              </select>
            </div>
          </div>
          {list.length === 0 ? (
            <div className="rounded-[12px] bg-white p-10 text-center shadow-soft">
              <p className="font-serif text-xl">No products match these filters.</p>
              <button onClick={() => setF(init)} className="mt-4 h-11 rounded-full bg-blue px-5 font-bold text-white">Clear filters</button>
            </div>
          ) : (
            <motion.ul layout className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {list.map((p, i) => (
                  <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
                    <ProductCard product={p} priority={i < 4} />
                  </motion.li>
                ))}
                <motion.li layout key="wa" className="col-span-2 md:col-span-1">
                  <a href={waLink("Hi Famous Foods, I can't find a product on your website. I'm looking for…")} target="_blank" rel="noopener noreferrer" className="flex h-full min-h-[220px] flex-col items-center justify-center gap-3 rounded-[12px] border-2 border-dashed border-blue/40 bg-white/60 p-6 text-center transition hover:border-blue hover:bg-white">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-[#1f8f4e] text-white"><WhatsAppIcon size={28} /></span>
                    <span className="font-serif text-xl font-semibold text-blue-deep">Can&apos;t find it?</span>
                    <span className="text-sm text-ink-soft">Ask us on WhatsApp — we probably make it.</span>
                  </a>
                </motion.li>
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </div>

      <Dialog open={drawer} onClose={() => setDrawer(false)} label="Filters" side="bottom" className="max-h-[85vh] w-full rounded-t-[20px] bg-ivory">
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3"><h2 className="text-xl font-bold">Filters</h2><button aria-label="Close filters" onClick={() => setDrawer(false)} className="grid h-11 w-11 place-items-center"><CloseIcon /></button></div>
        <div className="p-5">{panel}</div>
        <div className="sticky bottom-0 border-t border-ink/10 bg-ivory p-4"><button onClick={() => setDrawer(false)} className="h-12 w-full rounded-full bg-blue font-bold text-white">Show {list.length} products</button></div>
      </Dialog>
    </>
  );
}
