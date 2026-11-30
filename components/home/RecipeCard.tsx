import Link from "next/link";
import type { Recipe } from "@/lib/types";
import { getProduct } from "@/lib/catalog";
import { recipeSlot } from "@/lib/mediaSlots";
import { cx } from "@/lib/format";
import { VegDot } from "@/components/ui/brand";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { AddAllButton } from "@/components/product/AddAll";

export function RecipeCard({ r, large }: { r: Recipe; large?: boolean }) {
  return (
    <article className="spotlight glass group flex h-full flex-col overflow-hidden rounded-[24px] p-2.5">
      <Link href={`/recipes/${r.slug}`} data-cursor="view" className={cx("relative block overflow-hidden rounded-[18px]", large && "aspect-[4/3] lg:aspect-auto lg:min-h-[360px] lg:flex-1")}>
        {large ? <MediaSlot idAt="bottom" id={recipeSlot(r.slug)} fill label={r.title} sizes="(max-width:768px) 100vw, 60vw" className="transition-transform duration-700 group-hover:scale-[1.04]" />
          : <MediaSlot idAt="bottom" id={recipeSlot(r.slug)} ratio="4:3" label={r.title} sizes="(max-width:768px) 100vw, 33vw" className="transition-transform duration-700 group-hover:scale-[1.04]" />}
        <span className="glass-strong mono-label absolute left-3 top-3 flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[10px]"><VegDot veg={r.isVeg} size={10} />{r.isVeg ? "Veg" : "Non-Veg"}</span>
      </Link>
      <div className="flex flex-col p-3 sm:p-4">
        <p className="mono-label text-dim">{r.time} min · {r.difficulty}</p>
        <h3 className={cx("mt-2 uppercase", large ? "type-h3" : "text-xl")}><Link href={`/recipes/${r.slug}`} className="hover:text-blue-glow">{r.title}</Link></h3>
        <div className="mt-4 rounded-[14px] border border-line bg-surface p-3 text-sm">
          <p className="mono-label mb-1 text-[10px] text-dim">Products used</p>
          <p>{r.products.map((x) => getProduct(x.id)?.name).join(" · ")}</p>
        </div>
        <AddAllButton items={r.products} className="mt-4 w-full" />
      </div>
    </article>
  );
}
