"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/** Four steps connected by a glowing line that draws itself as you scroll. */
export function HowItWorks({ steps }: { steps: [string, string][] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const w = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <ol ref={ref} className="relative grid gap-4 md:grid-cols-4">
      <div aria-hidden className="absolute left-[27px] top-0 h-full w-[2px] bg-line-2 md:left-0 md:top-[27px] md:h-[2px] md:w-full">
        <motion.div style={{ height: "100%", width: w, background: "var(--grad)", boxShadow: "0 0 14px rgba(255,74,61,.7)" }} className="hidden md:block" />
        <motion.div style={{ height: w, width: "100%", background: "var(--grad)" }} className="md:hidden" />
      </div>
      {steps.map(([t, d], i) => (
        <li key={t} className="relative list-none pl-20 md:pl-0">
          <span className="absolute left-0 top-0 grid h-14 w-14 rotate-45 place-items-center rounded-[12px] border border-red-glow/50 bg-bg shadow-[0_0_30px_-6px_var(--red-glow)] md:relative"><span className="-rotate-45 font-mono text-lg text-text">0{i + 1}</span></span>
          <div className="glass mt-0 rounded-[20px] p-5 md:mt-8">
            <h3 className="text-lg uppercase leading-tight">{t}</h3>
            <p className="mt-2 text-dim">{d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
