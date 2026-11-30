"use client";
import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { minPrice } from "@/lib/pricing";
import { useShop, useUI } from "@/lib/store";
import { useAddToCart } from "@/lib/useAddToCart";
import { CloseIcon, HeartIcon, TrashIcon } from "@/components/ui/icons";
import { Dialog } from "./Dialog";

export function WishlistList({ onNavigate }: { onNavigate?: () => void }) {
  const list = useShop((s) => s.wishlist);
  const toggle = useShop((s) => s.toggleWish);
  const add = useAddToCart();
  if (!list.length) return (
    <div className="flex flex-col items-center gap-4 p-10 text-center">
      <span className="grid h-20 w-20 rotate-45 place-items-center rounded-[14px] bg-sand"><HeartIcon size={32} className="-rotate-45 text-red" /></span>
      <p className="mt-2 font-serif text-xl">Nothing saved yet.</p>
      <p className="text-ink-soft">Tap the heart on any product to keep it here.</p>
      <Link href="/shop" onClick={onNavigate} className="inline-flex h-12 items-center rounded-full bg-blue px-6 font-bold text-white">Explore products</Link>
    </div>
  );
  return (
    <ul className="divide-y divide-ink/10">
      {list.map((id) => {
        const p = getProduct(id); if (!p) return null;
        const v = p.variants.find((x) => x.inStock) || p.variants[0];
        return (
          <li key={id} className="flex items-center gap-3 py-4">
            <Link href={`/product/${p.slug}`} onClick={onNavigate} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[10px] bg-sand"><Image src={p.images[0]} alt={p.name} fill sizes="80px" className="object-cover" /></Link>
            <div className="min-w-0 flex-1"><p className="font-semibold">{p.name}</p><p className="text-sm text-red">from {formatINR(minPrice(p))}</p></div>
            {p.combo?.pick ? <Link href={`/product/${p.slug}`} onClick={onNavigate} className="inline-flex h-10 items-center rounded-full bg-red px-4 text-sm font-bold text-white">Choose</Link>
              : <button onClick={() => add(p.id, v.size)} disabled={!v.inStock} className="h-10 rounded-full bg-red px-4 text-sm font-bold text-white disabled:opacity-50">Add</button>}
            <button onClick={() => toggle(id)} aria-label={`Remove ${p.name} from wishlist`} className="grid h-10 w-10 place-items-center rounded-full text-ink-soft hover:bg-sand"><TrashIcon size={18} /></button>
          </li>
        );
      })}
    </ul>
  );
}

export function WishlistDrawer() {
  const open = useUI((s) => s.wishOpen);
  const setUI = useUI((s) => s.set);
  const close = () => setUI({ wishOpen: false });
  return (
    <Dialog open={open} onClose={close} label="Wishlist" side="right" className="flex h-full w-[min(100vw,440px)] flex-col bg-ivory">
      <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
        <h2 className="text-2xl font-bold text-blue-deep">Wishlist</h2>
        <button onClick={close} aria-label="Close wishlist" className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand"><CloseIcon /></button>
      </div>
      <div className="flex-1 overflow-y-auto px-5"><WishlistList onNavigate={close} /></div>
      <div className="border-t border-ink/10 p-4 text-center"><Link href="/wishlist" onClick={close} className="font-bold text-blue-deep hover:underline">Open wishlist page →</Link></div>
    </Dialog>
  );
}
