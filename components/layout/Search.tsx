"use client";
import Fuse from "fuse.js";
import Image from "next/image";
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
    <Dialog open={open} onClose={close} label="Search" side="full" className="h-full w-full bg-ivory">
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-6 sm:pt-12">
        <div className="flex items-center gap-2">
          <label className="relative flex-1">
            <span className="sr-only">Search products</span>
            <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-ink-soft" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search masalas, ghee, birista…" className="h-16 w-full rounded-full border border-ink/10 bg-white pl-14 pr-5 text-lg shadow-soft" type="search" />
          </label>
          <button onClick={close} aria-label="Close search" className="grid h-14 w-14 place-items-center rounded-full hover:bg-sand"><CloseIcon /></button>
        </div>
        {!q && (
          <div className="mt-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Popular searches</p>
            <div className="flex flex-wrap gap-2">{popular.map((p) => <button key={p} onClick={() => setQ(p)} className="h-11 rounded-full bg-sand px-5 font-semibold hover:bg-blue hover:text-white">{p}</button>)}</div>
          </div>
        )}
        <div aria-live="polite" className="mt-6">
          {q && results.length === 0 && recipeHits.length === 0 && (
            <div className="rounded-[12px] bg-white p-8 text-center shadow-soft">
              <p className="font-serif text-xl">No matches for “{q}”.</p>
              <p className="mt-2 text-ink-soft">Try “biryani”, “ghee” or browse the full shop.</p>
              <Link href="/shop" onClick={close} className="mt-4 inline-flex h-11 items-center rounded-full bg-blue px-5 font-bold text-white">Browse all products</Link>
            </div>
          )}
          <ul className="grid gap-2">
            {results.map((p) => (
              <li key={p.id}>
                <Link href={`/product/${p.slug}`} onClick={close} className="flex items-center gap-4 rounded-[12px] bg-white p-3 shadow-soft transition hover:shadow-lift">
                  <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[10px] bg-sand"><Image src={p.images[0]} alt="" fill sizes="64px" className="object-cover" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-semibold">{p.category !== "combos" && <VegDot veg={p.isVeg} size={12} />}{p.name}</span>
                    <span className="block truncate text-sm text-ink-soft">{p.tagline}</span>
                  </span>
                  <span className="font-bold text-red">{formatINR(minPrice(p))}</span>
                </Link>
              </li>
            ))}
          </ul>
          {recipeHits.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Recipes</p>
              {recipeHits.map((r) => <Link key={r.slug} href={`/recipes/${r.slug}`} onClick={close} className="block py-2 font-semibold text-blue-deep hover:underline">{r.title} · {r.time} min</Link>)}
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
}
