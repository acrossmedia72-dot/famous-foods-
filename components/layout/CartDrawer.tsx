"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { getProduct } from "@/lib/catalog";
import { cx, formatINR, sizeToGrams } from "@/lib/format";
import { computeTotals, unitPrice } from "@/lib/pricing";
import { useShop, useUI } from "@/lib/store";
import { useAddToCart } from "@/lib/useAddToCart";
import { siteConfig } from "@/site.config";
import en from "@/data/i18n/en.json";
import { BagIcon, CloseIcon, PlusIcon, TrashIcon } from "@/components/ui/icons";
import { QtyStepper } from "@/components/product/ProductCard";
import { Dialog } from "./Dialog";

export function useCartTotals(opts: { cod?: boolean; giftWrap?: boolean } = {}) {
  const cart = useShop((s) => s.cart);
  const coupon = useShop((s) => s.coupon);
  return useMemo(() => computeTotals(cart, coupon, opts), [cart, coupon, opts.cod, opts.giftWrap]); // eslint-disable-line react-hooks/exhaustive-deps
}

export function FreeDeliveryBar({ amount }: { amount: number }) {
  const t = siteConfig.freeShippingThreshold;
  const left = Math.max(0, t - amount);
  const pct = Math.min(100, (amount / t) * 100);
  return (
    <div>
      <p className="mb-2 text-sm font-semibold" aria-live="polite">{left > 0 ? <>Add <span className="text-red">{formatINR(left)}</span> more for FREE delivery</> : <span className="text-veg">🎉 {en.cart.freeUnlocked}</span>}</p>
      <div className="h-2 overflow-hidden rounded-full bg-sand" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} aria-label="Progress to free delivery">
        <div className={cx("h-full rounded-full transition-all duration-500", left > 0 ? "bg-blue" : "bg-veg")} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function CouponField() {
  const coupon = useShop((s) => s.coupon);
  const setCoupon = useShop((s) => s.setCoupon);
  const totals = useCartTotals();
  const [val, setVal] = useState(coupon);
  return (
    <div>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setCoupon(val.trim().toUpperCase()); }}>
        <label htmlFor="coupon" className="sr-only">Coupon code</label>
        <input id="coupon" value={val} onChange={(e) => setVal(e.target.value)} placeholder="Coupon code (try WELCOME10)" className="h-11 min-w-0 flex-1 rounded-full border border-ink/15 bg-white px-4 text-sm uppercase placeholder:normal-case" />
        {coupon ? <button type="button" onClick={() => { setCoupon(""); setVal(""); }} className="h-11 rounded-full px-4 text-sm font-bold text-ink-soft hover:bg-sand">Remove</button>
          : <button className="h-11 rounded-full bg-ink px-5 text-sm font-bold text-white">Apply</button>}
      </form>
      {coupon && (totals.couponError ? <p role="alert" className="mt-1.5 text-sm text-red">{totals.couponError}</p> : totals.coupon && <p className="mt-1.5 text-sm font-semibold text-veg">{totals.coupon.code} applied — you save {formatINR(totals.discount)}</p>)}
    </div>
  );
}

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const setUI = useUI((s) => s.set);
  const cart = useShop((s) => s.cart);
  const setQty = useShop((s) => s.setQty);
  const remove = useShop((s) => s.remove);
  const add = useAddToCart();
  const totals = useCartTotals();
  const close = () => setUI({ cartOpen: false });

  const suggestions = useMemo(() => {
    const inCart = new Set(cart.map((c) => c.id));
    const ids = cart.flatMap((c) => getProduct(c.id)?.pairsWith || []).filter((id) => !inCart.has(id));
    const fallback = ["golden-birista", "ginger-garlic-paste", "pure-desi-cow-ghee", "mango-pickle"].filter((id) => !inCart.has(id));
    return [...new Set([...ids, ...fallback])].slice(0, 2).map((id) => getProduct(id)!).filter((p) => p && !p.combo?.pick);
  }, [cart]);

  const bulk = cart.some((c) => sizeToGrams(c.size) * c.qty > siteConfig.bulkUpsellGrams);

  return (
    <Dialog open={open} onClose={close} label="Shopping cart" side="right" className="flex h-full w-[min(100vw,440px)] flex-col bg-ivory">
      <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
        <h2 className="text-2xl font-bold text-blue-deep">{en.cart.title}</h2>
        <button onClick={close} aria-label="Close cart" className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand"><CloseIcon /></button>
      </div>
      {cart.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
          <span className="grid h-20 w-20 rotate-45 place-items-center rounded-[14px] bg-sand"><BagIcon size={34} className="-rotate-45 text-blue-deep" /></span>
          <p className="mt-2 font-serif text-xl">{en.cart.empty}</p>
          <Link href="/shop" onClick={close} className="inline-flex h-12 items-center rounded-full bg-blue px-6 font-bold text-white hover:bg-blue-deep">Start shopping</Link>
        </div>
      ) : (
        <>
          <div className="border-b border-ink/10 px-5 py-4"><FreeDeliveryBar amount={totals.subtotal - totals.discount} /></div>
          <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-5">
            {cart.map((c) => {
              const p = getProduct(c.id); if (!p) return null;
              const up = unitPrice(p, c.size, c.picks);
              return (
                <li key={c.key} className="flex gap-3 py-4">
                  <Link href={`/product/${p.slug}`} onClick={close} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[10px] bg-sand"><Image src={p.images[0]} alt={p.name} fill sizes="80px" className="object-cover" /></Link>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold leading-snug">{p.name}</p>
                      <button onClick={() => remove(c.key)} aria-label={`Remove ${p.name}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink-soft hover:bg-sand hover:text-red"><TrashIcon size={18} /></button>
                    </div>
                    <p className="text-sm text-ink-soft">{c.size}{c.picks && ` · ${c.picks.map((id) => getProduct(id)?.name.replace(/ Masala$/, "")).join(", ")}`}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <QtyStepper small qty={c.qty} onChange={(n) => setQty(c.key, n)} label={p.name} />
                      <span className="font-bold">{up ? formatINR(up.price * c.qty) : "—"}</span>
                    </div>
                  </div>
                </li>
              );
            })}
            {bulk && <li className="py-3"><Link href="/wholesale#enquiry" onClick={close} className="block rounded-[12px] bg-red-deep px-4 py-3 text-sm font-bold text-white">{en.cart.bulk}</Link></li>}
            {suggestions.length > 0 && (
              <li className="py-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">{en.cart.goesWell}</p>
                <div className="grid gap-2">
                  {suggestions.map((p) => {
                    const v = p.variants.find((x) => x.inStock) || p.variants[0];
                    return (
                      <div key={p.id} className="flex items-center gap-3 rounded-[12px] bg-white p-2 shadow-soft">
                        <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[8px] bg-sand"><Image src={p.images[0]} alt="" fill sizes="56px" className="object-cover" /></span>
                        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{p.name}</p><p className="text-sm text-red">{formatINR(v.price)} · {v.size}</p></div>
                        <button onClick={() => add(p.id, v.size, 1, { openDrawer: false })} aria-label={`Add ${p.name}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-red text-white"><PlusIcon size={18} /></button>
                      </div>
                    );
                  })}
                </div>
              </li>
            )}
          </ul>
          <div className="space-y-3 border-t border-ink/10 bg-white px-5 py-4">
            <CouponField />
            <div className="flex items-center justify-between text-sm"><span>{en.cart.subtotal}</span><span className="font-semibold">{formatINR(totals.subtotal)}</span></div>
            {totals.discount > 0 && <div className="flex items-center justify-between text-sm text-veg"><span>Discount</span><span>−{formatINR(totals.discount)}</span></div>}
            <div className="flex items-center justify-between text-sm"><span>Delivery</span><span>{totals.delivery ? formatINR(totals.delivery) : "FREE"}</span></div>
            <Link href="/checkout" onClick={close} className="flex h-14 w-full items-center justify-between rounded-full bg-red px-6 text-lg font-bold text-white transition hover:bg-red-deep">
              <span>{en.cta.checkout}</span><span>{formatINR(totals.total)}</span>
            </Link>
          </div>
        </>
      )}
    </Dialog>
  );
}
