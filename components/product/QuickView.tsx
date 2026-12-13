"use client";
import { track } from "@/lib/analytics";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { productSlot } from "@/lib/mediaSlots";
import { ratingFor } from "@/lib/trust";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getProduct } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { unitPrice } from "@/lib/pricing";
import { useUI } from "@/lib/store";
import { useAddToCart } from "@/lib/useAddToCart";
import { Stars, VegDot } from "@/components/ui/brand";
import { CloseIcon } from "@/components/ui/icons";
import { SizePills } from "./ProductCard";
import { Dialog } from "@/components/layout/Dialog";

export function QuickView() {
  const id = useUI((s) => s.quickView);
  const setUI = useUI((s) => s.set);
  const p = id ? getProduct(id) : undefined;
  const [size, setSize] = useState("");
  const imgRef = useRef<HTMLDivElement>(null);
  const add = useAddToCart();
  useEffect(() => { if (p) { setSize((p.variants.find((v) => v.inStock) || p.variants[0]).size); track("quick_view", { product_id: p.id, items: [{ item_id: p.id, item_name: p.name }] }); } }, [p]);
  if (!p) return null;
  const price = unitPrice(p, size || p.variants[0].size);
  const close = () => setUI({ quickView: null });
  return (
    <Dialog open onClose={close} label={`Quick view: ${p.name}`} className="card w-[min(920px,94vw)] overflow-hidden rounded-2xl">
      <div className="grid md:grid-cols-2">
        <div ref={imgRef} className="relative overflow-hidden"><MediaSlot id={productSlot(p.slug)} ratio="4:5" reveal={false} label={`${p.name} – pack shot`} alt={`${p.name} pack`} sizes="460px" /></div>
        <div className="flex flex-col gap-4 p-6 sm:p-8">
          <button onClick={close} aria-label="Close quick view" className="ml-auto grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2"><CloseIcon /></button>
          <div className="flex items-center gap-2"><VegDot veg={p.isVeg} />{ratingFor(p) && <Stars rating={ratingFor(p)!.rating} count={ratingFor(p)!.count} />}</div>
          <h2 className="text-3xl leading-[0.95] text-text">{p.name}</h2>
          <p className="text-dim">{p.description}</p>
          {!p.combo?.pick && <SizePills product={p} size={size} setSize={setSize} />}
          <p className="text-3xl"><span className="price">{price && formatINR(price.price)}</span> {price && price.mrp > price.price && <span className="price text-sm text-dim line-through">{formatINR(price.mrp)}</span>}</p>
          <div className="mt-auto flex flex-wrap gap-3">
            {p.combo?.pick ? (
              <Link href={`/product/${p.slug}`} onClick={close} className="btn btn-red inline-flex h-12 items-center rounded-full px-6 font-semibold">Choose masalas</Link>
            ) : (
              <button onClick={() => { add(p.id, size, 1, { from: imgRef.current }); close(); }} className="btn btn-red inline-flex h-12 items-center rounded-full px-6 font-semibold">Add to Cart</button>
            )}
            <Link href={`/product/${p.slug}`} onClick={close} className="btn btn-ghost inline-flex h-12 items-center rounded-full px-6 font-semibold">Full details</Link>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
