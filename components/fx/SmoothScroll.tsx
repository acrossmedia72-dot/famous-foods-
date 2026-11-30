"use client";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { reducedMotion } from "@/lib/motion";

declare global { interface Window { __lenis?: Lenis } }

/** Lenis smooth scroll (lerp 0.1). Off on checkout and for reduced motion. GSAP ScrollTrigger syncs in lib/motion.ts. */
export function SmoothScroll() {
  const path = usePathname();
  const off = path.startsWith("/checkout");
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("reduced-motion", reducedMotion());
    if (off || reducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.1, autoRaf: true, anchors: { offset: -100 }, prevent: (n) => !!(n as HTMLElement).closest?.("[role=dialog], [data-lenis-prevent]") });
    window.__lenis = lenis;
    window.dispatchEvent(new Event("lenis:ready"));
    return () => { lenis.destroy(); if (window.__lenis === lenis) delete window.__lenis; };
  }, [off]);
  useEffect(() => { window.__lenis?.scrollTo(0, { immediate: true }); window.__lenis?.resize(); }, [path]);
  return null;
}
