"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { media } from "@/data/media";
import type { Ratio, SlotType } from "@/lib/mediaSlots";
import { cx } from "@/lib/format";

const ratios: Record<Ratio, string> = { "16:9": "16 / 9", "4:5": "4 / 5", "1:1": "1 / 1", "3:4": "3 / 4", "21:9": "21 / 9", "4:3": "4 / 3" };

type Props = {
  id: string; type?: SlotType; ratio?: Ratio; label?: string; className?: string;
  /** Fill the parent (absolute) instead of reserving an aspect ratio. */
  fill?: boolean; compact?: boolean; idAt?: "top" | "bottom"; priority?: boolean; sizes?: string; alt?: string; reveal?: boolean;
};

/**
 * Every photo/video on the site. Empty → futuristic placeholder; filled (data/media.ts) → image/video
 * revealed with an inset clip-path and a 1.1 → 1 zoom-out. Aspect ratio is always reserved.
 */
export function MediaSlot({ id, type = "image", ratio = "4:5", label = "", className, fill, compact, idAt = "top", priority, sizes = "(max-width: 768px) 100vw, 50vw", alt, reveal = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(!reveal || priority);
  const v = media[id];
  const src = typeof v === "string" ? v : v?.src;
  const poster = typeof v === "object" ? v.poster : undefined;

  useEffect(() => {
    if (shown || !ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [shown]);

  const style = fill ? undefined : { aspectRatio: ratios[ratio] };
  const reveal_ = { clipPath: shown ? "inset(0% 0% 0% 0% round 0px)" : "inset(14% 14% 14% 14% round 18px)", transition: "clip-path 1.1s var(--ease)" };

  return (
    <div ref={ref} style={style} className={cx("media-slot", fill && "absolute inset-0", className)} data-cursor={src ? undefined : "soon"}>
      <div className="absolute inset-0" style={reveal_}>
        {src ? (
          <div className="absolute inset-0" style={{ transform: shown ? "scale(1)" : "scale(1.1)", transition: "transform 1.4s var(--ease)" }}>
            {type === "video" || /\.(mp4|webm|mov)$/i.test(src) ? (
              <video className="h-full w-full object-cover" src={src} poster={poster} autoPlay muted loop playsInline preload={priority ? "auto" : "metadata"} aria-label={alt || label} />
            ) : (
              <Image src={src} alt={alt ?? label} fill sizes={sizes} priority={priority} className="object-cover" />
            )}
          </div>
        ) : (
          <div className="absolute inset-0 grad-border rounded-[inherit]" role="img" aria-label={`${label || id} — photo coming soon`}>
            <div className="media-shimmer" />
            <div className="absolute inset-0 grid place-items-center">
              <svg width={compact ? 18 : 34} height={compact ? 18 : 34} viewBox="0 0 34 34" aria-hidden className="opacity-70">
                <rect x="7" y="7" width="20" height="20" transform="rotate(45 17 17)" fill="none" stroke="url(#msg)" strokeWidth="1.3" />
                {type === "video" && <path d="M14.5 12.5v9l7-4.5z" fill="#F4EFE6" opacity=".8" />}
                <defs><linearGradient id="msg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#27B4FF" /><stop offset="1" stopColor="#FF4A3D" /></linearGradient></defs>
              </svg>
            </div>
            {!compact && idAt === "bottom" && <span className="mono-label absolute bottom-3 left-3 right-3 truncate text-[9.5px] text-dim/80">[ {id} ] · {ratio}</span>}
            {!compact && idAt === "top" && (
              <>
                <span className="mono-label absolute left-3 top-3 text-[10px] text-dim">[ {id} ]</span>
                <span className="mono-label absolute bottom-3 left-3 right-3 truncate text-[10px] text-dim/80">{ratio} · {type === "video" ? "Video" : "Image"}{label && ` · ${label}`}</span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
