"use client";
import Fuse from "fuse.js";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Category, Product } from "@/lib/types";
import { cx } from "@/lib/format";
import { minPrice } from "@/lib/pricing";
import { isBestseller, isNew } from "@/lib/badges";
import { waLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { ProductCard } from "./ProductCard";
import { CloseIcon, FilterIcon, SearchIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Dialog } from "@/components/layout/Dialog";

type Sort = "popular" | "low" | "high" | "new";
const SORTS: Sort[] = ["popular", "low", "high", "new"];

/**
 * Shop grid with search, filters and sort. Shareable state lives in the URL:
 *   ?q=biryani&cat=pickles&veg=veg|nonveg&sort=popular|low|high|new&max=300
 */
export function ShopClient({ products, categories, active }: { products: Product[]; categories: Category[]; active?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const onShopRoot = !active;

  // The real catalogue range (most expensive item rounded up to the next ₹10).
  const ceiling = Math.ceil(Math.max(...products.map(minPrice)) / 10) * 10;
  const q = sp.get("q") || "";
  const cat = active || sp.get("cat") || "";
  const veg = (sp.get("veg") as "veg" | "nonveg" | null) || "";
  const sort: Sort = SORTS.includes(sp.get("sort") as Sort) ? (sp.get("sort") as Sort) : "popular";
  const max = Math.min(ceiling, Number(sp.get("max")) || ceiling);
  const [query, setQuery] = useState(q);
  const [sizes, setSizes] = useState<string[]>([]);
  const [bestseller, setBestseller] = useState(false);
  const [inStock, setInStock] = useState(false);
  const [drawer, setDrawer] = useState(false);

  const setParams = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(patch)) { if (v) next.set(k, v); else next.delete(k); }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  // Debounce the search box into ?q=
  useEffect(() => { const t = setTimeout(() => { if (query !== q) setParams({ q: query.trim() || null }); }, 250); return () => clearTimeout(t); }, [query]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setQuery(q); }, [q]);

  const scoped = useMemo(() => (cat ? products.filter((p) => p.category === cat) : products), [products, cat]);
  const fuse = useMemo(() => new Fuse(scoped, { keys: [{ name: "name", weight: 3 }, { name: "tagline", weight: 1 }, { name: "category", weight: 1 }, { name: "description", weight: 0.4 }], threshold: 0.38, ignoreLocation: true }), [scoped]);
  const allSizes = useMemo(() => [...new Set(scoped.flatMap((p) => p.variants.map((v) => v.size)))].filter((s) => /\d/.test(s) && !s.includes("×")), [scoped]);

  const list = useMemo(() => {
    const base = q.trim() ? fuse.search(q.trim()).map((r) => r.item) : scoped;
    const l = base.filter((p) =>
      (!veg || (veg === "veg" ? p.isVeg : !p.isVeg)) &&
      minPrice(p) <= max &&
      (!sizes.length || p.variants.some((v) => sizes.includes(v.size))) &&
      (!bestseller || isBestseller(p)) &&
      (!inStock || p.variants.some((v) => v.inStock)));
    if (q.trim() && sort === "popular") return l; // keep relevance order for searches
    return [...l].sort((a, b) => sort === "low" ? minPrice(a) - minPrice(b) : sort === "high" ? minPrice(b) - minPrice(a) : sort === "new" ? Number(isNew(b)) - Number(isNew(a)) || b.popularity - a.popularity : b.popularity - a.popularity);
  }, [scoped, fuse, q, veg, max, sizes, bestseller, inStock, sort]);

  // Analytics: list views and searches (query + result count; never personal data)
  const listName = cat ? `category_${cat}` : "shop_all";
  useEffect(() => { track("view_item_list", { item_list_name: listName, items: list.slice(0, 20).map((p) => ({ item_id: p.id })) }); }, [listName]); // eslint-disable-line react-hooks/exhaustive-deps
  const lastSearch = useRef("");
  useEffect(() => {
    const term = q.trim();
    if (!term || term === lastSearch.current) return;
    const t = setTimeout(() => { lastSearch.current = term; track("search", { search_term: term, result_count: list.length, location: "shop" }); }, 600);
    return () => clearTimeout(t);
  }, [q, list.length]);

  const activeCount = (veg ? 1 : 0) + (max < ceiling ? 1 : 0) + sizes.length + (bestseller ? 1 : 0) + (inStock ? 1 : 0);
  const clearAll = () => { setSizes([]); setBestseller(false); setInStock(false); setQuery(""); setParams({ veg: null, max: null, q: null, sort: null, ...(onShopRoot ? { cat: null } : {}) }); };
  const chip = (on: boolean) => cx("h-11 rounded-full border px-4 text-sm font-medium transition", on ? "border-primary bg-primary text-white" : "border-line-2 bg-white text-ink hover:border-primary");

  const panel = (
    <div className="space-y-7">
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">Veg / Non-Veg</legend>
        <div className="flex flex-wrap gap-2">
          {([["", "All"], ["veg", "Veg"], ["nonveg", "Non-Veg"]] as const).map(([d, l]) => <button key={l} type="button" aria-pressed={veg === d} onClick={() => setParams({ veg: d || null })} className={chip(veg === d)}>{l}</button>)}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">Price up to</legend>
        <input type="range" min={50} max={ceiling} step={10} value={max} onChange={(e) => setParams({ max: Number(e.target.value) >= ceiling ? null : e.target.value })} className="w-full accent-[var(--primary)]" aria-label="Maximum price" aria-valuetext={`₹${max}`} />
        <p className="mt-1 text-sm font-semibold">₹{max.toLocaleString("en-IN")}{max >= ceiling && <span className="font-normal text-muted"> (all)</span>}</p>
      </fieldset>
      {allSizes.length > 1 && (
        <fieldset>
          <legend className="mb-3 text-sm font-semibold">Pack size</legend>
          <div className="flex flex-wrap gap-2">
            {allSizes.map((s) => { const on = sizes.includes(s); return <button key={s} type="button" aria-pressed={on} onClick={() => setSizes(on ? sizes.filter((x) => x !== s) : [...sizes, s])} className={chip(on)}>{s}</button>; })}
          </div>
        </fieldset>
      )}
      <fieldset className="space-y-1">
        <legend className="mb-2 text-sm font-semibold">More</legend>
        <label className="flex min-h-11 cursor-pointer items-center gap-3"><input type="checkbox" checked={bestseller} onChange={(e) => setBestseller(e.target.checked)} className="h-5 w-5 accent-[var(--primary)]" /> Bestsellers</label>
        <label className="flex min-h-11 cursor-pointer items-center gap-3"><input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="h-5 w-5 accent-[var(--primary)]" /> In stock</label>
      </fieldset>
      {activeCount > 0 && <button type="button" onClick={clearAll} className="min-h-11 font-semibold text-primary hover:underline">Clear all filters</button>}
    </div>
  );

  const cantFind = (
    <a href={waLink(`Hi Famous Foods, I can't find ${q ? `"${q}"` : "a product"} on your website. I'm looking for…`)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { location: "shop_cant_find" })} className="btn h-12 bg-wa px-6 text-white"><WhatsAppIcon size={20} /> Ask us on WhatsApp</a>
  );

  return (
    <>
      {/* Search + category chips */}
      <div className="sticky top-[68px] z-30 -mx-4 border-b border-line bg-cream/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <form role="search" onSubmit={(e) => { e.preventDefault(); setParams({ q: query.trim() || null }); }} className="relative">
          <label htmlFor="shop-q" className="sr-only">Search products</label>
          <SearchIcon size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input id="shop-q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search masalas, ghee, birista, pickles…" className="h-12 w-full rounded-full border border-line-2 bg-white pl-11 pr-11 focus:border-second focus:outline-none" />
          {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-primary"><CloseIcon size={18} /></button>}
        </form>
        <nav aria-label="Categories" className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
          {[{ id: "", short: "All" }, ...categories].map((c) => {
            const on = (c.id || "") === (cat || "");
            const cls = cx("flex h-10 shrink-0 items-center rounded-full border px-4 text-sm font-medium transition", on ? "border-primary bg-primary text-white" : "border-line-2 bg-white text-ink hover:border-primary");
            return onShopRoot
              ? <button key={c.id || "all"} type="button" aria-pressed={on} onClick={() => setParams({ cat: c.id || null })} className={cls}>{c.short}</button>
              : <a key={c.id || "all"} href={c.id ? `/shop/${c.id}` : "/shop"} aria-current={on ? "page" : undefined} className={cls}>{c.short}</a>;
          })}
        </nav>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[230px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters"><div className="sticky top-[190px]">{panel}</div></aside>
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="whitespace-nowrap text-sm text-muted" aria-live="polite">{list.length} product{list.length === 1 ? "" : "s"}{q && <> for “<b className="text-ink">{q}</b>”</>}</p>
            <div className="flex w-full items-center gap-2 sm:w-auto">
              <button type="button" onClick={() => setDrawer(true)} className="btn btn-ghost h-11 px-4 text-sm lg:hidden"><FilterIcon size={18} /> Filters{activeCount > 0 && ` (${activeCount})`}</button>
              <label className="sr-only" htmlFor="sort">Sort by</label>
              <select id="sort" value={sort} onChange={(e) => setParams({ sort: e.target.value === "popular" ? null : e.target.value })} className="h-11 min-w-0 flex-1 rounded-full border border-line-2 bg-white px-4 text-sm font-medium sm:flex-none">
                <option value="popular">Sort: Popular</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="new">Newest</option>
              </select>
            </div>
          </div>
          {list.length === 0 ? (
            <div className="card rounded-2xl p-8 text-center sm:p-12">
              <p className="font-display text-2xl text-primary">{q ? <>No results for “{q}”</> : "No products match these filters"}</p>
              <p className="mx-auto mt-2 max-w-md text-muted">Try another word, clear the filters — or ask us. We make many things that aren&apos;t online yet.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={clearAll} className="btn btn-outline h-12 px-6">Clear search &amp; filters</button>
                {cantFind}
              </div>
            </div>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              {list.map((p, i) => <li key={p.id}><ProductCard product={p} priority={i < 4} list={listName} /></li>)}
              <li className="col-span-2 md:col-span-1">
                <div className="flex h-full min-h-[220px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-line-2 bg-white/60 p-6 text-center">
                  <span className="font-display text-xl text-primary">Can&apos;t find it?</span>
                  <span className="text-sm text-muted">Ask us on WhatsApp — we probably make it.</span>
                  {cantFind}
                </div>
              </li>
            </ul>
          )}
        </div>
      </div>

      <Dialog open={drawer} onClose={() => setDrawer(false)} label="Filters" side="bottom" className="max-h-[85vh] w-full rounded-t-2xl bg-cream">
        <div className="flex items-center justify-between border-b border-line px-5 py-3"><h2 className="text-xl">Filters</h2><button aria-label="Close filters" onClick={() => setDrawer(false)} className="grid h-11 w-11 place-items-center"><CloseIcon /></button></div>
        <div className="p-5">{panel}</div>
        <div className="sticky bottom-0 border-t border-line bg-white p-4"><button onClick={() => setDrawer(false)} className="btn btn-primary h-12 w-full">Show {list.length} products</button></div>
      </Dialog>
    </>
  );
}
