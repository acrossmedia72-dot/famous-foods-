"use client";
import { Children, isValidElement, useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "@/lib/format";
import { reducedMotion } from "@/lib/motion";

function useInView<T extends Element>(margin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setIn(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return [ref, inView] as const;
}

const textOf = (n: ReactNode): string => typeof n === "string" || typeof n === "number" ? String(n) : Array.isArray(n) ? n.map(textOf).join("") : isValidElement(n) ? textOf((n.props as { children?: ReactNode }).children) : "";

/**
 * Split-text reveal: characters rise from below, blur → sharp, 20ms stagger as they enter view.
 * Strings are split per character; React elements (e.g. a gradient word) rise as one unit.
 */
export function SplitReveal({ children, as: Tag = "h2", className, delay = 0 }: { children: ReactNode; as?: "h1" | "h2" | "h3" | "p" | "span"; className?: string; delay?: number }) {
  const [ref, inView] = useInView<HTMLHeadingElement>();
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(!reducedMotion()); }, []);
  let i = 0;
  const unit = (content: ReactNode, key: string, isWord = false) => {
    const d = delay + i++ * (isWord ? 60 : 20);
    return (
      <span key={key} className="inline-block" style={ready ? { transform: inView ? "none" : "translateY(105%)", filter: inView ? "blur(0)" : "blur(10px)", opacity: inView ? 1 : 0, transition: `transform .9s var(--ease) ${d}ms, filter .9s var(--ease) ${d}ms, opacity .6s ${d}ms` } : undefined}>{content}</span>
    );
  };
  const parts: ReactNode[] = [];
  Children.toArray(children).forEach((ch, ci) => {
    if (typeof ch === "string") {
      ch.split(/(\s+)/).forEach((w, wi) => {
        if (/^\s+$/.test(w)) { parts.push(" "); return; }
        if (!w) return;
        parts.push(<span key={`${ci}-${wi}`} className="inline-block overflow-hidden whitespace-nowrap pb-[0.08em] align-bottom">{w.split("").map((c, k) => unit(c, `${ci}-${wi}-${k}`))}</span>);
      });
    } else if (isValidElement(ch) && (ch.type === "br")) parts.push(ch);
    else parts.push(<span key={ci} className="inline-block overflow-hidden pb-[0.08em] align-bottom">{unit(ch, `e${ci}`, true)}</span>);
  });
  return <Tag ref={ref} className={className} aria-label={textOf(children)}><span aria-hidden>{parts}</span></Tag>;
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#◆/<>_";
/** Terminal-style text scramble on first reveal and on hover (of itself or a parent with data-scramble-host). */
export function Scramble({ text, className, onReveal = true }: { text: string; className?: string; onReveal?: boolean }) {
  const [out, setOut] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const run = useRef<() => void>(() => {});
  useEffect(() => {
    let raf = 0;
    run.current = () => {
      if (reducedMotion()) return;
      cancelAnimationFrame(raf);
      const start = performance.now(), dur = 420 + text.length * 14;
      const step = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        setOut(text.split("").map((c, i) => (c === " " || i / text.length < p ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(""));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const el = ref.current!;
    const host = (el.closest("[data-scramble-host]") as HTMLElement) || el;
    const enter = () => run.current();
    host.addEventListener("mouseenter", enter);
    let io: IntersectionObserver | undefined;
    if (onReveal) { io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run.current(); io!.disconnect(); } }); io.observe(el); }
    return () => { host.removeEventListener("mouseenter", enter); io?.disconnect(); cancelAnimationFrame(raf); };
  }, [text, onReveal]);
  return <span ref={ref} className={className} aria-label={text}><span aria-hidden>{out}</span></span>;
}

/** [ 01 ] — LABEL with a hairline running to the right edge. */
export function SectionLabel({ n, label, className }: { n: string | number; label: string; className?: string }) {
  return (
    <div className={cx("mb-6 flex items-center gap-4 text-dim", className)}>
      <Scramble className="mono-label shrink-0" text={`[ ${String(n).padStart(2, "0")} ] — ${label.toUpperCase()}`} />
      <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-line-2 to-transparent" />
    </div>
  );
}

/** Split-flap counter: each digit rolls to its value. */
export function FlipCounter({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const str = value.toLocaleString("en-IN");
  return (
    <span ref={ref} className={cx("inline-flex font-mono tabular-nums", className)} aria-label={`${str}${suffix}`}>
      <span aria-hidden className="inline-flex">
        {str.split("").map((c, i) =>
          /\d/.test(c) ? (
            <span key={i} className="relative inline-block h-[1em] overflow-hidden leading-none">
              <span className="flex flex-col" style={{ transform: `translateY(-${inView ? Number(c) * 10 : 0}%)`, transition: `transform ${1.2 + i * 0.12}s var(--ease) ${i * 70}ms` }}>
                {Array.from({ length: 10 }, (_, d) => <span key={d} className="h-[1em] leading-none">{d}</span>)}
              </span>
            </span>
          ) : <span key={i} className="leading-none">{c}</span>,
        )}
        <span className="leading-none">{suffix}</span>
      </span>
    </span>
  );
}

/** Giant marquee whose speed and skew react to scroll velocity and direction. */
export function VelocityMarquee({ items, className, outline = true, base = 0.6 }: { items: string[]; className?: string; outline?: boolean; base?: number }) {
  const track = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reducedMotion()) return;
    let x = 0, raf = 0, visible = true, last = scrollY, vel = 0, dir = 1;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(wrap.current!);
    const loop = () => {
      const y = scrollY, d = y - last; last = y;
      vel += (d - vel) * 0.12;
      if (Math.abs(d) > 0.5) dir = d > 0 ? 1 : -1;
      if (visible && track.current) {
        const w = track.current.scrollWidth / 2;
        x -= (base + Math.min(Math.abs(vel) * 0.35, 18)) * dir;
        if (x <= -w) x += w; if (x > 0) x -= w;
        track.current.style.transform = `translate3d(${x}px,0,0) skewX(${Math.max(-12, Math.min(12, -vel * 0.4))}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [base]);
  const row = items.map((t, i) => <span key={i} className="flex items-center gap-[0.35em] pr-[0.35em]"><span className={outline ? "outline-text" : ""}>{t}</span><span className="text-[0.4em] text-blue-glow">◆</span></span>);
  return (
    <div ref={wrap} className={cx("overflow-hidden whitespace-nowrap", className)} aria-hidden>
      <div ref={track} className="flex w-max will-change-transform">{row}{row}</div>
    </div>
  );
}
