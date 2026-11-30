"use client";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { cx } from "@/lib/format";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { SectionLabel } from "@/components/fx/Text";

const steps = [
  { id: "STORY-01", title: "Garlic → Paste", hindi: "अदरक लहसुन", text: "Fresh ginger and garlic, peeled and ground the same morning. No powders, no shortcuts." },
  { id: "STORY-02", title: "Onion → Golden Birista", hindi: "बिरिस्ता", text: "Hand-sliced onions fried slowly until every ring turns deep gold and crisp." },
  { id: "STORY-03", title: "Whole spices → Masala", hindi: "मसाला", text: "Whole spices roasted in small batches and ground into blends measured for one perfect pan." },
];

/** Pinned scroll story: 3 steps crossfade their media while a gradient progress line fills. */
export function MakingOf() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(2, Math.floor(v * 3))));
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  if (reduce) {
    return (
      <div className="mx-auto grid max-w-[1360px] gap-5 px-4 py-20 sm:px-6 md:grid-cols-3 lg:px-10">
        {steps.map((s) => (
          <div key={s.id} className="glass overflow-hidden rounded-[24px] p-2.5">
            <div className="overflow-hidden rounded-[18px]"><MediaSlot id={s.id} type="video" ratio="1:1" label={s.title} /></div>
            <div className="p-4"><h3 className="type-h3 uppercase">{s.title}</h3><p className="mt-2 text-dim">{s.text}</p></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative h-[260vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="relative z-[2] mx-auto grid w-full max-w-[1360px] items-center gap-8 px-4 sm:px-6 md:grid-cols-2 lg:gap-16 lg:px-10">
          <div className="order-2 md:order-1">
            <SectionLabel n={5} label="From our kitchen to yours" />
            <div className="relative min-h-[230px] sm:min-h-[260px]">
              {steps.map((s, i) => (
                <motion.div key={s.id} className="absolute inset-0" animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : active > i ? -30 : 30, filter: active === i ? "blur(0px)" : "blur(8px)" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} aria-hidden={active !== i}>
                  <p className="font-mono text-sm text-blue-glow">0{i + 1} <span className="text-dim">/ 03</span></p>
                  <p lang="hi" className="font-deva mt-3 text-xl text-saffron/90">{s.hindi}</p>
                  <h3 className="mt-1 text-[clamp(34px,5vw,72px)] uppercase leading-[0.95] text-text">{s.title}</h3>
                  <p className="mt-5 max-w-md text-lg text-dim">{s.text}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-3">
              {steps.map((s, i) => <span key={s.id} className={cx("h-2.5 w-2.5 rotate-45 transition duration-500", i <= active ? "bg-blue-glow shadow-[0_0_10px_var(--blue-glow)]" : "bg-white/15")} />)}
              <div className="ml-2 h-[2px] flex-1 overflow-hidden rounded bg-line-2"><motion.div style={{ width: bar, background: "var(--grad)", boxShadow: "0 0 12px rgba(39,180,255,.7)" }} className="h-full" /></div>
            </div>
          </div>
          <div className="relative order-1 mx-auto aspect-square w-full max-w-[min(540px,50svh)] md:order-2">
            {steps.map((s, i) => (
              <motion.div key={s.id} className="absolute inset-0 overflow-hidden rounded-[28px] border border-line" animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.06, clipPath: active === i ? "inset(0% round 28px)" : "inset(8% round 28px)" }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
                <MediaSlot id={s.id} type="video" fill reveal={false} label={s.title} sizes="540px" />
              </motion.div>
            ))}
            <div aria-hidden className="pointer-events-none absolute -inset-4 rounded-[36px] border border-blue-glow/20 shadow-[0_0_80px_-20px_rgba(39,180,255,.5)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
