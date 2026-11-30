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

function burst(x: number, y: number) {
  const colors = ["#27B4FF", "#FF4A3D", "#048ECF", "#F4EFE6"];
  for (let i = 0; i < 10; i++) {
    const p = document.createElement("span");
    const a = (i / 10) * Math.PI * 2, d = 22 + Math.random() * 18;
    Object.assign(p.style, { position: "fixed", left: `${x - 3}px`, top: `${y - 3}px`, width: "6px", height: "6px", background: colors[i % 4], transform: "rotate(45deg)", zIndex: "9999", pointerEvents: "none", boxShadow: `0 0 8px ${colors[i % 4]}` } as CSSStyleDeclaration);
    document.body.appendChild(p);
    p.animate([{ transform: "translate(0,0) rotate(45deg) scale(1)", opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) rotate(45deg) scale(0)`, opacity: 0 }], { duration: 600, easing: "cubic-bezier(.22,1,.36,1)" }).finished.then(() => p.remove());
  }
}

/** A small glowing diamond arcs from the product into the cart icon, then the badge pulses with a particle burst. */
export function flyToCart(_img: string, from?: HTMLElement | null) {
  const target = visibleCartTarget();
  if (!from || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve(target);
  const a = from.getBoundingClientRect(), b = target.getBoundingClientRect();
  const size = 22;
  const el = document.createElement("div");
  el.setAttribute("aria-hidden", "true");
  Object.assign(el.style, {
    position: "fixed", left: `${a.left + a.width / 2 - size / 2}px`, top: `${a.top + a.height / 2 - size / 2}px`, width: `${size}px`, height: `${size}px`,
    background: "linear-gradient(135deg,#27B4FF,#6A4BC4,#FF4A3D)", zIndex: "9999", pointerEvents: "none", borderRadius: "3px",
    boxShadow: "0 0 18px rgba(39,180,255,.9), 0 0 36px rgba(255,74,61,.5)",
  } as CSSStyleDeclaration);
  document.body.appendChild(el);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = el.animate(
    [
      { transform: "translate(0,0) rotate(45deg) scale(1.6)", opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.5 - 140}px) rotate(225deg) scale(1)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) rotate(405deg) scale(.35)`, opacity: 0.6 },
    ],
    { duration: 650, easing: "cubic-bezier(.5,0,.3,1)" },
  );
  return anim.finished.then(() => {
    el.remove();
    target.classList.remove("cart-bounce"); void target.offsetWidth; target.classList.add("cart-bounce");
    const r = target.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2);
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
