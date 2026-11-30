"use client";
import Link from "next/link";
import { useRef } from "react";
import reviews from "@/data/reviews.json";
import { Stars } from "@/components/ui/brand";
import { ChevronLeft, ChevronRight, ShieldIcon } from "@/components/ui/icons";

export function Reviews() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 340, behavior: "smooth" });
  return (
    <div>
      <div className="mb-4 flex justify-end gap-2">
        <button onClick={() => scroll(-1)} aria-label="Previous reviews" className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 hover:bg-white"><ChevronLeft /></button>
        <button onClick={() => scroll(1)} aria-label="Next reviews" className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 hover:bg-white"><ChevronRight /></button>
      </div>
      <div ref={ref} className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 no-scrollbar sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        {reviews.map((r, i) => (
          <figure key={i} className="flex w-[300px] shrink-0 snap-start flex-col rounded-[12px] bg-white p-6 shadow-soft sm:w-[340px]">
            <Stars rating={r.rating} size={16} />
            <blockquote className="mt-3 flex-1 font-serif text-lg leading-snug">“{r.quote.replace(/^SAMPLE REVIEW — /, "")}”</blockquote>
            <figcaption className="mt-5 border-t border-ink/10 pt-4 text-sm">
              <p className="font-bold">{r.name} · <span className="font-normal text-ink-soft">{r.city}</span></p>
              <p className="text-ink-soft">Bought <Link href={`/product/${r.productId}`} className="font-semibold text-blue-deep hover:underline">{r.product}</Link></p>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-veg"><ShieldIcon size={14} /> {r.sample ? "Sample review — replace before launch" : "Verified buyer"}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
