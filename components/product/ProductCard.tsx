"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { cx, formatINR } from "@/lib/format";
import { minPrice, unitPrice } from "@/lib/pricing";
import { badgesFor } from "@/lib/badges";
import { useHydrated, useShop } from "@/lib/store";
import { useAddToCart } from "@/lib/useAddToCart";
import { track } from "@/lib/analytics";
import { saveLead } from "@/lib/forms";
import { waLink } from "@/lib/whatsapp";
import { Stars, VegDot, savePct } from "@/components/ui/brand";
import { HeartIcon, MinusIcon, PlusIcon } from "@/components/ui/icons";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { productSlot } from "@/lib/mediaSlots";
import { ratingFor } from "@/lib/trust";

export function WishButton({ id, className }: { id: string; className?: string }) {
  const hydrated = useHydrated();
  const wished = useShop((s) => s.wishlist.includes(id));
  const toggle = useShop((s) => s.toggleWish);
  const on = hydrated && wished;
  return (
    <button type="button" aria-pressed={on} aria-label={on ? "Remove from wishlist" : "Add to wishlist"} onClick={(e) => { e.preventDefault(); if (toggle(id)) track("add_to_wishlist", { items: [{ item_id: id }] }); }}
      className={cx("grid h-11 w-11 place-items-center rounded-full border border-line bg-white transition hover:border-primary", on ? "text-primary" : "text-ink", className)}>
      <HeartIcon filled={on} size={19} />
    </button>
  );
}

export function QtyStepper({ qty, onChange, small, label, block }: { qty: number; onChange: (n: number) => void; small?: boolean; label: string; block?: boolean }) {
  const h = small ? "h-11" : "h-12";
  return (
    <div className={cx("inline-flex items-center justify-between rounded-full border-[1.5px] border-primary bg-white text-primary", h, block && "w-full")} role="group" aria-label={`Quantity for ${label}`}>
      <button type="button" onClick={() => onChange(qty - 1)} aria-label="Decrease quantity" className={cx("grid place-items-center rounded-full transition hover:bg-beige", small ? "h-11 w-11" : "h-12 w-12")}><MinusIcon size={17} /></button>
      <span className="min-w-6 text-center font-semibold tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" onClick={() => onChange(qty + 1)} aria-label="Increase quantity" className={cx("grid place-items-center rounded-full transition hover:bg-beige", small ? "h-11 w-11" : "h-12 w-12")}><PlusIcon size={17} /></button>
    </div>
  );
}

export function SizePills({ product, size, setSize }: { product: Product; size: string | null; setSize: (s: string) => void }) {
  if (product.variants.length < 2) return null;
  return (
    <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Pack size for ${product.name}`}>
      {product.variants.map((v) => {
        const on = v.size === size;
        return (
          <button key={v.size} type="button" role="radio" aria-checked={on} onClick={() => setSize(v.size)}
            className={cx("min-h-11 min-w-12 rounded-full border px-3 text-[13px] font-medium transition", on ? "border-primary bg-primary text-white" : "border-line-2 bg-white text-ink hover:border-primary", !v.inStock && "line-through opacity-50")}>
            {v.size}{!v.inStock && <span className="sr-only"> (out of stock)</span>}
          </button>
        );
      })}
    </div>
  );
}

/** The one product card used everywhere (home, masala grid, shop, related, recently viewed). */
export function ProductCard({ product, priority, list }: { product: Product; priority?: boolean; list?: string }) {
  const multi = product.variants.length > 1;
  const firstInStock = product.variants.find((v) => v.inStock) || product.variants[0];
  // With several sizes, nothing is chosen until the shopper taps one (price shows "from ₹X").
  const [chosen, setChosen] = useState<string | null>(multi ? null : firstInStock.size);
  const size = chosen ?? firstInStock.size;
  const variant = product.variants.find((v) => v.size === size)!;
  const price = unitPrice(product, size);
  const hydrated = useHydrated();
  const line = useShop((s) => s.cart.find((c) => c.id === product.id && c.size === size && !c.picks));
  const setQty = useShop((s) => s.setQty);
  const addToCart = useAddToCart();
  const imgRef = useRef<HTMLDivElement>(null);
  const needsPicks = !!product.combo?.pick;
  const href = `/product/${product.slug}`;
  const showFrom = needsPicks || (multi && !chosen);
  const fromPrice = minPrice(product);
  const save = price && !showFrom ? savePct(price.price, price.mrp) : 0;
  const badge = badgesFor(product).find((b) => !b.startsWith("Save"));
  const rating = ratingFor(product);
  const select = () => track("select_item", { item_list_name: list, items: [{ item_id: product.id, item_name: product.name }] });

  return (
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl">
      <div ref={imgRef} className="relative overflow-hidden">
        <Link href={href} aria-label={product.name} className="block" onClick={select}>
          <MediaSlot id={productSlot(product.slug)} ratio="1:1" priority={priority} label={`${product.name} – pack shot`} alt={`${product.name} pack`} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px" />
        </Link>
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col items-start gap-1">
          {save > 0 && <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold leading-none text-white">{save}% off</span>}
          {badge && <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold leading-none text-second-text shadow-sm">{badge}</span>}
        </div>
        <WishButton id={product.id} className="absolute right-2 top-2" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <div className="flex items-start gap-1.5">
          {product.category !== "combos" && <VegDot veg={product.isVeg} size={13} className="mt-[3px]" />}
          <h3 className="font-sans text-[15px] font-semibold leading-snug tracking-normal text-ink sm:text-base"><Link href={href} onClick={select} className="hover:text-primary">{product.name}</Link></h3>
        </div>
        {rating && <Stars rating={rating.rating} count={rating.count} size={12} className="text-[13px]" />}
        {!needsPicks && <SizePills product={product} size={chosen} setSize={setChosen} />}
        {variant.lowStock && variant.inStock && !showFrom && <p className="text-xs font-medium text-primary">Only a few left in {variant.size}</p>}
        <p className="mt-auto pt-1 leading-tight" aria-live="polite">
          {showFrom ? (
            <><span className="text-sm text-muted">from </span><span className="price text-lg">{formatINR(fromPrice)}</span>{needsPicks && <span className="text-sm text-muted"> · {product.variants[0].size}</span>}</>
          ) : (
            <><span className="price text-lg">{price ? formatINR(price.price) : "—"}</span><span className="text-sm text-muted"> · {size}</span>
              {save > 0 && <span className="ml-1.5 text-sm text-muted line-through">MRP {formatINR(price!.mrp)}</span>}</>
          )}
        </p>
        {!variant.inStock ? (
          <a href={waLink(`Hi Famous Foods, please notify me when ${product.name} (${variant.size}) is back in stock.`)} target="_blank" rel="noopener noreferrer" onClick={() => { track("notify_back_in_stock", { product_id: product.id, items: [{ item_id: product.id, item_variant: variant.size }] }); track("whatsapp_click", { location: "card_notify" }); saveLead({ type: "back_in_stock", data: { product_id: product.id, product: product.name, size: variant.size } }); }} className="btn btn-ghost h-11 w-full text-sm">Notify me on WhatsApp</a>
        ) : needsPicks ? (
          <Link href={href} onClick={select} className="btn btn-primary h-11 w-full text-sm">Choose masalas</Link>
        ) : hydrated && line ? (
          <QtyStepper small block qty={line.qty} onChange={(n) => setQty(line.key, n)} label={product.name} />
        ) : (
          <button type="button" onClick={() => { setChosen(size); addToCart(product.id, size, 1, { from: imgRef.current }); }} className="btn btn-primary h-11 w-full text-sm" aria-label={`Add ${product.name} ${size} to cart`}>
            Add to Cart
          </button>
        )}
      </div>
    </article>
  );
}
