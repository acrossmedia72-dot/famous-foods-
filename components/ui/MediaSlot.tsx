import Image from "next/image";
import { media } from "@/data/media";
import type { Ratio, SlotType } from "@/lib/mediaSlots";
import { fallbackArt } from "@/lib/fallbackArt";
import { cx } from "@/lib/format";

const ratios: Record<Ratio, string> = { "16:9": "16 / 9", "4:5": "4 / 5", "1:1": "1 / 1", "3:4": "3 / 4", "21:9": "21 / 9", "4:3": "4 / 3" };

type Props = {
  id: string; type?: SlotType; ratio?: Ratio; label?: string; className?: string;
  /** Fill the parent (absolute) instead of reserving an aspect ratio. */
  fill?: boolean; compact?: boolean; priority?: boolean; sizes?: string; alt?: string;
  /** Legacy props from the previous theme (ignored). */
  reveal?: boolean; idAt?: "top" | "bottom";
};

/**
 * Every photo/video on the site. Order of preference:
 * 1. a real file set in data/media.ts (next/image serves it as WebP/AVIF, lazy-loaded),
 * 2. the warm placeholder illustration for that slot,
 * 3. a quiet "photo coming soon" tile.
 * The aspect ratio is always reserved, so layouts never jump.
 */
export function MediaSlot({ id, type = "image", ratio = "4:5", label = "", className, fill, compact, priority, sizes = "(max-width: 768px) 100vw, 50vw", alt }: Props) {
  const v = media[id];
  const src = (typeof v === "string" ? v : v?.src) || "";
  const poster = typeof v === "object" ? v.poster : undefined;
  const art = src ? "" : fallbackArt(id);
  const style = fill ? undefined : { aspectRatio: ratios[ratio] };
  const altText = alt ?? label;
  return (
    <div style={style} className={cx("media-slot", fill && "absolute inset-0", className)}>
      {src ? (
        type === "video" || /\.(mp4|webm|mov)$/i.test(src) ? (
          <video className="zoom h-full w-full object-cover" src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-label={altText} />
        ) : (
          <Image src={src} alt={altText} fill sizes={sizes} priority={priority} className="zoom object-cover" />
        )
      ) : art ? (
        <Image src={art} alt={altText} fill sizes={sizes} priority={priority} loading={priority ? undefined : "lazy"} className="zoom object-cover" />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-muted" role="img" aria-label={`${altText || id} — photo coming soon`}>
          <div className="flex flex-col items-center gap-2 px-3 text-center">
            <svg width={compact ? 18 : 28} height={compact ? 18 : 28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="m21 16-5-5-8 8" /></svg>
            {!compact && <span className="text-xs">Photo coming soon</span>}
          </div>
        </div>
      )}
    </div>
  );
}
