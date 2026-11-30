/**
 * Pricing is shared by the browser (for display) and the server (the source of truth before payment).
 * The server always recalculates from data/products.json and data/coupons.json — never trusts browser prices.
 */
import { siteConfig } from "@/site.config";
import { coupons, getProduct } from "./catalog";
import type { CartItem, Coupon, OrderLine, Product, Variant } from "./types";

export const getVariant = (p: Product, size: string): Variant | undefined => p.variants.find((v) => v.size === size);

function comboParts(p: Product, picks?: string[]): { ok: boolean; items: { p: Product; v: Variant }[] } {
  const c = p.combo!;
  const items: { p: Product; v: Variant }[] = [];
  for (const f of c.fixed) {
    const fp = getProduct(f.id); const fv = fp && getVariant(fp, f.size);
    if (!fp || !fv) return { ok: false, items };
    items.push({ p: fp, v: fv });
  }
  if (c.pick) {
    const list = picks || [];
    if (list.length !== c.pick.count) return { ok: false, items };
    for (const id of list) {
      const pp = getProduct(id); const pv = pp && getVariant(pp, c.pick.size);
      if (!pp || !pv || !c.pick.categories.includes(pp.category) || !pv.inStock) return { ok: false, items };
      items.push({ p: pp, v: pv });
    }
  }
  return { ok: true, items };
}

/** Unit price of a product variant (combos are priced from their contents). */
export function unitPrice(p: Product, size: string, picks?: string[]): { price: number; mrp: number } | null {
  if (p.combo) {
    const parts = comboParts(p, picks);
    if (!parts.ok && p.combo.pick && !picks) {
      // display estimate: fixed items + cheapest picks
      const base = comboParts({ ...p, combo: { ...p.combo, pick: undefined } }).items;
      const sum = base.reduce((s, x) => s + x.v.price, 0) + p.combo.pick.count * 90;
      return { price: Math.round(sum * (1 - p.combo.discount)), mrp: sum };
    }
    if (!parts.ok) return null;
    const sum = parts.items.reduce((s, x) => s + x.v.price, 0);
    return { price: Math.round(sum * (1 - p.combo.discount)), mrp: sum };
  }
  const v = getVariant(p, size);
  if (!v) return null;
  return { price: v.price, mrp: v.mrp };
}

export function minPrice(p: Product) {
  return Math.min(...p.variants.map((v) => unitPrice(p, v.size)?.price ?? Infinity));
}

export function findCoupon(code?: string): Coupon | undefined {
  if (!code) return undefined;
  const c = coupons.find((x) => x.code.toLowerCase() === code.trim().toLowerCase());
  if (!c) return undefined;
  if (c.festiveOnly && !siteConfig.festiveMode) return undefined;
  if (new Date(c.expiry + "T23:59:59+05:30").getTime() < Date.now()) return undefined;
  return c;
}

export type Totals = {
  lines: OrderLine[]; subtotal: number; discount: number; delivery: number; codFee: number; giftWrapFee: number; total: number;
  coupon?: Coupon; couponError?: string; invalid: string[];
};

export function computeTotals(items: Pick<CartItem, "id" | "size" | "qty" | "picks">[], couponCode?: string, opts: { cod?: boolean; giftWrap?: boolean } = {}): Totals {
  const lines: OrderLine[] = [];
  const invalid: string[] = [];
  for (const it of items) {
    const p = getProduct(it.id);
    const qty = Math.floor(Number(it.qty));
    if (!p || !(qty >= 1 && qty <= 99) || (p.festiveOnly && !siteConfig.festiveMode)) { invalid.push(it.id); continue; }
    const v = getVariant(p, it.size);
    const up = unitPrice(p, it.size, it.picks);
    if (!v || !v.inStock || !up || (p.combo?.pick && !it.picks)) { invalid.push(it.id); continue; }
    lines.push({ id: p.id, name: p.name, size: it.size, qty, unit: up.price, total: up.price * qty, picks: it.picks });
  }
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  let discount = 0; let couponError: string | undefined;
  const coupon = findCoupon(couponCode);
  if (couponCode && !coupon) couponError = "This code isn't valid or has expired.";
  else if (coupon && subtotal < coupon.minOrder) couponError = `Add items worth ₹${coupon.minOrder - subtotal} more to use ${coupon.code}.`;
  else if (coupon) {
    discount = coupon.type === "percent" ? Math.round((subtotal * coupon.value) / 100) : coupon.value;
    if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
    discount = Math.min(discount, subtotal);
  }
  const afterDiscount = subtotal - discount;
  const delivery = lines.length === 0 || afterDiscount >= siteConfig.freeShippingThreshold ? 0 : siteConfig.deliveryFee;
  const codFee = opts.cod ? siteConfig.codFee : 0;
  const giftWrapFee = opts.giftWrap ? siteConfig.giftWrapFee : 0;
  return { lines, subtotal, discount, delivery, codFee, giftWrapFee, total: afterDiscount + delivery + codFee + giftWrapFee, coupon: couponError ? undefined : coupon, couponError, invalid };
}
