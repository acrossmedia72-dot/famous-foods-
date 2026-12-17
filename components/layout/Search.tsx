"use client";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { productSlot } from "@/lib/mediaSlots";
import Fuse from "fuse.js";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "@/lib/analytics";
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
  const all = q.trim() ? fuse.search(q.trim()) : [];
  const results = all.slice(0, 8).map((r) => r.item);
  const last = useRef("");
  useEffect(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 2 || term === last.current) return;
    const n = all.length;
    const t = setTimeout(() => { last.current = term; track("search", { search_term: term.slice(0, 60), result_count: n, location: "overlay" }); }, 800);
    return () => clearTimeout(t);
  }, [q]); // eslint-disable-line react-hooks/exhaustive-deps
  const recipeHits = q.trim() ? recipes.filter((r) => r.title.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 3) : [];
  const close = () => { setUI({ searchOpen: false }); setQ(""); };
  return (
    <Dialog open={open} onClose={close} label="Search" side="full" className="h-full w-full bg-bg/92">
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-6 sm:pt-12">
        <div className="flex items-center gap-2">
          <label className="relative flex-1">
            <span className="sr-only">Search products</span>
            <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-dim" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search masalas, ghee, birista…" className="card h-16 w-full rounded-full pl-14 pr-5 text-lg focus:border-blue focus:outline-none" type="search" />
          </label>
          <button onClick={close} aria-label="Close search" className="grid h-14 w-14 place-items-center rounded-full hover:bg-surface-2"><CloseIcon /></button>
        </div>
        {!q && (
          <div className="mt-8">
            <p className="mono-label mb-3 text-dim">Popular searches</p>
            <div className="flex flex-wrap gap-2">{popular.map((p) => <button key={p} onClick={() => setQ(p)} className="glass mono-label h-11 rounded-full px-5 text-[11px] transition hover:border-blue-glow/60 hover:text-blue-glow">{p}</button>)}</div>
          </div>
        )}
        <div aria-live="polite" className="mt-6">
          {q && results.length === 0 && recipeHits.length === 0 && (
            <div className="rounded-2xl glass p-8 text-center">
              <p className="font-display text-xl">No matches for “{q}”.</p>
              <p className="mt-2 text-dim">Try “biryani”, “ghee” or browse the full shop.</p>
              <Link href="/shop" onClick={close} className="btn btn-blue mt-4 inline-flex h-11 items-center rounded-full px-5 font-semibold">Browse all products</Link>
            </div>
          )}
          <ul className="grid gap-2">
            {results.map((p) => (
              <li key={p.id}>
                <Link href={`/product/${p.slug}`} onClick={close} className="spotlight glass flex items-center gap-4 rounded-2xl p-3 transition hover:border-line-2">
                  <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl"><MediaSlot id={productSlot(p.slug)} fill compact reveal={false} label={p.name} sizes="64px" /></span>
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
              <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-dim">Recipes</p>
              {recipeHits.map((r) => <Link key={r.slug} href={`/recipes/${r.slug}`} onClick={close} className="block py-2 font-semibold text-blue-glow hover:underline">{r.title} · {r.time} min</Link>)}
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
}
