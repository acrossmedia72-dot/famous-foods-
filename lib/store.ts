"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem } from "./types";
import { getProduct, products } from "./catalog";

/** Drop saved cart/wishlist entries whose product or size is no longer sold (e.g. after a catalogue change). */
const sold = (id: string, size?: string) => { const p = getProduct(id); return !!p && products.includes(p) && (size === undefined || p.variants.some((v) => v.size === size)); };

const keyOf = (id: string, size: string, picks?: string[]) => [id, size, ...(picks ? [...picks].sort() : [])].join("|");

type ShopState = {
  cart: CartItem[];
  coupon: string;
  wishlist: string[];
  recent: string[];
  add: (id: string, size: string, qty?: number, picks?: string[]) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  setCoupon: (c: string) => void;
  toggleWish: (id: string) => boolean;
  viewed: (id: string) => void;
};

export const useShop = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [], coupon: "", wishlist: [], recent: [],
      add: (id, size, qty = 1, picks) => set((s) => {
        const key = keyOf(id, size, picks);
        const ex = s.cart.find((c) => c.key === key);
        if (ex) return { cart: s.cart.map((c) => (c.key === key ? { ...c, qty: Math.min(99, c.qty + qty) } : c)) };
        return { cart: [...s.cart, { key, id, size, qty, picks }] };
      }),
      setQty: (key, qty) => set((s) => ({ cart: qty <= 0 ? s.cart.filter((c) => c.key !== key) : s.cart.map((c) => (c.key === key ? { ...c, qty: Math.min(99, qty) } : c)) })),
      remove: (key) => set((s) => ({ cart: s.cart.filter((c) => c.key !== key) })),
      clear: () => set({ cart: [], coupon: "" }),
      setCoupon: (coupon) => set({ coupon }),
      toggleWish: (id) => { const has = get().wishlist.includes(id); set({ wishlist: has ? get().wishlist.filter((w) => w !== id) : [...get().wishlist, id] }); return !has; },
      viewed: (id) => set((s) => ({ recent: [id, ...s.recent.filter((r) => r !== id)].slice(0, 10) })),
    }),
    {
      name: "ff-shop", storage: createJSONStorage(() => localStorage), skipHydration: true, version: 1,
      merge: (persisted, current) => {
        const p = (persisted || {}) as Partial<ShopState>;
        return {
          ...current, ...p,
          cart: (p.cart || []).filter((c) => sold(c.id, c.size)),
          wishlist: (p.wishlist || []).filter((id) => sold(id)),
          recent: (p.recent || []).filter((id) => sold(id)),
        };
      },
    },
  ),
);

type UIState = {
  cartOpen: boolean; searchOpen: boolean; wishOpen: boolean; menuOpen: boolean; quickView: string | null; hydrated: boolean;
  set: (p: Partial<Omit<UIState, "set">>) => void;
};
export const useUI = create<UIState>()((set) => ({
  cartOpen: false, searchOpen: false, wishOpen: false, menuOpen: false, quickView: null, hydrated: false,
  set: (p) => set(p),
}));
export const useHydrated = () => useUI((s) => s.hydrated);
