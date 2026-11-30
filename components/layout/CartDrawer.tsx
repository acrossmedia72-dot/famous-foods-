"use client";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { productSlot } from "@/lib/mediaSlots";
import Link from "next/link";
import { useMemo, useState } from "react";
import { getProduct } from "@/lib/catalog";
import { formatINR, sizeToGrams } from "@/lib/format";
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
      <p className="mb-3 text-sm" aria-live="polite">{left > 0 ? <>Add <span className="price text-red-glow">{formatINR(left)}</span> more for FREE delivery</> : <span className="text-veg">◆ {en.cart.freeUnlocked}</span>}</p>
      <div className="relative h-[3px] rounded-full bg-line-2" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} aria-label="Progress to free delivery">
        <div className="relative h-full rounded-full transition-[width] duration-700" style={{ width: `${pct}%`, background: left > 0 ? "var(--grad)" : "var(--veg)", boxShadow: left > 0 ? "0 0 14px rgba(39,180,255,.7)" : "0 0 14px rgba(61,220,132,.7)", transitionTimingFunction: "var(--ease)" }}>
          <span aria-hidden className="absolute -top-[3px] right-0 h-[9px] w-[9px] translate-x-1/2 rotate-45 bg-text shadow-[0_0_12px_#fff]" />
        </div>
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
        <input id="coupon" value={val} onChange={(e) => setVal(e.target.value)} placeholder="Coupon code (try WELCOME10)" className="h-11 min-w-0 flex-1 rounded-full border border-line-2 bg-surface px-4 font-mono text-sm uppercase placeholder:font-sans placeholder:normal-case focus:border-blue focus:shadow-[0_0_0_3px_rgba(4,142,207,.25)] focus:outline-none" />
        {coupon ? <button type="button" onClick={() => { setCoupon(""); setVal(""); }} className="h-11 rounded-full px-4 text-sm font-semibold text-dim hover:bg-surface-2">Remove</button>
          : <button className="btn btn-ghost h-11 rounded-full px-5 text-sm font-semibold"><span className="btn-txt">Apply</span></button>}
      </form>
      {coupon && (totals.couponError ? <p role="alert" className="mt-1.5 text-sm text-red-glow">{totals.couponError}</p> : totals.coupon && <p className="mt-1.5 text-sm font-semibold text-veg">{totals.coupon.code} applied — you save {formatINR(totals.discount)}</p>)}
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
    <Dialog open={open} onClose={close} label="Shopping cart" side="right" className="glass-strong flex h-full w-[min(100vw,460px)] flex-col border-y-0 border-r-0">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div><p className="mono-label text-dim">[ Cart ]</p><h2 className="mt-1 text-2xl uppercase text-text">{en.cart.title}</h2></div>
        <button onClick={close} aria-label="Close cart" className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2"><CloseIcon /></button>
      </div>
      {cart.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
          <span className="grad-border glass grid h-20 w-20 rotate-45 place-items-center rounded-[14px]"><BagIcon size={30} className="-rotate-45 text-blue-glow" /></span>
          <p className="mt-2 font-display text-xl">{en.cart.empty}</p>
          <Link href="/shop" onClick={close} className="btn btn-blue inline-flex h-12 items-center rounded-full px-6 font-semibold">Start shopping</Link>
        </div>
      ) : (
        <>
          <div className="border-b border-line px-5 py-4"><FreeDeliveryBar amount={totals.subtotal - totals.discount} /></div>
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
            {cart.map((c, i) => {
              const p = getProduct(c.id); if (!p) return null;
              const up = unitPrice(p, c.size, c.picks);
              return (
                <li key={c.key} className="flex gap-3 py-4" style={{ animation: `cart-in .6s var(--ease) ${Math.min(i, 8) * 60}ms both` }}>
                  <Link href={`/product/${p.slug}`} onClick={close} className="relative h-24 w-20 shrink-0 overflow-hidden rounded-[12px]"><MediaSlot id={productSlot(p.slug)} fill compact reveal={false} label={p.name} sizes="80px" /></Link>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium leading-snug">{p.name}</p>
                      <button onClick={() => remove(c.key)} aria-label={`Remove ${p.name}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-dim hover:bg-surface-2 hover:text-red-glow"><TrashIcon size={18} /></button>
                    </div>
                    <p className="mono-label text-dim">{c.size}{c.picks && ` · ${c.picks.map((id) => getProduct(id)?.name.replace(/ Masala$/, "")).join(", ")}`}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <QtyStepper small qty={c.qty} onChange={(n) => setQty(c.key, n)} label={p.name} />
                      <span className="price text-base">{up ? formatINR(up.price * c.qty) : "—"}</span>
                    </div>
                  </div>
                </li>
              );
            })}
            {bulk && <li className="py-3"><Link href="/wholesale#enquiry" onClick={close} className="block rounded-[16px] border border-red-glow/40 bg-red/20 px-4 py-3 text-sm font-semibold text-text shadow-[0_0_24px_-6px_rgba(255,74,61,.6)]">{en.cart.bulk}</Link></li>}
            {suggestions.length > 0 && (
              <li className="py-4">
                <p className="mono-label mb-3 text-dim">{en.cart.goesWell}</p>
                <div className="grid gap-2">
                  {suggestions.map((p) => {
                    const v = p.variants.find((x) => x.inStock) || p.variants[0];
                    return (
                      <div key={p.id} className="glass flex items-center gap-3 rounded-[16px] p-2">
                        <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[10px]"><MediaSlot id={productSlot(p.slug)} fill compact reveal={false} label={p.name} sizes="56px" /></span>
                        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{p.name}</p><p className="price text-sm text-dim">{formatINR(v.price)} · {v.size}</p></div>
                        <button onClick={() => add(p.id, v.size, 1, { openDrawer: false })} aria-label={`Add ${p.name}`} data-cursor="add" className="btn btn-red btn-plus grid h-11 w-11 shrink-0 place-items-center rounded-full"><PlusIcon size={18} /></button>
                      </div>
                    );
                  })}
                </div>
              </li>
            )}
          </ul>
          <div className="space-y-3 border-t border-line bg-bg/50 px-5 py-4 pb-[max(16px,env(safe-area-inset-bottom))]">
            <CouponField />
            <div className="flex items-center justify-between text-sm"><span>{en.cart.subtotal}</span><span className="price">{formatINR(totals.subtotal)}</span></div>
            {totals.discount > 0 && <div className="flex items-center justify-between text-sm text-veg"><span>Discount</span><span className="price">−{formatINR(totals.discount)}</span></div>}
            <div className="flex items-center justify-between text-sm"><span>Delivery</span><span className="price">{totals.delivery ? formatINR(totals.delivery) : "FREE"}</span></div>
            <Link href="/checkout" onClick={close} className="btn btn-red flex h-14 w-full items-center justify-between rounded-full px-6 text-lg font-semibold">
              <span>{en.cta.checkout}</span><span className="price">{formatINR(totals.total)}</span>
            </Link>
            <style>{`@keyframes cart-in{from{opacity:0;transform:translateX(28px)}}`}</style>
          </div>
        </>
      )}
    </Dialog>
  );
}
