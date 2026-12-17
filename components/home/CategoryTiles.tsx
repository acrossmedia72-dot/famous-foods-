import Link from "next/link";
import { MediaSlot } from "@/components/ui/MediaSlot";

const tiles = [
  { label: "Masalas", href: "/shop/veg-masalas", slot: "CAT-VEG-MASALA" },
  { label: "Pastes", href: "/shop/ginger-garlic-paste", slot: "CAT-GGP" },
  { label: "Birista", href: "/shop/birista", slot: "CAT-BIRISTA" },
  { label: "Ghee", href: "/shop/ghee", slot: "CAT-GHEE" },
  { label: "Pickles", href: "/shop/pickles", slot: "CAT-PICKLES" },
  { label: "Chai", href: "/shop/chai-patti", slot: "CAT-CHAI" },
  { label: "Combos", href: "/combos", slot: "CAT-COMBOS" },
];

/** Seven arch-shaped tiles; sideways scroll on mobile. */
export function CategoryTiles() {
  return (
    <ul className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0 lg:grid-cols-7">
      {tiles.map((t) => (
        <li key={t.label} className="w-[30vw] min-w-[108px] max-w-[150px] shrink-0 snap-start sm:w-auto sm:max-w-none">
          <Link href={t.href} className="card-hover group block text-center">
            <span className="block overflow-hidden rounded-t-full rounded-b-2xl border border-line bg-beige">
              <MediaSlot id={t.slot} ratio="3:4" label={`${t.label} – category`} alt={`${t.label} — shop the range`} sizes="160px" />
            </span>
            <span className="mt-3 block font-display text-lg font-medium text-ink group-hover:text-primary">{t.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
