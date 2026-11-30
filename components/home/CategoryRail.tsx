"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Category } from "@/lib/types";
import { categorySlot } from "@/lib/mediaSlots";
import { loadGsap, reducedMotion } from "@/lib/motion";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { VegDot } from "@/components/ui/brand";
import { SectionLabel, SplitReveal } from "@/components/fx/Text";

/** Pinned horizontal scroll on tablet/desktop (GSAP ScrollTrigger); swipeable snap carousel on mobile. */
export function CategoryRail({ items }: { items: (Category & { from: string })[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reducedMotion()) return;
    let cleanup = () => {};
    loadGsap().then(({ gsap }) => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const t = track.current!, s = section.current!;
        const dist = () => Math.max(0, t.scrollWidth - window.innerWidth + 48);
        const tween = gsap.to(t, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: s, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 } });
        return () => { tween.scrollTrigger?.kill(); tween.kill(); };
      });
      cleanup = () => mm.revert();
    });
    return () => cleanup();
  }, []);
  return (
    <section ref={section} className="relative overflow-hidden py-16 md:flex md:h-[100svh] md:flex-col md:justify-center md:pb-6 md:pt-28">
      <p aria-hidden data-parallax="0.15" data-parallax-x className="outline-text pointer-events-none absolute left-0 top-[8%] select-none whitespace-nowrap font-display text-[22vw] font-bold leading-none md:top-[4%]">CATEGORIES</p>
      <div className="relative z-[2] mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <SectionLabel n={1} label="Shop by category" />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SplitReveal className="max-w-5xl text-[clamp(40px,4.6vw,76px)] uppercase leading-[0.95] text-text">Seven kitchen essentials, one trusted name.</SplitReveal>
          <p className="max-w-sm text-dim">Everything that makes Indian food taste like home — made fresh, packed honestly.</p>
        </div>
      </div>
      <div ref={track} className="relative z-[2] mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 no-scrollbar sm:px-6 md:mt-8 md:w-max md:snap-none md:overflow-visible md:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] md:pr-12">
        {items.map((c, i) => (
          <Link key={c.id} href={`/shop/${c.id}`} data-cursor="view" className="spotlight glass group relative w-[72vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-[24px] p-2.5 transition-[border-color,box-shadow] duration-500 hover:border-line-2 hover:shadow-[0_30px_80px_-30px_rgba(4,142,207,.6)] md:w-[min(300px,calc((100svh-470px)*0.75+20px))] md:max-w-none">
            <div className="overflow-hidden rounded-[18px]"><MediaSlot id={categorySlot(c.id)} ratio="3:4" label={c.name} sizes="320px" className="transition-transform duration-700 group-hover:scale-[1.04]" /></div>
            <div className="flex items-end justify-between gap-3 px-2 pb-2 pt-4">
              <div className="min-w-0">
                <p className="font-mono text-3xl leading-none text-text/25 transition-colors duration-500 group-hover:text-blue-glow">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-3 flex items-center gap-1.5 font-display text-lg font-semibold uppercase leading-tight tracking-[-0.02em]">{c.isVeg !== undefined && <VegDot veg={c.isVeg} size={12} />}{c.short}</p>
                <p className="mono-label mt-1.5 text-dim">from <span className="price text-[13px] text-text">{c.from}</span></p>
              </div>
              <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line-2 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-blue-glow group-hover:bg-blue group-hover:shadow-[0_0_24px_rgba(39,180,255,.6)]">→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
