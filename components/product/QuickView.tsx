"use client";
import Image from "next/image";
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
  useEffect(() => { if (p) setSize((p.variants.find((v) => v.inStock) || p.variants[0]).size); }, [p]);
  if (!p) return null;
  const price = unitPrice(p, size || p.variants[0].size);
  const close = () => setUI({ quickView: null });
  return (
    <Dialog open onClose={close} label={`Quick view: ${p.name}`} className="w-[min(920px,94vw)] rounded-[16px] bg-ivory">
      <div className="grid md:grid-cols-2">
        <div ref={imgRef} className="relative aspect-square bg-sand"><Image src={p.images[0]} alt={`${p.name} pack`} fill sizes="460px" className="object-cover" /></div>
        <div className="flex flex-col gap-4 p-6 sm:p-8">
          <button onClick={close} aria-label="Close quick view" className="ml-auto grid h-11 w-11 place-items-center rounded-full hover:bg-sand"><CloseIcon /></button>
          <div className="flex items-center gap-2"><VegDot veg={p.isVeg} /><Stars rating={p.rating} count={p.reviewCount} /></div>
          <h2 className="text-3xl font-bold text-blue-deep">{p.name}</h2>
          <p className="text-ink-soft">{p.description}</p>
          {!p.combo?.pick && <SizePills product={p} size={size} setSize={setSize} />}
          <p className="text-2xl font-extrabold text-red">{price && formatINR(price.price)} {price && price.mrp > price.price && <span className="text-base font-normal text-ink-soft line-through">{formatINR(price.mrp)}</span>}</p>
          <div className="mt-auto flex flex-wrap gap-3">
            {p.combo?.pick ? (
              <Link href={`/product/${p.slug}`} onClick={close} className="inline-flex h-12 items-center rounded-full bg-red px-6 font-bold text-white">Choose masalas</Link>
            ) : (
              <button onClick={() => { add(p.id, size, 1, { from: imgRef.current }); close(); }} className="inline-flex h-12 items-center rounded-full bg-red px-6 font-bold text-white hover:bg-red-deep">Add to Cart</button>
            )}
            <Link href={`/product/${p.slug}`} onClick={close} className="inline-flex h-12 items-center rounded-full border-2 border-blue-deep px-6 font-bold text-blue-deep">Full details</Link>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
