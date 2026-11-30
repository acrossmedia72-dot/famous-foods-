"use client";
import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { cx } from "@/lib/format";

const steps = [
  { from: "/images/story/garlic.svg", to: "/images/story/paste.svg", title: "Garlic → Paste", hindi: "अदरक लहसुन", text: "Fresh ginger and garlic, peeled and ground the same morning. No powders, no shortcuts." },
  { from: "/images/story/onion.svg", to: "/images/story/birista.svg", title: "Onion → Golden Birista", hindi: "बिरिस्ता", text: "Hand-sliced onions fried slowly until every ring turns deep gold and crisp." },
  { from: "/images/story/whole-spices.svg", to: "/images/story/masala.svg", title: "Whole spices → Masala", hindi: "मसाला", text: "Whole spices roasted in small batches and ground into blends measured for one perfect pan." },
];

export function MakingOf() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  const [mix, setMix] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const seg = Math.min(2, Math.floor(v * 3));
    setActive(seg);
    setMix(Math.min(1, Math.max(0, (v * 3 - seg - 0.15) / 0.55)));
  });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  if (reduce) {
    return (
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((s) => (
          <div key={s.title} className="overflow-hidden rounded-[12px] bg-ink text-ivory">
            <div className="relative aspect-square"><Image src={s.to} alt={s.title} fill sizes="33vw" className="object-cover" /></div>
            <div className="p-5"><h3 className="text-2xl font-bold">{s.title}</h3><p className="mt-2 text-ivory/80">{s.text}</p></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative h-[240vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="relative order-2 md:order-1">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-turmeric">From our kitchen to yours</p>
            <div className="relative min-h-[220px]">
              {steps.map((s, i) => (
                <motion.div key={s.title} className="absolute inset-0" animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : 20 }} transition={{ duration: 0.45 }} aria-hidden={active !== i}>
                  <p lang="hi" className="font-deva text-xl text-turmeric">{s.hindi}</p>
                  <h3 className="mt-1 text-[2rem] font-bold text-ivory sm:text-[2.75rem]">{s.title}</h3>
                  <p className="mt-4 max-w-md text-lg text-ivory/80">{s.text}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3">
              {steps.map((s, i) => <span key={i} className={cx("h-2.5 w-2.5 rotate-45 transition", i === active ? "bg-turmeric" : "bg-white/25")} />)}
              <div className="ml-3 h-0.5 flex-1 overflow-hidden rounded bg-white/15"><motion.div style={{ width: bar }} className="h-full bg-gradient-to-r from-blue to-red" /></div>
            </div>
          </div>
          <div className="relative order-1 mx-auto aspect-square w-full max-w-[min(520px,52svh)] md:order-2">
            {steps.map((s, i) => (
              <motion.div key={s.title} className="diamond-soft absolute inset-0 overflow-hidden" animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 0.94 }} transition={{ duration: 0.5 }}>
                <Image src={s.from} alt="" fill sizes="520px" className="object-cover" />
                <div className="absolute inset-0 transition-opacity duration-150" style={{ opacity: active === i ? mix : 0 }}><Image src={s.to} alt={s.title} fill sizes="520px" className="object-cover" /></div>
              </motion.div>
            ))}
            <div aria-hidden className="diamond-soft pointer-events-none absolute -inset-3 border-2 border-turmeric/30" />
          </div>
        </div>
      </div>
    </div>
  );
}
