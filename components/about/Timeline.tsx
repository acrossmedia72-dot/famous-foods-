"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cx } from "@/lib/format";

/** Vertical glowing line that fills as you scroll; milestone diamonds light up as they're reached. */
export function Timeline({ items }: { items: { year: string; title: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <ol ref={ref} className="relative mx-auto max-w-3xl">
      <span aria-hidden className="absolute bottom-0 left-[19px] top-0 w-[2px] bg-line-2 sm:left-1/2 sm:-translate-x-1/2" />
      <motion.span aria-hidden style={{ height: h, background: "linear-gradient(180deg,#27B4FF,#6A4BC4,#FF4A3D)", boxShadow: "0 0 16px rgba(39,180,255,.7)" }} className="absolute left-[19px] top-0 w-[2px] sm:left-1/2 sm:-translate-x-1/2" />
      {items.map((t, i) => (
        <motion.li key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-25%" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={cx("group relative mb-14 pl-14 sm:w-1/2 sm:pl-0", i % 2 ? "sm:ml-auto sm:pl-14" : "sm:pr-14 sm:text-right")}>
          <motion.span aria-hidden initial={{ backgroundColor: "#06080C", boxShadow: "0 0 0 rgba(0,0,0,0)" }} whileInView={{ backgroundColor: i === items.length - 1 ? "#FF4A3D" : "#27B4FF", boxShadow: `0 0 20px ${i === items.length - 1 ? "#FF4A3D" : "#27B4FF"}` }} viewport={{ margin: "-40%" }} transition={{ duration: 0.5 }}
            className={cx("absolute left-[13px] top-2 h-3.5 w-3.5 rotate-45 border border-text/40", i % 2 ? "sm:-left-[7px]" : "sm:-right-[7px] sm:left-auto")} />
          <p className="font-mono text-[clamp(28px,4vw,44px)] leading-none text-text">{t.year}</p>
          <h3 className="mt-3 text-xl uppercase leading-tight text-text">{t.title}</h3>
          <p className="mt-2 text-dim">{t.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}
