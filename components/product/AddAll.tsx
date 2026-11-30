"use client";
import { useRef, useState } from "react";
import type { ComboItem } from "@/lib/types";
import { useAddToCart } from "@/lib/useAddToCart";
import { useUI } from "@/lib/store";
import { cx } from "@/lib/format";

export function AddAllButton({ items, label = "Add all to cart", className, variant = "red" }: { items: ComboItem[]; label?: string; className?: string; variant?: "red" | "white" | "blue" }) {
  const add = useAddToCart();
  const setUI = useUI((s) => s.set);
  const ref = useRef<HTMLButtonElement>(null);
  const [done, setDone] = useState(false);
  return (
    <button ref={ref} type="button" onClick={() => { items.forEach((it, i) => add(it.id, it.size, 1, { from: i === 0 ? ref.current : null, openDrawer: false })); setDone(true); setTimeout(() => setUI({ cartOpen: true }), 600); }}
      className={cx("inline-flex h-12 items-center justify-center rounded-full px-6 font-bold transition", variant === "red" ? "bg-red text-white hover:bg-red-deep" : variant === "blue" ? "bg-blue text-white hover:bg-blue-deep" : "bg-white text-red-deep hover:bg-ivory", className)}>
      {done ? "Added ✓" : label}
    </button>
  );
}
