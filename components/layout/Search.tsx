"use client";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { productSlot } from "@/lib/mediaSlots";
import Fuse from "fuse.js";
import Link from "next/link";
import { useMemo, useState } from "react";
import { getCategory, products, recipes } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { minPrice } from "@/lib/pricing";
import { useUI } from "@/lib/store";
import { VegDot } from "@/components/ui/brand";
import { CloseIcon, SearchIcon } from "@/components/ui/icons";
import { Dialog } from "./Dialog";

const popular = ["Biryani", "Ghee", "Birista", "Chai", "Pickle", "Paneer"];

export function SearchOverlay() {
  const open = useUI((s) => s.searchOpen);
  const setUI = useUI((s) => s.set);
  const [q, setQ] = useState("");
  const fuse = useMemo(() => new Fuse(products.map((p) => ({ ...p, cat: getCategory(p.category)?.name })), { keys: [{ name: "name", weight: 3 }, { name: "tagline", weight: 1 }, { name: "cat", weight: 1.5 }, { name: "description", weight: 0.5 }], threshold: 0.4, ignoreLocation: true }), []);
  const results = q.trim() ? fuse.search(q.trim()).slice(0, 8).map((r) => r.item) : [];
  const recipeHits = q.trim() ? recipes.filter((r) => r.title.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 3) : [];
  const close = () => { setUI({ searchOpen: false }); setQ(""); };
  return (
    <Dialog open={open} onClose={close} label="Search" side="full" className="h-full w-full bg-bg/92 backdrop-blur-2xl">
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-6 sm:pt-12">
        <div className="flex items-center gap-2">
          <label className="relative flex-1">
            <span className="sr-only">Search products</span>
            <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-dim" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search masalas, ghee, birista…" className="glass-strong h-16 w-full rounded-full pl-14 pr-5 text-lg focus:border-blue focus:shadow-[0_0_0_3px_rgba(4,142,207,.25),0_0_40px_-10px_rgba(39,180,255,.7)] focus:outline-none" type="search" />
          </label>
          <button onClick={close} aria-label="Close search" className="grid h-14 w-14 place-items-center rounded-full hover:bg-surface-2"><CloseIcon /></button>
        </div>
        {!q && (
          <div className="mt-8">
            <p className="mono-label mb-3 text-dim">Popular searches</p>
            <div className="flex flex-wrap gap-2">{popular.map((p) => <button key={p} onClick={() => setQ(p)} className="glass mono-label h-11 rounded-full px-5 text-[11px] transition hover:border-blue-glow/60 hover:text-blue-glow hover:shadow-[0_0_20px_-6px_var(--blue-glow)]">{p}</button>)}</div>
          </div>
        )}
        <div aria-live="polite" className="mt-6">
          {q && results.length === 0 && recipeHits.length === 0 && (
            <div className="rounded-[20px] glass p-8 text-center">
              <p className="font-display text-xl">No matches for “{q}”.</p>
              <p className="mt-2 text-dim">Try “biryani”, “ghee” or browse the full shop.</p>
              <Link href="/shop" onClick={close} className="btn btn-blue mt-4 inline-flex h-11 items-center rounded-full px-5 font-semibold">Browse all products</Link>
            </div>
          )}
          <ul className="grid gap-2">
            {results.map((p) => (
              <li key={p.id}>
                <Link href={`/product/${p.slug}`} onClick={close} className="spotlight glass flex items-center gap-4 rounded-[18px] p-3 transition hover:border-line-2">
                  <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-[10px]"><MediaSlot id={productSlot(p.slug)} fill compact reveal={false} label={p.name} sizes="64px" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-semibold">{p.category !== "combos" && <VegDot veg={p.isVeg} size={12} />}{p.name}</span>
                    <span className="block truncate text-sm text-dim">{p.tagline}</span>
                  </span>
                  <span className="price text-text">{formatINR(minPrice(p))}</span>
                </Link>
              </li>
            ))}
          </ul>
          {recipeHits.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-dim">Recipes</p>
              {recipeHits.map((r) => <Link key={r.slug} href={`/recipes/${r.slug}`} onClick={close} className="block py-2 font-semibold text-blue-glow hover:underline">{r.title} · {r.time} min</Link>)}
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
}
