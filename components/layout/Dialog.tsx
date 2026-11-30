"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { cx } from "@/lib/format";

/** Accessible modal/drawer: focus trap, Esc to close, scroll lock. */
export function Dialog({ open, onClose, label, children, side = "center", className }: { open: boolean; onClose: () => void; label: string; children: React.ReactNode; side?: "center" | "right" | "left" | "full" | "bottom"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const sw = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden"; html.style.paddingRight = `${sw}px`; window.__lenis?.stop();
    const t = setTimeout(() => ref.current?.querySelector<HTMLElement>("input, button, a[href], [tabindex]")?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const f = Array.from(ref.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey); html.style.overflow = ""; html.style.paddingRight = ""; window.__lenis?.start(); prev?.focus?.(); };
  }, [open, onClose]);

  const pos = {
    center: { wrap: "items-center justify-center p-3", init: { opacity: 0, scale: 0.96, y: 12 }, anim: { opacity: 1, scale: 1, y: 0 } },
    right: { wrap: "justify-end", init: { x: "100%" }, anim: { x: 0 } },
    left: { wrap: "justify-start", init: { x: "-100%" }, anim: { x: 0 } },
    full: { wrap: "", init: { opacity: 0, y: -16 }, anim: { opacity: 1, y: 0 } },
    bottom: { wrap: "items-end", init: { y: "100%" }, anim: { y: 0 } },
  }[side];

  return (
    <AnimatePresence>
      {open && (
        <div className={cx("fixed inset-0 z-[80] flex", pos.wrap)}>
          <motion.div className="absolute inset-0 bg-bg/70 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div ref={ref} role="dialog" aria-modal="true" aria-label={label} data-lenis-prevent initial={pos.init} animate={pos.anim} exit={pos.init} transition={{ type: "tween", duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={cx("relative max-h-full overflow-y-auto shadow-[0_30px_60px_-20px_rgba(0,0,0,.7)]", className)}>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
