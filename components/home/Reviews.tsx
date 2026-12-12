import Link from "next/link";
import reviews from "@/data/reviews.json";
import { Stars } from "@/components/ui/brand";

/** Real reviews only: entries marked "sample": true in data/reviews.json are never shown. */
export const realReviews = reviews.filter((r) => !r.sample);

export function Reviews() {
  const list = realReviews.slice(0, 3);
  if (!list.length) return null;
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {list.map((r, i) => (
        <figure key={i} className="card flex flex-col rounded-2xl p-6">
          <Stars rating={r.rating} size={16} />
          <blockquote className="mt-3 flex-1 font-display text-lg leading-snug text-ink">“{r.quote}”</blockquote>
          <figcaption className="mt-5 border-t border-line pt-4 text-sm">
            <p className="font-semibold">{r.name}, <span className="font-normal text-muted">{r.city}</span></p>
            <p className="text-muted">Bought <Link href={`/product/${r.productId}`} className="text-second-text underline-offset-2 hover:underline">{r.product}</Link></p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
