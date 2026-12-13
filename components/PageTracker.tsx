"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";

/** page_view on every route change; page_leave with time on page (ms) and max scroll depth (%). */
export function PageTracker() {
  const path = usePathname();
  const start = useRef(0);
  const maxScroll = useRef(0);
  const sent = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      const pct = h > 0 ? Math.min(100, Math.round((scrollY / h) * 100)) : 100;
      if (pct > maxScroll.current) maxScroll.current = pct;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    start.current = Date.now(); maxScroll.current = 0; sent.current = false;
    track("page_view", { title: document.title });
    const leave = () => {
      if (sent.current) return;
      sent.current = true;
      track("page_leave", { time_on_page_ms: Date.now() - start.current, scroll_depth: maxScroll.current, page: path });
    };
    const onVis = () => { if (document.visibilityState === "hidden") leave(); else if (sent.current) { sent.current = false; start.current = Date.now(); } };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", leave);
    return () => { leave(); document.removeEventListener("visibilitychange", onVis); window.removeEventListener("pagehide", leave); };
  }, [path]);
  return null;
}
