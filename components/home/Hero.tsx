"use client";
import { useRef } from "react";
import { siteConfig } from "@/site.config";
import { Button } from "@/components/ui/motion";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { SplitReveal, Scramble } from "@/components/fx/Text";

const chips = ["Small-batch fresh", "Dispatched in 24 hrs", "FSSAI certified"];

export function Hero() {
  const fest = siteConfig.festiveMode;
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--hx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--hy", `${e.clientY - r.top}px`);
  };
  return (
    <section ref={ref} onPointerMove={onMove} className="relative isolate overflow-hidden pb-14 pt-32 sm:pt-36 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-20">
      {/* mouse-follow spotlight */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden lg:block" style={{ background: "radial-gradient(600px circle at var(--hx,70%) var(--hy,40%), rgba(39,180,255,.10), transparent 60%)" }} />
      <div className="relative z-[2] mx-auto grid w-full max-w-[1360px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:px-10">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Scramble className="mono-label text-blue-glow" text={`[ EST. ${siteConfig.since} — MIRA ROAD, MUMBAI ]`} />
            <span lang="hi" className="font-deva text-lg text-saffron/90">स्वाद</span>
          </div>
          {fest ? (
            <SplitReveal as="h1" className="h-hero mt-5 uppercase text-text">{siteConfig.festive.headline}</SplitReveal>
          ) : (
            <SplitReveal as="h1" className="mt-5 text-[clamp(52px,7.4vw,128px)] font-semibold uppercase leading-[0.9] text-text">
              {"Making life "}<em className="text-grad font-accent pr-[0.06em] normal-case italic tracking-[-0.02em]">easier</em>{" in your kitchen."}
            </SplitReveal>
          )}
          <p className="mt-7 max-w-xl text-base text-dim sm:text-lg" style={{ animation: "fade-up 1s .9s var(--ease) both" }}>
            {fest ? siteConfig.festive.sub : <>Fresh ginger garlic paste, golden birista, ready-to-cook masalas, pickles, desi cow ghee and chai — made in small batches in Mira Road, Mumbai since {siteConfig.since}.</>}
          </p>
          <div className="mt-9 flex flex-wrap gap-3" style={{ animation: "fade-up 1s 1.05s var(--ease) both" }}>
            <Button href={fest ? "/combos" : "/shop"} size="lg" magnetic label={fest ? "Shop festive hampers" : "Shop Now"}>Shop Now</Button>
            <Button href="/wholesale" size="lg" variant="ghost" magnetic>Wholesale Enquiry</Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Why customers trust us" style={{ animation: "fade-up 1s 1.2s var(--ease) both" }}>
            {[`★ ${siteConfig.aggregateRating.value} rated`, "Dispatched in 24 hrs", "FSSAI certified"].map((t) => (
              <li key={t} className="glass mono-label rounded-full px-3.5 py-2 text-[10.5px] text-text">{t}</li>
            ))}
          </ul>
        </div>

        {/* Hero media in a glowing diamond-cornered frame with orbiting chips */}
        <div className="relative mx-auto w-full max-w-[520px]" style={{ animation: "fade-up 1.2s .4s var(--ease) both" }}>
          <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(4,142,207,.35),transparent)] blur-2xl" />
          <div className="corner-diamonds rounded-[32px] p-2" style={{ boxShadow: "0 0 0 1px rgba(255,255,255,.08), 0 0 60px -10px rgba(39,180,255,.45), 0 0 120px -30px rgba(255,74,61,.45)" }}>
            <i className="-left-[5px] -top-[5px]" /><i className="-right-[5px] -top-[5px] !border-red-glow !shadow-[0_0_12px_var(--red-glow)]" /><i className="-bottom-[5px] -left-[5px] !border-red-glow !shadow-[0_0_12px_var(--red-glow)]" /><i className="-bottom-[5px] -right-[5px]" />
            <div className="overflow-hidden rounded-[26px]">
              <MediaSlot id="HERO-VIDEO" type="video" ratio="4:5" priority label="Spices in slow motion" alt="Spices bursting in slow motion" sizes="(max-width:1024px) 90vw, 520px" />
            </div>
          </div>
          {chips.map((c, i) => (
            <span key={c} aria-hidden className={["glass-strong mono-label floaty absolute whitespace-nowrap rounded-full px-3.5 py-2 text-[10px] text-text shadow-[0_10px_40px_-10px_rgba(0,0,0,.8)]",
              i === 0 ? "-left-3 top-[14%] sm:-left-10" : i === 1 ? "-right-2 top-[46%] sm:-right-12" : "bottom-[10%] -left-2 sm:-left-6"].join(" ")} style={{ animationDelay: `${i * -2}s` }}>
              <span className="text-blue-glow">◆</span> {c}
            </span>
          ))}
        </div>
      </div>
      <a href="#marquee" aria-label="Scroll down" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"><span className="bob block h-3.5 w-3.5 rotate-45 border-b border-r border-text/70" /></a>
      <style>{`@keyframes fade-up{from{opacity:0;transform:translateY(24px);filter:blur(6px)}}`}</style>
    </section>
  );
}
