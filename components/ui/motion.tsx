"use client";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/format";

export function Reveal({ children, delay = 0, className, y = 24 }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function Counter({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setV(to); return; }
    const c = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return <span ref={ref} className={className}>{v.toLocaleString("en-IN")}{suffix}</span>;
}

type BtnProps = { href?: string; onClick?: () => void; children: React.ReactNode; variant?: "blue" | "red" | "outline-light" | "outline" | "ghost" | "white"; size?: "md" | "lg" | "sm"; className?: string; magnetic?: boolean; type?: "button" | "submit"; disabled?: boolean; ariaLabel?: string; external?: boolean };
const styles = {
  blue: "bg-blue text-white hover:bg-blue-deep",
  red: "bg-red text-white hover:bg-red-deep",
  "outline-light": "border-2 border-ivory/80 text-ivory hover:bg-ivory hover:text-ink",
  outline: "border-2 border-blue-deep text-blue-deep hover:bg-blue-deep hover:text-white",
  ghost: "text-blue-deep hover:bg-blue/10",
  white: "bg-white text-red-deep hover:bg-ivory",
};
const sizes = { sm: "h-10 px-4 text-sm", md: "h-12 px-6 text-[0.95rem]", lg: "h-14 px-8 text-base" };

/** Pill button; magnetic (follows the cursor slightly) on fine pointers. */
export function Button({ href, onClick, children, variant = "blue", size = "md", className, magnetic, type = "button", disabled, ariaLabel, external }: BtnProps) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20 }), sy = useSpring(y, { stiffness: 300, damping: 20 });
  const reduce = useReducedMotion();
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!magnetic || reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25); y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const reset = () => { x.set(0); y.set(0); };
  const cls = cx("inline-flex select-none items-center justify-center gap-2 rounded-full font-bold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50", styles[variant], sizes[size], className);
  const inner = <>{children}</>;
  if (href) {
    const props = { className: cls, onPointerMove: onMove, onPointerLeave: reset, "aria-label": ariaLabel, onClick };
    return (
      <motion.span style={{ x: sx, y: sy, display: "inline-flex" }}>
        {external ? <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{inner}</a> : <Link href={href} {...props}>{inner}</Link>}
      </motion.span>
    );
  }
  return (
    <motion.button style={{ x: sx, y: sy }} type={type} disabled={disabled} aria-label={ariaLabel} onClick={onClick} onPointerMove={onMove} onPointerLeave={reset} className={cls}>{inner}</motion.button>
  );
}

export function Marquee({ items, speed = 40, className, separator = "◆" }: { items: React.ReactNode[]; speed?: number; className?: string; separator?: string }) {
  const row = items.flatMap((it, i) => [<span key={`i${i}`} className="px-6">{it}</span>, <span key={`s${i}`} aria-hidden className="text-[0.6em] text-turmeric">{separator}</span>]);
  return (
    <div className={cx("marquee overflow-hidden", className)} aria-hidden>
      <div className="marquee-track items-center" style={{ ["--marquee-speed" as string]: `${speed}s` }}>{row}{row.map((r, i) => <span key={`d${i}`}>{r}</span>)}</div>
    </div>
  );
}

export function Accordion({ items, className, defaultOpen = -1 }: { items: { q: string; a: React.ReactNode }[]; className?: string; defaultOpen?: number }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={cx("divide-y divide-ink/10 rounded-[12px] bg-white shadow-soft", className)}>
      {items.map((it, i) => {
        const id = `acc-${it.q.replace(/\W+/g, "-").slice(0, 30)}-${i}`;
        const isOpen = open === i;
        return (
          <div key={i}>
            <h3 className="font-sans text-base tracking-normal">
              <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? -1 : i)} className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold">
                <span>{it.q}</span>
                <span aria-hidden className={cx("grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sand text-blue-deep transition-transform duration-300", isOpen && "rotate-45")}>+</span>
              </button>
            </h3>
            <div id={id} role="region" hidden={!isOpen} className="px-5 pb-5 text-ink-soft">{it.a}</div>
          </div>
        );
      })}
    </div>
  );
}

/** 3–5° tilt + lift on hover (desktop/mouse only). */
export function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-6px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ""; };
  return <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} className={cx("transition-transform duration-300 ease-out will-change-transform", className)}>{children}</div>;
}
