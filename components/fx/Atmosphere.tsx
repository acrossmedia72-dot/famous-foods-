"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { finePointer, reducedMotion } from "@/lib/motion";

const CALM = [/^\/checkout/, /^\/order-/, /^\/product\//, /policy$/, /^\/terms/, /^\/privacy/];

/** Grain + technical grid + drifting light orbs. Orbs follow scroll (parallax) and shift blue→red on wholesale sections. */
export function Atmosphere() {
  const path = usePathname();
  const calm = CALM.some((r) => r.test(path));
  const a = useRef<HTMLDivElement>(null), b = useRef<HTMLDivElement>(null), c = useRef<HTMLDivElement>(null);

  // Tone: any section with data-tone="wholesale" in view turns the orbs red.
  useEffect(() => {
    const html = document.documentElement;
    const els = Array.from(document.querySelectorAll("[data-tone]"));
    if (!els.length) { html.dataset.tone = path.startsWith("/wholesale") ? "wholesale" : "retail"; return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) html.dataset.tone = (e.target as HTMLElement).dataset.tone!; });
    }, { rootMargin: "-45% 0px -45% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  // Scroll parallax for orbs + any [data-parallax] element (desktop only).
  useEffect(() => {
    if (reducedMotion()) return;
    const fine = finePointer();
    let raf = 0;
    const tick = () => {
      raf = 0;
      const y = window.scrollY;
      if (a.current) a.current.style.translate = `0 ${y * -0.08}px`;
      if (b.current) b.current.style.translate = `0 ${y * -0.15}px`;
      if (c.current) c.current.style.translate = `0 ${y * -0.05}px`;
      if (!fine) return;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const k = parseFloat(el.dataset.parallax || "0.2");
        el.style.translate = `${el.dataset.parallaxX ? (r.top - innerHeight / 2) * k : 0}px ${el.dataset.parallaxX ? 0 : (r.top - innerHeight / 2) * -k}px`;
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [path]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="atmo-grid" />
      <div ref={a} className={calm ? "orb orb-a -left-64 -top-64 h-[520px] w-[520px] opacity-40" : "orb orb-a drift-a -left-40 top-[8vh] h-[460px] w-[460px] sm:h-[600px] sm:w-[600px]"} />
      <div ref={b} className={calm ? "orb orb-b -bottom-72 -right-64 h-[520px] w-[520px] opacity-30" : "orb orb-b drift-b right-[-20vw] top-[45vh] h-[420px] w-[420px] sm:h-[560px] sm:w-[560px]"} />
      {!calm && <div ref={c} className="orb orb-a drift-b left-[30vw] top-[110vh] hidden h-[400px] w-[400px] opacity-60 md:block" />}
      <div className="atmo-grain" />
    </div>
  );
}
