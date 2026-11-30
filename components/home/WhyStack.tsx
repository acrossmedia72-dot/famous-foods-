"use client";
import { useEffect, useRef } from "react";
import { loadGsap, reducedMotion } from "@/lib/motion";

/** Sticky stacking glass cards: each one scales back slightly as the next arrives. */
export function WhyStack({ items }: { items: [string, string][] }) {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reducedMotion()) return;
    let kill = () => {};
    loadGsap().then(({ gsap }) => {
      const cards = gsap.utils.toArray<HTMLElement>(wrap.current!.querySelectorAll("[data-stack]"));
      const tweens = cards.slice(0, -1).map((card, i) =>
        gsap.to(card, { scale: 0.9 + i * 0.015, opacity: 0.55, filter: "blur(1px)", ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top 85%", end: "top 25%", scrub: true } }),
      );
      kill = () => tweens.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
    });
    return () => kill();
  }, []);
  return (
    <div ref={wrap} className="relative mx-auto max-w-3xl pb-[8vh]">
      {items.map(([t, d], i) => (
        <article key={t} data-stack className="spotlight glass-strong sticky mb-6 flex min-h-[260px] origin-top flex-col justify-between overflow-hidden rounded-[28px] p-7 sm:min-h-[300px] sm:p-10" style={{ top: `calc(110px + ${i * 22}px)` }}>
          <span className="spot-fill" aria-hidden />
          <div className="flex items-start justify-between gap-6">
            <span className="grid h-14 w-14 rotate-45 place-items-center rounded-[12px] border border-blue-glow/50 bg-blue/15 shadow-[0_0_30px_-6px_var(--blue-glow)]"><span className="h-3 w-3 bg-blue-glow shadow-[0_0_12px_var(--blue-glow)]" /></span>
            <span className="font-mono text-[clamp(56px,9vw,110px)] leading-none text-text/10">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <div>
            <h3 className="type-h3 uppercase text-text">{t}</h3>
            <p className="mt-3 max-w-lg text-dim sm:text-lg">{d}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
