"use client";
import Image from "next/image";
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

export function WishButton({ id, className }: { id: string; className?: string }) {
  const hydrated = useHydrated();
  const wished = useShop((s) => s.wishlist.includes(id));
  const toggle = useShop((s) => s.toggleWish);
  const on = hydrated && wished;
  return (
    <button type="button" aria-pressed={on} aria-label={on ? "Remove from wishlist" : "Add to wishlist"} onClick={(e) => { e.preventDefault(); if (toggle(id)) track("add_to_wishlist", { items: [{ item_id: id }] }); }}
      className={cx("grid h-11 w-11 place-items-center rounded-full bg-white/90 shadow-soft backdrop-blur transition hover:scale-105", on ? "text-red" : "text-ink", className)}>
      <HeartIcon filled={on} size={20} />
    </button>
  );
}

export function QtyStepper({ qty, onChange, small, label }: { qty: number; onChange: (n: number) => void; small?: boolean; label: string }) {
  const h = small ? "h-10" : "h-12";
  return (
    <div className={cx("inline-flex items-center rounded-full bg-red text-white", h)} role="group" aria-label={`Quantity for ${label}`}>
      <button type="button" onClick={() => onChange(qty - 1)} aria-label="Decrease quantity" className={cx("grid place-items-center rounded-full hover:bg-red-deep", small ? "h-10 w-10" : "h-12 w-12")}><MinusIcon size={18} /></button>
      <span className="min-w-7 text-center font-bold tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" onClick={() => onChange(qty + 1)} aria-label="Increase quantity" className={cx("grid place-items-center rounded-full hover:bg-red-deep", small ? "h-10 w-10" : "h-12 w-12")}><PlusIcon size={18} /></button>
    </div>
  );
}

export function SizePills({ product, size, setSize }: { product: Product; size: string; setSize: (s: string) => void }) {
  if (product.variants.length < 2) return <p className="text-sm font-medium text-ink-soft">{product.variants[0].size}</p>;
  return (
    <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Pack size">
      {product.variants.map((v) => (
        <button key={v.size} type="button" role="radio" aria-checked={v.size === size} onClick={() => setSize(v.size)}
          className={cx("min-h-9 rounded-full border px-3 text-[0.8rem] font-semibold transition", v.size === size ? "border-blue-deep bg-blue-deep text-white" : "border-ink/15 bg-white text-ink hover:border-blue-deep", !v.inStock && "line-through opacity-60")}>
          {v.size}
        </button>
      ))}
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

  return (
    <Tilt className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-[12px] bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift">
        <div ref={imgRef} className="relative aspect-square overflow-hidden bg-sand">
          <Link href={href} aria-label={product.name} className="absolute inset-0">
            <Image src={product.images[0]} alt={`${product.name} pack`} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" priority={priority} className="object-cover transition-opacity duration-500 group-hover:opacity-0" />
            <Image src={product.images[1] || product.images[0]} alt="" fill sizes="(max-width: 640px) 50vw, 25vw" className="scale-105 object-cover opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100" />
          </Link>
          {badge && <span className="absolute left-2.5 top-2.5"><Badge tone={badge === "Bestseller" ? "turmeric" : badge === "New" ? "blue" : "red"}>{badge}</Badge></span>}
          <WishButton id={product.id} className="absolute right-2 top-2" />
          <button type="button" onClick={() => setUI({ quickView: product.id })} className="absolute inset-x-3 bottom-3 hidden h-10 translate-y-3 items-center justify-center gap-2 rounded-full bg-white/95 text-sm font-semibold opacity-0 shadow-soft transition group-hover:translate-y-0 group-hover:opacity-100 lg:flex" aria-label={`Quick view ${product.name}`}>
            <EyeIcon size={18} /> Quick view
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
          <div className="flex items-start gap-2">
            {product.category !== "combos" && <VegDot veg={product.isVeg} size={14} className="mt-1" />}
            <h3 className="font-serif text-[1.02rem] font-semibold leading-snug sm:text-lg"><Link href={href} className="hover:text-blue-deep">{product.name}</Link></h3>
          </div>
          <p className="line-clamp-2 text-[0.85rem] leading-snug text-ink-soft">{product.tagline}</p>
          <Stars rating={product.rating} count={product.reviewCount} size={13} className="text-[0.8rem]" />
          {!needsPicks && <SizePills product={product} size={size} setSize={setSize} />}
          {variant.lowStock && variant.inStock && <p className="text-xs font-semibold text-red">Only a few left in {variant.size}</p>}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-1">
            <p className="leading-tight">
              {needsPicks && <span className="block text-xs text-ink-soft">from</span>}
              <span className="text-lg font-extrabold text-red">{price ? formatINR(price.price) : "—"}</span>
              {save > 0 && <><span className="ml-1.5 text-sm text-ink-soft line-through">{formatINR(price!.mrp)}</span><span className="sr-only">, save {save}%</span></>}
            </p>
            {!variant.inStock ? (
              <a href={waLink(`Hi Famous Foods, please notify me when ${product.name} (${variant.size}) is back in stock.`)} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-full border-2 border-ink/20 px-3 text-xs font-bold">Notify me</a>
            ) : needsPicks ? (
              <Link href={href} className="inline-flex h-10 items-center rounded-full bg-red px-4 text-sm font-bold text-white hover:bg-red-deep">Choose</Link>
            ) : hydrated && line ? (
              <QtyStepper small qty={line.qty} onChange={(n) => setQty(line.key, n)} label={product.name} />
            ) : (
              <button type="button" onClick={() => addToCart(product.id, size, 1, { from: imgRef.current })} className="inline-flex h-10 items-center gap-1 rounded-full bg-red px-5 text-sm font-bold text-white transition hover:bg-red-deep active:scale-95" aria-label={`Add ${product.name} ${size} to cart`}>
                <PlusIcon size={16} /> Add
              </button>
            )}
          </div>
        </div>
      </article>
    </Tilt>
  );
}
