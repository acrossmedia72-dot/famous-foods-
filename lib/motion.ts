"use client";
/** Reduced motion if the user asks for it, or the device looks low-power / data-saver. */
export function reducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return true;
  if ((nav.hardwareConcurrency || 8) < 4) return true;
  return false;
}
/** Desktop with a precise pointer — gate cursor, tilt, spotlight and heavy parallax on this. */
export function finePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches && window.innerWidth >= 1024;
}
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Lazy GSAP + ScrollTrigger (only loaded on pages that use them). */
let gsapPromise: Promise<{ gsap: typeof import("gsap").gsap; ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger }> | null = null;
export function loadGsap() {
  gsapPromise ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
    g.gsap.registerPlugin(st.ScrollTrigger);
    return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
  });
  return gsapPromise;
}
