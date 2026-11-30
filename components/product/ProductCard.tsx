"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { cx, formatINR } from "@/lib/format";
import { unitPrice } from "@/lib/pricing";
import { useHydrated, useShop, useUI } from "@/lib/store";
import { useAddToCart } from "@/lib/useAddToCart";
import { track } from "@/lib/analytics";
import { waLink } from "@/lib/whatsapp";
import { Badge, Stars, VegDot } from "@/components/ui/brand";
import { EyeIcon, HeartIcon, MinusIcon, PlusIcon } from "@/components/ui/icons";
import { Tilt } from "@/components/ui/motion";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { getCategory } from "@/lib/catalog";
import { productSlot } from "@/lib/mediaSlots";

export function WishButton({ id, className }: { id: string; className?: string }) {
  const hydrated = useHydrated();
  const wished = useShop((s) => s.wishlist.includes(id));
  const toggle = useShop((s) => s.toggleWish);
  const on = hydrated && wished;
  return (
    <button type="button" aria-pressed={on} aria-label={on ? "Remove from wishlist" : "Add to wishlist"} onClick={(e) => { e.preventDefault(); if (toggle(id)) track("add_to_wishlist", { items: [{ item_id: id }] }); }}
      className={cx("glass-strong grid h-11 w-11 place-items-center rounded-full transition duration-300 hover:scale-105", on ? "text-red-glow shadow-[0_0_18px_-2px_rgba(255,74,61,.7)]" : "text-text", className)}>
      <HeartIcon filled={on} size={19} />
    </button>
  );
}

export function QtyStepper({ qty, onChange, small, label }: { qty: number; onChange: (n: number) => void; small?: boolean; label: string }) {
  const h = small ? "h-11" : "h-12";
  return (
    <div className={cx("inline-flex items-center rounded-full border border-red-glow/40 bg-red/25 text-text shadow-[0_0_22px_-6px_rgba(255,74,61,.7)]", h)} role="group" aria-label={`Quantity for ${label}`} style={{ animation: "step-in .45s var(--ease)" }}>
      <button type="button" onClick={() => onChange(qty - 1)} aria-label="Decrease quantity" className={cx("grid place-items-center rounded-full transition hover:bg-red/50", small ? "h-11 w-10" : "h-12 w-12")}><MinusIcon size={16} /></button>
      <span className="min-w-6 text-center font-mono text-sm tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" onClick={() => onChange(qty + 1)} aria-label="Increase quantity" className={cx("grid place-items-center rounded-full transition hover:bg-red/50", small ? "h-11 w-10" : "h-12 w-12")}><PlusIcon size={16} /></button>
      <style>{`@keyframes step-in{from{clip-path:circle(20% at 85% 50%);opacity:.4}to{clip-path:circle(100% at 50% 50%)}}`}</style>
    </div>
  );
}

export function SizePills({ product, size, setSize }: { product: Product; size: string; setSize: (s: string) => void }) {
  if (product.variants.length < 2) return <p className="mono-label text-dim">{product.variants[0].size}</p>;
  return (
    <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Pack size">
      {product.variants.map((v) => {
        const on = v.size === size;
        return (
          <button key={v.size} type="button" role="radio" aria-checked={on} onClick={() => setSize(v.size)}
            className={cx("min-h-9 rounded-full border px-3 font-mono text-[0.72rem] backdrop-blur transition duration-300", on ? "border-blue-glow/70 bg-blue/25 text-text shadow-[0_0_16px_-2px_rgba(39,180,255,.7)]" : "border-line-2 bg-surface text-dim hover:border-blue-glow/50 hover:text-text", !v.inStock && "line-through opacity-50")}>
            {v.size}
          </button>
        );
      })}
    </div>
  );
}

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const firstInStock = product.variants.find((v) => v.inStock) || product.variants[0];
  const [size, setSize] = useState(firstInStock.size);
  const variant = product.variants.find((v) => v.size === size)!;
  const price = unitPrice(product, size);
  const hydrated = useHydrated();
  const line = useShop((s) => s.cart.find((c) => c.id === product.id && c.size === size && !c.picks));
  const setQty = useShop((s) => s.setQty);
  const addToCart = useAddToCart();
  const setUI = useUI((s) => s.set);
  const imgRef = useRef<HTMLDivElement>(null);
  const needsPicks = !!product.combo?.pick;
  const href = `/product/${product.slug}`;
  const save = price && price.mrp > price.price ? Math.round(((price.mrp - price.price) / price.mrp) * 100) : 0;
  const badge = product.badges[0];
  const cat = getCategory(product.category)?.short || product.category;

  return (
    <Tilt className="h-full">
      <article className="spotlight glass group relative flex h-full flex-col overflow-hidden rounded-[20px] transition-[box-shadow,border-color] duration-500 hover:border-line-2 hover:shadow-[0_30px_70px_-25px_rgba(4,142,207,.45)]">
        <span className="spot-fill" aria-hidden />
        <div ref={imgRef} className="relative overflow-hidden rounded-t-[19px]">
          <Link href={href} aria-label={product.name} data-cursor="view" className="block">
            <MediaSlot id={productSlot(product.slug)} ratio="4:5" idAt="bottom" priority={priority} label="Pack shot" alt={`${product.name} pack`} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />
          </Link>
          {badge && <span className="pointer-events-none absolute left-2.5 top-2.5"><Badge tone={badge === "Bestseller" ? "turmeric" : badge === "New" ? "blue" : "red"}>{badge}</Badge></span>}
          <WishButton id={product.id} className="absolute right-2 top-2" />
          <button type="button" onClick={() => setUI({ quickView: product.id })} className="glass-strong mono-label absolute inset-x-3 bottom-3 hidden h-10 translate-y-3 items-center justify-center gap-2 rounded-full opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 lg:flex" aria-label={`Quick view ${product.name}`}>
            <EyeIcon size={16} /> Quick view
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-2.5 p-3 sm:p-4">
          <div className="flex items-center gap-2">
            {product.category !== "combos" && <VegDot veg={product.isVeg} size={12} />}
            <span className="mono-label truncate text-[10px] text-dim">{cat}</span>
          </div>
          <h3 className="font-sans text-[0.98rem] font-medium leading-snug tracking-[-0.01em] sm:text-[1.05rem]"><Link href={href} className="hover:text-blue-glow">{product.name}</Link></h3>
          <p className="line-clamp-2 text-[0.82rem] leading-snug text-dim">{product.tagline}</p>
          <Stars rating={product.rating} count={product.reviewCount} size={11} />
          {!needsPicks && <SizePills product={product} size={size} setSize={setSize} />}
          {variant.lowStock && variant.inStock && <p className="mono-label text-[10px] text-red-glow">◆ Only a few left in {variant.size}</p>}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-1">
            <p className="leading-tight">
              {needsPicks && <span className="mono-label block text-[10px] text-dim">from</span>}
              <span className="price text-lg text-text">{price ? formatINR(price.price) : "—"}</span>
              {save > 0 && <><span className="price ml-1.5 text-xs text-dim line-through">{formatINR(price!.mrp)}</span><span className="sr-only">, save {save}%</span></>}
            </p>
            {!variant.inStock ? (
              <a href={waLink(`Hi Famous Foods, please notify me when ${product.name} (${variant.size}) is back in stock.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mono-label inline-flex h-11 items-center rounded-full px-3 text-[10px]"><span className="btn-txt">Notify me</span></a>
            ) : needsPicks ? (
              <Link href={href} className="btn btn-red inline-flex h-11 items-center rounded-full px-4 text-sm font-semibold">Choose</Link>
            ) : hydrated && line ? (
              <QtyStepper small qty={line.qty} onChange={(n) => setQty(line.key, n)} label={product.name} />
            ) : (
              <button type="button" data-cursor="add" onClick={() => addToCart(product.id, size, 1, { from: imgRef.current })} className="btn btn-red btn-plus grid h-11 w-11 place-items-center rounded-full" aria-label={`Add ${product.name} ${size} to cart`}>
                <PlusIcon size={18} />
              </button>
            )}
          </div>
        </div>
      </article>
    </Tilt>
  );
}
