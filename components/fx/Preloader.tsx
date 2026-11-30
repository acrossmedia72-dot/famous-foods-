"use client";
import { useEffect, useState } from "react";
import { reducedMotion } from "@/lib/motion";

/** First visit only, ≤1.8s: mono counter 000→100, the two diamond halves draw and lock, diagonal blue/red split wipe. */
export function Preloader() {
  const [phase, setPhase] = useState<"off" | "count" | "split">("off");
  const [n, setN] = useState(0);
  useEffect(() => {
    let seen = false;
    try { seen = !!localStorage.getItem("ff-intro"); localStorage.setItem("ff-intro", "1"); } catch {}
    if (seen || reducedMotion()) return;
    setPhase("count");
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1100);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick); else { setPhase("split"); setTimeout(() => setPhase("off"), 700); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  if (phase === "off") return null;
  const split = phase === "split";
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[130]">
      <div className="absolute inset-0 bg-[#04121b]" style={{ clipPath: "polygon(0 0,100% 0,0 100%)", transform: split ? "translate(-60%,-60%)" : "none", transition: "transform .7s var(--ease)", background: "linear-gradient(135deg,#06080C 40%,#03202f)" }} />
      <div className="absolute inset-0" style={{ clipPath: "polygon(100% 0,100% 100%,0 100%)", transform: split ? "translate(60%,60%)" : "none", transition: "transform .7s var(--ease)", background: "linear-gradient(135deg,#1a0706,#06080C 60%)" }} />
      <div className="absolute inset-0 grid place-items-center" style={{ opacity: split ? 0 : 1, transition: "opacity .25s" }}>
        <svg width="140" height="140" viewBox="0 0 100 100" style={{ filter: "drop-shadow(0 0 14px rgba(39,180,255,.6))" }}>
          <rect x="20" y="20" width="42" height="42" rx="3" transform="rotate(45 41 41)" fill="none" stroke="#27B4FF" strokeWidth="1.5" pathLength="1" strokeDasharray="1" strokeDashoffset="1" style={{ animation: "draw .8s var(--ease) forwards" }} />
          <rect x="38" y="38" width="42" height="42" rx="3" transform="rotate(45 59 59)" fill="none" stroke="#FF4A3D" strokeWidth="1.5" pathLength="1" strokeDasharray="1" strokeDashoffset="1" style={{ animation: "draw .8s .2s var(--ease) forwards", filter: "drop-shadow(0 0 10px rgba(255,74,61,.7))" }} />
        </svg>
      </div>
      <p className="mono-label absolute bottom-6 left-6 text-4xl tracking-normal text-text sm:text-6xl" style={{ opacity: split ? 0 : 1 }}>{String(n).padStart(3, "0")}</p>
      <p className="mono-label absolute bottom-7 right-6 text-dim" style={{ opacity: split ? 0 : 1 }}>Famous Foods · Mira Road</p>
    </div>
  );
}
