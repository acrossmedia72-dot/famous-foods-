"use client";
import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/format";

const anim = {
  center: { wrap: "items-center justify-center p-3", from: "opacity-0 scale-[.97] translate-y-3", to: "opacity-100 scale-100 translate-y-0" },
  right: { wrap: "justify-end", from: "translate-x-full", to: "translate-x-0" },
  left: { wrap: "justify-start", from: "-translate-x-full", to: "translate-x-0" },
  full: { wrap: "", from: "opacity-0 -translate-y-3", to: "opacity-100 translate-y-0" },
  bottom: { wrap: "items-end", from: "translate-y-full", to: "translate-y-0" },
};

/** Accessible modal/drawer (CSS transitions, no animation library): focus trap, Esc to close, scroll lock. */
export function Dialog({ open, onClose, label, children, side = "center", className }: { open: boolean; onClose: () => void; label: string; children: React.ReactNode; side?: "center" | "right" | "left" | "full" | "bottom"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);

  // mount → next frame show (enter transition); hide → wait for transition → unmount
  useEffect(() => {
    if (open) { setMounted(true); const r = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true))); return () => cancelAnimationFrame(r); }
    setShown(false);
    const t = setTimeout(() => setMounted(false), 280);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const sw = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden"; html.style.paddingRight = `${sw}px`;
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
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey); html.style.overflow = ""; html.style.paddingRight = ""; prev?.focus?.(); };
  }, [open, onClose]);

  if (!mounted) return null;
  const a = anim[side];
  return (
    <div className={cx("fixed inset-0 z-[80] flex", a.wrap)}>
      <div className={cx("absolute inset-0 bg-ink/45 transition-opacity duration-300", shown ? "opacity-100" : "opacity-0")} onClick={onClose} aria-hidden />
      <div ref={ref} role="dialog" aria-modal="true" aria-label={label}
        className={cx("relative max-h-full overflow-y-auto transition-[transform,opacity] duration-300 ease-out", shown ? a.to : a.from, className)}>
        {children}
      </div>
    </div>
  );
}
