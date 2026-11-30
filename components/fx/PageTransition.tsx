"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "@/lib/motion";

const titleFor = (p: string) => (p === "/" ? "HOME" : p.split("/").filter(Boolean).join(" / ").replace(/-/g, " ").toUpperCase());

/**
 * Diamond clip-path wipe in the signature gradient between pages (400ms out, 600ms in).
 * Works for every internal <Link>/<a> by intercepting clicks in the capture phase.
 */
export function PageTransition() {
  const router = useRouter();
  const path = usePathname();
  const [state, setState] = useState<"idle" | "cover" | "reveal">("idle");
  const [title, setTitle] = useState("");
  const pending = useRef<string | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.("a") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
      if (reducedMotion()) return; // plain navigation; content fades in via template
      e.preventDefault();
      pending.current = url.pathname + url.search + url.hash;
      setTitle(titleFor(url.pathname));
      setState("cover");
      setTimeout(() => router.push(pending.current!), 400);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    if (state !== "cover" || !pending.current) return;
    if (path === pending.current.split(/[?#]/)[0]) {
      pending.current = null;
      requestAnimationFrame(() => { setState("reveal"); setTimeout(() => setState("idle"), 600); });
    }
  }, [path, state]);

  if (state === "idle") return null;
  const clip = state === "cover" ? "polygon(50% -60%, 160% 50%, 50% 160%, -60% 50%)" : "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)";
  return (
    <div aria-hidden className="pointer-events-auto fixed inset-0 z-[125] grid place-items-center"
      style={{ background: "var(--grad)", clipPath: clip, transition: `clip-path ${state === "cover" ? 400 : 600}ms var(--ease)`, animation: state === "cover" ? "pt-in .4s var(--ease)" : undefined }}>
      <p className="mono-label text-sm text-text" style={{ opacity: state === "cover" ? 1 : 0, transition: "opacity .2s" }}>[ {title} ]</p>
      <style>{`@keyframes pt-in{from{clip-path:polygon(50% 50%,50% 50%,50% 50%,50% 50%)}}`}</style>
    </div>
  );
}
