"use client";
import { useCallback } from "react";
import { useShop, useUI } from "./store";
import { getProduct } from "./catalog";
import { unitPrice } from "./pricing";
import { track } from "./analytics";

function visibleCartTarget(): HTMLElement | null {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-cart-target]"));
  return els.find((e) => e.offsetParent !== null && e.getBoundingClientRect().width > 0) || null;
}

/** Light feedback only: the cart icon gives a small bounce (no flying animations). */
export function flyToCart() {
  const target = visibleCartTarget();
  if (target && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.classList.remove("cart-bounce"); void target.offsetWidth; target.classList.add("cart-bounce");
  }
  return Promise.resolve(target);
}

export function useAddToCart() {
  const add = useShop((s) => s.add);
  const setUI = useUI((s) => s.set);
  return useCallback((id: string, size: string, qty = 1, opts: { picks?: string[]; from?: HTMLElement | null; openDrawer?: boolean; list?: string } = {}) => {
    const p = getProduct(id);
    if (!p) return;
    add(id, size, qty, opts.picks);
    const price = unitPrice(p, size, opts.picks)?.price ?? 0;
    track("add_to_cart", { value: price * qty, list: opts.list, items: [{ item_id: p.id, item_name: p.name, item_variant: size, price, quantity: qty }] });
    flyToCart().then(() => { if (opts.openDrawer !== false) setUI({ cartOpen: true }); });
  }, [add, setUI]);
}
