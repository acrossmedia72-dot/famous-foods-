"use client";
import { useEffect, useRef, useState } from "react";
import { finePointer, reducedMotion } from "@/lib/motion";

const LABELS: Record<string, string> = { view: "VIEW", add: "ADD", soon: "SOON", drag: "DRAG" };

/**
 * Desktop only: ivory dot + lagging ring. Grows into VIEW / ADD / SOON over [data-cursor].
 * Also drives spotlight borders (--mx/--my on .spotlight) and magnetic pull on [data-magnetic].
 * The real cursor stays visible (we never hide it), so keyboard/mouse users are never lost.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [mode, setMode] = useState("");
  useEffect(() => {
    const fine = finePointer(), reduce = reducedMotion();
    const pos = { x: -100, y: -100 }, lag = { x: -100, y: -100 };
    let raf = 0, magEl: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.x = e.clientX; pos.y = e.clientY;
      const t = e.target as HTMLElement;
      // spotlight
      const sp = t.closest?.(".spotlight") as HTMLElement | null;
      if (sp) { const r = sp.getBoundingClientRect(); sp.style.setProperty("--mx", `${e.clientX - r.left}px`); sp.style.setProperty("--my", `${e.clientY - r.top}px`); }
      if (!fine || reduce) return;
      // magnetic (up to 12px)
      const m = t.closest?.("[data-magnetic]") as HTMLElement | null;
      if (magEl && magEl !== m) { magEl.style.translate = ""; magEl = null; }
      if (m) { const r = m.getBoundingClientRect(); const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2; m.style.transition = "translate .3s var(--ease)"; m.style.translate = `${Math.max(-12, Math.min(12, dx * 0.3))}px ${Math.max(-12, Math.min(12, dy * 0.4))}px`; magEl = m; }
      const c = t.closest?.("[data-cursor]") as HTMLElement | null;
      setMode(c?.dataset.cursor || (t.closest?.("a,button,[role=button],input,select,textarea,label") ? "link" : ""));
    };
    const leave = () => { if (magEl) { magEl.style.translate = ""; magEl = null; } };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    if (fine && !reduce) {
      setOn(true);
      const loop = () => {
        lag.x += (pos.x - lag.x) * 0.16; lag.y += (pos.y - lag.y) * 0.16;
        if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
        if (ring.current) ring.current.style.transform = `translate3d(${lag.x}px, ${lag.y}px, 0)`;
        raf = requestAnimationFrame(loop);
      };
      loop();
    }
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, []);
  if (!on) return null;
  const label = LABELS[mode];
  const size = label ? 76 : mode === "link" ? 44 : 30;
  const red = mode === "add";
  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[120] mix-blend-normal">
      <div ref={dot} className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-text" style={{ opacity: label ? 0 : 1, transition: "opacity .2s" }} />
      <div ref={ring} className="absolute left-0 top-0">
        <div className="grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-mono text-[10px] font-medium tracking-[0.15em] text-text"
          style={{ width: size, height: size, transition: "width .4s var(--ease), height .4s var(--ease), background .3s, border-color .3s",
            border: `1px solid ${red ? "rgba(255,74,61,.9)" : label ? "rgba(255,255,255,.25)" : "rgba(244,239,230,.45)"}`,
            background: red ? "rgba(175,38,32,.85)" : label ? "rgba(13,17,23,.55)" : "transparent", backdropFilter: label ? "blur(10px)" : undefined }}>
          {label}
        </div>
      </div>
    </div>
  );
}
