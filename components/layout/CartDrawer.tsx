"use client";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { productSlot } from "@/lib/mediaSlots";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { getProduct } from "@/lib/catalog";
import { formatINR, sizeToGrams } from "@/lib/format";
import { computeTotals, unitPrice } from "@/lib/pricing";
import { useShop, useUI } from "@/lib/store";
import { useAddToCart } from "@/lib/useAddToCart";
import { siteConfig } from "@/site.config";
import en from "@/data/i18n/en.json";
import { BagIcon, CloseIcon, PlusIcon, TrashIcon } from "@/components/ui/icons";
import { TrustBadges } from "@/components/ui/brand";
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
      <p className="mb-2 text-sm" aria-live="polite">{left > 0 ? <>Add <b className="text-primary">{formatINR(left)}</b> more for <b>FREE delivery</b></> : <b className="text-veg">You&apos;ve unlocked FREE delivery</b>}</p>
      <div className="h-2 overflow-hidden rounded-full bg-beige" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} aria-label="Progress to free delivery">
        <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${pct}%`, background: left > 0 ? "var(--primary)" : "var(--veg)" }} />
      </div>
    </div>
  );
}

/** Collapsed by default; opens pre-filled with WELCOME10. Fires apply_coupon with success true/false. */
export function CouponField({ startOpen = false }: { startOpen?: boolean }) {
  const coupon = useShop((s) => s.coupon);
  const setCoupon = useShop((s) => s.setCoupon);
  const cart = useShop((s) => s.cart);
  const totals = useCartTotals();
  const [open, setOpen] = useState(startOpen || !!coupon);
  const [val, setVal] = useState(coupon || "WELCOME10");
  const apply = (code: string) => {
    const c = code.trim().toUpperCase(); if (!c) return;
    const t = computeTotals(cart, c, {});
    track("apply_coupon", { coupon: c, success: !t.couponError && !!t.coupon, value: t.discount });
    setCoupon(c);
  };
  if (!open) return (
    <button type="button" onClick={() => setOpen(true)} aria-expanded={false} aria-controls="coupon-form" className="flex min-h-11 w-full items-center justify-between rounded-xl border border-dashed border-line-2 px-4 text-left text-sm">
      <span>Have a coupon? <b className="text-second-text">WELCOME10</b> saves 10% on your first order</span><PlusIcon size={16} />
    </button>
  );
  return (
    <div id="coupon-form">
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); apply(val); }}>
        <label htmlFor="coupon" className="sr-only">Coupon code</label>
        <input id="coupon" value={val} onChange={(e) => setVal(e.target.value)} placeholder="Coupon code" autoComplete="off" className="h-11 min-w-0 flex-1 rounded-full border border-line-2 bg-white px-4 text-sm uppercase placeholder:normal-case focus:border-second focus:outline-none" />
        {coupon ? <button type="button" onClick={() => { setCoupon(""); setVal(""); }} className="h-11 rounded-full px-4 text-sm font-semibold text-dim hover:bg-surface-2">Remove</button>
          : <button className="btn btn-outline h-11 px-5 text-sm">Apply</button>}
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
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open && !wasOpen.current && cart.length) track("view_cart", { value: totals.total, items: cart.map((c) => ({ item_id: c.id, item_variant: c.size, quantity: c.qty })) });
    wasOpen.current = open;
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  const changeQty = (key: string, id: string, size: string, from: number, to: number) => {
    if (to < 1) { removeLine(key, id, size, from); return; }
    track("update_cart_qty", { product_id: id, item_variant: size, from, quantity: to });
    setQty(key, to);
  };
  const removeLine = (key: string, id: string, size: string, qty: number) => {
    const p = getProduct(id); const up = p ? unitPrice(p, size) : null;
    track("remove_from_cart", { value: (up?.price || 0) * qty, items: [{ item_id: id, item_variant: size, quantity: qty }] });
    remove(key);
  };

  const suggestions = useMemo(() => {
    const inCart = new Set(cart.map((c) => c.id));
    const ids = cart.flatMap((c) => getProduct(c.id)?.pairsWith || []).filter((id) => !inCart.has(id));
    const fallback = ["golden-birista", "ginger-garlic-paste", "pure-desi-cow-ghee", "mango-pickle"].filter((id) => !inCart.has(id));
    return [...new Set([...ids, ...fallback])].map((id) => getProduct(id)!).filter((p) => p && !p.combo?.pick && p.variants.some((v) => v.inStock)).slice(0, 3);
  }, [cart]);

  const bulk = cart.some((c) => sizeToGrams(c.size) * c.qty > siteConfig.bulkUpsellGrams);

  return (
    <Dialog open={open} onClose={close} label="Shopping cart" side="right" className="flex h-full w-[min(100vw,440px)] flex-col bg-cream">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h2 className="text-2xl">{en.cart.title}</h2>
        <button onClick={close} aria-label="Close cart" className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2"><CloseIcon /></button>
      </div>
      {cart.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-beige"><BagIcon size={32} className="text-primary" /></span>
          <p className="mt-2 font-display text-xl">{en.cart.empty}</p>
          <Link href="/shop" onClick={close} className="btn btn-primary h-12 px-6">Start shopping</Link>
        </div>
      ) : (
        <>
          <div className="border-b border-line px-5 py-4"><FreeDeliveryBar amount={totals.subtotal - totals.discount} /></div>
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
            {cart.map((c) => {
              const p = getProduct(c.id); if (!p) return null;
              const up = unitPrice(p, c.size, c.picks);
              return (
                <li key={c.key} className="flex gap-3 py-4">
                  <Link href={`/product/${p.slug}`} onClick={close} className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl"><MediaSlot id={productSlot(p.slug)} fill compact reveal={false} label={p.name} sizes="80px" /></Link>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium leading-snug">{p.name}</p>
                      <button onClick={() => removeLine(c.key, c.id, c.size, c.qty)} aria-label={`Remove ${p.name}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-dim hover:bg-surface-2 hover:text-red-glow"><TrashIcon size={18} /></button>
                    </div>
                    <p className="text-sm text-muted">{c.size}{c.picks && ` · ${c.picks.map((id) => getProduct(id)?.name.replace(/ Masala$/, "")).join(", ")}`}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <QtyStepper small qty={c.qty} onChange={(n) => changeQty(c.key, c.id, c.size, c.qty, n)} label={p.name} />
                      <span className="price">{up ? formatINR(up.price * c.qty) : "—"}</span>
                    </div>
                  </div>
                </li>
              );
            })}
            {bulk && <li className="py-3"><Link href="/wholesale#enquiry" onClick={close} className="block rounded-2xl border border-red-glow/40 bg-red/20 px-4 py-3 text-sm font-semibold text-text">{en.cart.bulk}</Link></li>}
            {suggestions.length > 0 && (
              <li className="py-4">
                <p className="mb-3 text-sm font-semibold">Frequently bought together</p>
                <div className="grid gap-2">
                  {suggestions.map((p) => {
                    const v = p.variants.find((x) => x.inStock)!;
                    return (
                      <div key={p.id} className="glass flex items-center gap-3 rounded-2xl p-2">
                        <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl"><MediaSlot id={productSlot(p.slug)} fill compact reveal={false} label={p.name} sizes="56px" /></span>
                        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{p.name}</p><p className="text-sm"><span className="price">{formatINR(unitPrice(p, v.size)?.price || v.price)}</span> <span className="text-muted">· {v.size}</span></p></div>
                        <button onClick={() => add(p.id, v.size, 1, { openDrawer: false, list: "cart_fbt" })} aria-label={`Add ${p.name} (${v.size}) to cart`} className="btn btn-primary h-11 shrink-0 px-4 text-sm"><PlusIcon size={16} /> Add</button>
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
              <span>{en.cta.checkout}</span><span className="font-bold tabular-nums">{formatINR(totals.total)}</span>
            </Link>
            <TrustBadges compact className="justify-center pt-1 text-xs" />
          </div>
        </>
      )}
    </Dialog>
  );
}
