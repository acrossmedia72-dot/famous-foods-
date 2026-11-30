"use client";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { productSlot } from "@/lib/mediaSlots";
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
      <span className="grid h-20 w-20 rotate-45 place-items-center rounded-[20px] bg-surface"><HeartIcon size={32} className="-rotate-45 text-red-glow" /></span>
      <p className="mt-2 font-display text-xl">Nothing saved yet.</p>
      <p className="text-dim">Tap the heart on any product to keep it here.</p>
      <Link href="/shop" onClick={onNavigate} className="btn btn-blue inline-flex h-12 items-center rounded-full px-6 font-semibold">Explore products</Link>
    </div>
  );
  return (
    <ul className="divide-y divide-line">
      {list.map((id) => {
        const p = getProduct(id); if (!p) return null;
        const v = p.variants.find((x) => x.inStock) || p.variants[0];
        return (
          <li key={id} className="flex items-center gap-3 py-4">
            <Link href={`/product/${p.slug}`} onClick={onNavigate} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[10px] bg-surface"><MediaSlot id={productSlot(p.slug)} fill compact reveal={false} label={p.name} sizes="80px" /></Link>
            <div className="min-w-0 flex-1"><p className="font-semibold">{p.name}</p><p className="text-sm text-red-glow">from {formatINR(minPrice(p))}</p></div>
            {p.combo?.pick ? <Link href={`/product/${p.slug}`} onClick={onNavigate} className="btn btn-red inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold">Choose</Link>
              : <button onClick={() => add(p.id, v.size)} disabled={!v.inStock} className="btn btn-red h-10 rounded-full px-4 text-sm font-semibold disabled:opacity-50">Add</button>}
            <button onClick={() => toggle(id)} aria-label={`Remove ${p.name} from wishlist`} className="grid h-10 w-10 place-items-center rounded-full text-dim hover:bg-surface-2"><TrashIcon size={18} /></button>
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
    <Dialog open={open} onClose={close} label="Wishlist" side="right" className="flex h-full w-[min(100vw,440px)] flex-col bg-bg">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h2 className="text-2xl font-semibold text-text">Wishlist</h2>
        <button onClick={close} aria-label="Close wishlist" className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2"><CloseIcon /></button>
      </div>
      <div className="flex-1 overflow-y-auto px-5"><WishlistList onNavigate={close} /></div>
      <div className="border-t border-line p-4 text-center"><Link href="/wishlist" onClick={close} className="font-semibold text-blue-glow hover:underline">Open wishlist page →</Link></div>
    </Dialog>
  );
}
