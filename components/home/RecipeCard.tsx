import Image from "next/image";
import Link from "next/link";
import type { Recipe } from "@/lib/types";
import { getProduct } from "@/lib/catalog";
import { VegDot } from "@/components/ui/brand";
import { ClockIcon, ChefIcon } from "@/components/ui/icons";
import { AddAllButton } from "@/components/product/AddAll";

export function RecipeCard({ r }: { r: Recipe }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[12px] bg-white shadow-soft transition hover:shadow-lift">
      <Link href={`/recipes/${r.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        <Image src={r.image} alt={r.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold"><VegDot veg={r.isVeg} size={12} />{r.isVeg ? "Veg" : "Non-Veg"}</span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold"><Link href={`/recipes/${r.slug}`} className="hover:text-blue-deep">{r.title}</Link></h3>
        <p className="mt-2 flex gap-4 text-sm text-ink-soft"><span className="inline-flex items-center gap-1"><ClockIcon size={16} />{r.time} min</span><span className="inline-flex items-center gap-1"><ChefIcon size={16} />{r.difficulty}</span></p>
        <div className="mt-4 rounded-[10px] bg-sand p-3 text-sm">
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.15em] text-ink-soft">Products used</p>
          <p>{r.products.map((x) => getProduct(x.id)?.name).join(" · ")}</p>
        </div>
        <AddAllButton items={r.products} className="mt-4 w-full" />
      </div>
    </article>
  );
}
