"use client";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { siteConfig } from "@/site.config";
import { Button } from "@/components/ui/motion";
import { ArrowRight } from "@/components/ui/icons";

const shapes = {
  chilli: <path d="M0 0 C 18 -4 46 2 70 18 C 52 16 24 12 2 8 Z" fill="#c4261c" />,
  cardamom: <ellipse rx="13" ry="7" fill="#87a650" />,
  turmeric: <circle r="9" fill="#E0A526" />,
  star: <g fill="#7a4421">{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={Math.cos((i / 8) * 6.283) * 10} cy={Math.sin((i / 8) * 6.283) * 10} rx="10" ry="4.5" transform={`rotate(${i * 45} ${Math.cos((i / 8) * 6.283) * 10} ${Math.sin((i / 8) * 6.283) * 10})`} />)}</g>,
  pepper: <circle r="5" fill="#2a1d16" />,
  clove: <g fill="#5a2f1a"><rect x="-2" y="-14" width="4" height="22" rx="2" /><circle cy="-15" r="5" /></g>,
};
type Key = keyof typeof shapes;

function SpiceBurst() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const low = (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 2 || nav.connection?.saveData;
    setCount(low ? 8 : window.innerWidth < 640 ? 14 : 26);
  }, []);
  const parts = useMemo(() => Array.from({ length: count }, (_, i) => {
    const keys = Object.keys(shapes) as Key[];
    const a = (i / Math.max(count, 1)) * Math.PI * 2 + (i % 3) * 0.4;
    const dist = 38 + (i % 5) * 9; // vw
    return { k: keys[i % keys.length], dx: `${Math.cos(a) * dist}vw`, dy: `${Math.sin(a) * dist * 0.7}vh`, dur: 11 + (i % 6) * 2.2, delay: -(i * 1.37) % 14, s: 0.7 + (i % 4) * 0.25, r1: `${(i % 2 ? 1 : -1) * (120 + i * 13)}deg`, o: 0.55 + (i % 3) * 0.15 };
  }), [count]);
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-1/2">
        {parts.map((p, i) => (
          <svg key={i} width="80" height="60" viewBox="-40 -30 80 60" className="drift absolute -left-10 -top-8"
            style={{ ["--dx" as string]: p.dx, ["--dy" as string]: p.dy, ["--dur" as string]: `${p.dur}s`, ["--delay" as string]: `${p.delay}s`, ["--r1" as string]: p.r1, ["--o" as string]: p.o, scale: p.s, filter: i % 4 === 0 ? "blur(1.5px)" : undefined }}>
            {shapes[p.k]}
          </svg>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 160]);
  const fest = siteConfig.festiveMode;
  const headline = fest ? siteConfig.festive.headline : "Making life easier in your kitchen.";
  const words = headline.split(" ");
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pb-24 pt-32 text-ivory">
      <motion.div style={{ y: reduce ? 0 : bgY }} className="absolute inset-0 -z-10">
        <Image src={fest ? "/images/banners/festive.svg" : "/images/hero/spice-table.svg"} alt="Top-down view of brass bowls of biryani, birista, ginger garlic paste and ground spices on dark stone" fill priority sizes="100vw" className="scale-110 object-cover" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_50%,rgba(20,24,31,.55),rgba(20,24,31,.92)_70%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />
      <SpiceBurst />
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.p lang="hi" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="font-deva text-3xl text-turmeric">स्वाद</motion.p>
          <h1 className="mt-2 text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[3.5rem] lg:text-[5rem]">
            {words.map((w, i) => (
              <motion.span key={i} className="mr-[0.22em] inline-block" initial={reduce ? false : { opacity: 0, y: "0.5em", filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.55, delay: 0.25 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}>
                {w === "kitchen." ? <span className="text-turmeric">{w}</span> : w}
              </motion.span>
            ))}
          </h1>
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.9 }} className="mt-6 max-w-2xl text-lg text-ivory/85 sm:text-xl">
            {fest ? siteConfig.festive.sub : <>Fresh ginger garlic paste, golden birista, ready-to-cook masalas, pickles, desi cow ghee and chai — made in small batches in Mira Road, Mumbai since {siteConfig.since}.</>}
          </motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 1.05 }} className="mt-9 flex flex-wrap gap-3">
            <Button href={fest ? "/combos" : "/shop"} size="lg" magnetic>{fest ? "Shop festive hampers" : "Shop Now"} <ArrowRight size={20} /></Button>
            <Button href="/wholesale" size="lg" variant="outline-light" magnetic>Wholesale Enquiry</Button>
          </motion.div>
          <ul className="mt-8 flex flex-wrap gap-2 text-sm font-semibold" aria-label="Why customers trust us">
            {[`★ ${siteConfig.aggregateRating.value} rated`, "Dispatched in 24 hrs", "FSSAI certified"].map((t) => (
              <li key={t} className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur">{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <a href="#trust" aria-label="Scroll down" className="absolute bottom-8 left-1/2 -translate-x-1/2"><span className="bob block h-4 w-4 rotate-45 border-b-2 border-r-2 border-ivory/80" /></a>
    </section>
  );
}
