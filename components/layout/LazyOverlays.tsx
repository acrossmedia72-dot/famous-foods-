"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

// Overlays are never in the first paint, so they load after hydration (keeps initial JS small).
const CartDrawer = dynamic(() => import("./CartDrawer").then((m) => m.CartDrawer), { ssr: false });
const WishlistDrawer = dynamic(() => import("./Wishlist").then((m) => m.WishlistDrawer), { ssr: false });
const SearchOverlay = dynamic(() => import("./Search").then((m) => m.SearchOverlay), { ssr: false });
const QuickView = dynamic(() => import("@/components/product/QuickView").then((m) => m.QuickView), { ssr: false });
const WelcomePopup = dynamic(() => import("./Extras").then((m) => m.WelcomePopup), { ssr: false });

export function LazyOverlays() {
  const path = usePathname();
  if (path.startsWith("/admin")) return null;
  return (<><CartDrawer /><WishlistDrawer /><SearchOverlay /><QuickView /><WelcomePopup /></>);
}
