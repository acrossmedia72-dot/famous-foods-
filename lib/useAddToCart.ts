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

/** Diamond thumbnail arcs from the product image into the cart icon. */
export function flyToCart(img: string, from?: HTMLElement | null) {
  const target = visibleCartTarget();
  if (!from || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve(target);
  const a = from.getBoundingClientRect(), b = target.getBoundingClientRect();
  const size = 64;
  const el = document.createElement("div");
  el.setAttribute("aria-hidden", "true");
  Object.assign(el.style, {
    position: "fixed", left: `${a.left + a.width / 2 - size / 2}px`, top: `${a.top + a.height / 2 - size / 2}px`, width: `${size}px`, height: `${size}px`,
    backgroundImage: `url(${img})`, backgroundSize: "cover", backgroundPosition: "center", clipPath: "polygon(50% 0,100% 50%,50% 100%,0 50%)",
    zIndex: "9999", pointerEvents: "none", boxShadow: "0 10px 30px rgba(0,0,0,.3)",
  } as CSSStyleDeclaration);
  document.body.appendChild(el);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = el.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 120}px) scale(.8)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(.25)`, opacity: 0.4 },
    ],
    { duration: 550, easing: "cubic-bezier(.5,0,.3,1)" },
  );
  return anim.finished.then(() => {
    el.remove();
    target.classList.remove("cart-bounce"); void target.offsetWidth; target.classList.add("cart-bounce");
    return target;
  });
}

export function useAddToCart() {
  const add = useShop((s) => s.add);
  const setUI = useUI((s) => s.set);
  return useCallback((id: string, size: string, qty = 1, opts: { picks?: string[]; from?: HTMLElement | null; openDrawer?: boolean } = {}) => {
    const p = getProduct(id);
    if (!p) return;
    add(id, size, qty, opts.picks);
    const price = unitPrice(p, size, opts.picks)?.price ?? 0;
    track("add_to_cart", { value: price * qty, items: [{ item_id: p.id, item_name: p.name, item_variant: size, price, quantity: qty }] });
    flyToCart(p.images[0], opts.from).then(() => { if (opts.openDrawer !== false) setUI({ cartOpen: true }); });
  }, [add, setUI]);
}
