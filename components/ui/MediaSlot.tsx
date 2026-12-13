import Image from "next/image";
import { media } from "@/data/media";
import type { Ratio, SlotType } from "@/lib/mediaSlots";
import { cx } from "@/lib/format";

const ratios: Record<Ratio, string> = { "16:9": "16 / 9", "4:5": "4 / 5", "1:1": "1 / 1", "3:4": "3 / 4", "21:9": "21 / 9", "4:3": "4 / 3" };

type Props = {
  id: string; type?: SlotType; ratio?: Ratio;
  /** Short description shown in the empty placeholder, e.g. "Ginger Garlic Paste – pack shot". */
  label?: string; className?: string;
  /** Fill the parent (absolute) instead of reserving an aspect ratio. */
  fill?: boolean; compact?: boolean; priority?: boolean; sizes?: string; alt?: string;
  /** Legacy props (ignored). */
  reveal?: boolean; idAt?: "top" | "bottom";
};

/**
 * Every photo/video on the site. If data/media.ts has a file for this slot it is shown
 * (next/image → WebP/AVIF, lazy-loaded). Otherwise a clean empty placeholder is shown.
 * The aspect ratio is always reserved, so layouts never jump when photos are added.
 */
export function MediaSlot({ id, type = "image", ratio = "4:5", label, className, fill, compact, priority, sizes = "(max-width: 768px) 100vw, 50vw", alt }: Props) {
  const v = media[id];
  const src = (typeof v === "string" ? v : v?.src) || "";
  const poster = typeof v === "object" ? v.poster : undefined;
  const style = fill ? undefined : { aspectRatio: ratios[ratio] };
  const text = label || alt || id;
  return (
    <div style={style} className={cx("media-slot", fill && "absolute inset-0", className)}>
      {src ? (
        type === "video" || /\.(mp4|webm|mov)$/i.test(src) ? (
          <video className="zoom h-full w-full object-cover" src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-label={alt || text} />
        ) : (
          <Image src={src} alt={alt ?? text} fill sizes={sizes} priority={priority} className="zoom object-cover" />
        )
      ) : (
        <div className="absolute inset-0 grid place-items-center border border-line bg-beige" style={{ borderRadius: "inherit" }} role="img" aria-label={alt || text}>
          <div className="flex max-w-[85%] flex-col items-center gap-1.5 text-center text-[#8A7E72]">
            <svg width={compact ? 18 : 26} height={compact ? 18 : 26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
              {type === "video" ? <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m10 9 5 3-5 3z" /></> : <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="m21 16-5-5-8 8" /></>}
            </svg>
            {!compact && <span className="line-clamp-2 text-[11px] leading-tight">{type === "video" ? "Video" : "Image"} · {text}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
