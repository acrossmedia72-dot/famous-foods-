"use client";
import Link from "next/link";
import { useRef } from "react";
import reviews from "@/data/reviews.json";
import { ChevronLeft, ChevronRight } from "@/components/ui/icons";

/** Draggable carousel (mouse drag + touch swipe + buttons). */
export function Reviews() {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 360, behavior: "smooth" });
  const down = (e: React.PointerEvent) => { if (e.pointerType !== "mouse" || !ref.current) return; drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false }; ref.current.style.scrollSnapType = "none"; };
  const move = (e: React.PointerEvent) => { if (!drag.current || !ref.current) return; const dx = e.clientX - drag.current.x; if (Math.abs(dx) > 3) drag.current.moved = true; ref.current.scrollLeft = drag.current.left - dx; };
  const up = () => { if (ref.current) ref.current.style.scrollSnapType = ""; drag.current = null; };
  return (
    <div>
      <div className="mb-5 flex justify-end gap-2">
        <button onClick={() => scroll(-1)} aria-label="Previous reviews" className="glass grid h-12 w-12 place-items-center rounded-full transition hover:border-blue-glow/60" data-magnetic><ChevronLeft /></button>
        <button onClick={() => scroll(1)} aria-label="Next reviews" className="glass grid h-12 w-12 place-items-center rounded-full transition hover:border-blue-glow/60" data-magnetic><ChevronRight /></button>
      </div>
      <div ref={ref} data-cursor="drag" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onClickCapture={(e) => { if (drag.current?.moved) e.preventDefault(); }}
        className="-mx-4 flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar active:cursor-grabbing sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
        {reviews.map((r, i) => (
          <figure key={i} className="spotlight glass flex w-[300px] shrink-0 select-none snap-start flex-col rounded-[24px] p-6 sm:w-[360px] sm:p-7">
            <p className="font-mono text-sm tracking-[0.2em] text-saffron" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}<span className="text-text/15">{"★".repeat(5 - r.rating)}</span> <span className="text-dim">{r.rating}.0</span></p>
            <blockquote className="font-accent mt-4 flex-1 text-[1.45rem] italic leading-[1.25] text-text">“{r.quote.replace(/^SAMPLE REVIEW — /, "")}”</blockquote>
            <figcaption className="mt-6 border-t border-line pt-4 text-sm">
              <p className="font-medium">{r.name} · <span className="text-dim">{r.city}</span></p>
              <p className="text-dim">Bought <Link href={`/product/${r.productId}`} className="text-blue-glow hover:underline" draggable={false}>{r.product}</Link></p>
              <p className="mono-label mt-3 text-[10px] text-veg">◆ {r.sample ? "Sample review — replace before launch" : "Verified buyer"}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
