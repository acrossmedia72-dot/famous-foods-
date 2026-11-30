"use client";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import { cx } from "@/lib/format";
import { finePointer } from "@/lib/motion";
import { FlipCounter } from "@/components/fx/Text";

export function Reveal({ children, delay = 0, className, y = 28 }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? { opacity: 0 } : { opacity: 0, y, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: reduce ? 0.2 : 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function Counter({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  return <FlipCounter value={to} suffix={suffix} className={className} />;
}

type BtnProps = { href?: string; onClick?: () => void; children: React.ReactNode; variant?: "blue" | "red" | "outline-light" | "outline" | "ghost" | "white"; size?: "md" | "lg" | "sm"; className?: string; magnetic?: boolean; type?: "button" | "submit"; disabled?: boolean; ariaLabel?: string; external?: boolean; label?: string };
const styles = {
  blue: "btn btn-blue", red: "btn btn-red btn-plus",
  "outline-light": "btn btn-ghost", outline: "btn btn-ghost", ghost: "btn btn-ghost",
  white: "btn bg-text text-bg hover:shadow-[0_0_32px_rgba(244,239,230,.35)]",
};
const sizes = { sm: "h-11 px-5 text-sm", md: "h-12 px-6 text-[0.95rem]", lg: "h-14 px-8 text-base" };

/** Pill button with light sweep, glow and magnetic pull. `label` renders a mono micro-label with a sliding arrow. */
export function Button({ href, onClick, children, variant = "blue", size = "md", className, magnetic, type = "button", disabled, ariaLabel, external, label }: BtnProps) {
  const cls = cx("inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold disabled:cursor-not-allowed disabled:opacity-50", styles[variant], sizes[size], className);
  const inner = label
    ? <span className="btn-txt mono-label inline-flex items-center gap-2 text-[12px]">{label}<span className="arrow-slide"><span>→</span></span></span>
    : <span className="btn-txt inline-flex items-center gap-2">{children}</span>;
  const mag = magnetic ? { "data-magnetic": "" } : {};
  if (href) {
    return external
      ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel} onClick={onClick} {...mag}>{inner}</a>
      : <Link href={href} className={cls} aria-label={ariaLabel} onClick={onClick} {...mag}>{inner}</Link>;
  }
  return <button type={type} disabled={disabled} aria-label={ariaLabel} onClick={onClick} className={cls} {...mag}>{inner}</button>;
}

export function Marquee({ items, speed = 40, className, separator = "◆" }: { items: React.ReactNode[]; speed?: number; className?: string; separator?: string }) {
  const row = items.flatMap((it, i) => [<span key={`i${i}`} className="px-6">{it}</span>, <span key={`s${i}`} aria-hidden className="text-[0.5em] text-blue-glow">{separator}</span>]);
  return (
    <div className={cx("marquee overflow-hidden", className)} aria-hidden>
      <div className="marquee-track items-center" style={{ ["--marquee-speed" as string]: `${speed}s` }}>{row}{row.map((r, i) => <span key={`d${i}`}>{r}</span>)}</div>
    </div>
  );
}

/** Accordion: + rotates into ×, smooth height. */
export function Accordion({ items, className, defaultOpen = -1 }: { items: { q: string; a: React.ReactNode }[]; className?: string; defaultOpen?: number }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={cx("glass divide-y divide-line overflow-hidden rounded-[20px]", className)}>
      {items.map((it, i) => {
        const id = `acc-${it.q.replace(/\W+/g, "-").slice(0, 30)}-${i}`;
        const isOpen = open === i;
        return (
          <div key={i}>
            <h3 className="font-sans text-base font-medium tracking-normal">
              <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? -1 : i)} className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left text-text transition-colors hover:text-blue-glow sm:px-6">
                <span>{it.q}</span>
                <span aria-hidden className={cx("relative grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500", isOpen ? "rotate-[135deg] border-blue-glow/60 bg-blue/20 text-blue-glow" : "border-line-2 text-dim")} style={{ transitionTimingFunction: "var(--ease)" }}>+</span>
              </button>
            </h3>
            <div id={id} role="region" aria-hidden={!isOpen} inert={!isOpen} className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", transitionTimingFunction: "var(--ease)" }}>
              <div className="overflow-hidden"><div className="px-5 pb-6 text-dim sm:px-6">{it.a}</div></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** 3D tilt (max 6°) with a moving glare highlight. Desktop only. */
export function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current || !finePointer()) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(1000px) rotateY(${px * 12}deg) rotateX(${-py * 12}deg) translateY(-6px)`;
    if (glare.current) { glare.current.style.opacity = "1"; glare.current.style.background = `radial-gradient(500px circle at ${(px + 0.5) * 100}% ${(py + 0.5) * 100}%, rgba(255,255,255,.09), transparent 40%)`; }
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ""; if (glare.current) glare.current.style.opacity = "0"; };
  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} className={cx("relative transition-transform duration-500 will-change-transform", className)} style={{ transitionTimingFunction: "var(--ease)" }}>
      {children}
      <div ref={glare} aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-[20px] opacity-0 transition-opacity duration-300" />
    </div>
  );
}
