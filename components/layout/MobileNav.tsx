"use client";
import { track } from "@/lib/analytics";
import { getProduct, getCategory } from "@/lib/catalog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/lib/format";
import { useHydrated, useShop, useUI } from "@/lib/store";
import { siteConfig } from "@/site.config";
import en from "@/data/i18n/en.json";
import { waLink } from "@/lib/whatsapp";
import { BagIcon, GridIcon, HomeIcon, StoreIcon, WhatsAppIcon } from "@/components/ui/icons";

export function MobileBottomNav() {
  const path = usePathname();
  const hydrated = useHydrated();
  const count = useShop((s) => s.cart.reduce((n, c) => n + c.qty, 0));
  const setUI = useUI((s) => s.set);
  if (path === "/checkout") return null;
  const item = "flex flex-1 flex-col items-center justify-center gap-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] min-h-[56px] rounded-full transition-colors";
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h)) ? "text-blue-glow bg-blue/10" : "text-dim";
  return (
    <nav aria-label="Quick navigation" className="card fixed inset-x-3 bottom-[max(10px,env(safe-area-inset-bottom))] z-[55] flex rounded-full p-1 lg:hidden">
      <Link href="/" className={cx(item, active("/"))}><HomeIcon size={22} />{en.nav.home}</Link>
      <Link href="/shop" className={cx(item, active("/shop"))}><GridIcon size={22} />{en.nav.shop}</Link>
      <Link href="/wholesale" className={cx(item, active("/wholesale"))}><StoreIcon size={22} />{en.nav.wholesale}</Link>
      <button type="button" data-cart-target onClick={() => setUI({ cartOpen: true })} className={cx(item, "relative text-text")} aria-label={`Cart, ${hydrated ? count : 0} items`}>
        <span className="relative"><BagIcon size={22} />{hydrated && count > 0 && <span className="btn btn-red absolute -right-2.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[0.62rem] font-semibold text-text">{count}</span>}</span>
        {en.nav.cart}
      </button>
    </nav>
  );
}

export function WhatsAppFloat() {
  const path = usePathname();
  if (path.startsWith("/checkout")) return null;
  // Pre-filled message names the page or product the visitor is looking at.
  const slug = path.startsWith("/product/") ? path.split("/")[2] : "";
  const prod = slug ? getProduct(slug) : undefined;
  const msg = prod ? `Hi Famous Foods, I have a question about ${prod.name} (${siteConfig.url}${path}).`
    : path === "/" ? en.wa.question
    : `Hi Famous Foods, I have a question (I'm on the ${pageName(path)} page).`;
  return (
    <a href={waLink(msg, siteConfig.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="Chat with Famous Foods on WhatsApp"
      onClick={() => track("whatsapp_click", { location: "float", page: path, product_id: prod?.id })}
      className={cx("wa-pulse fixed right-4 z-[54] grid h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-lg transition hover:scale-105 lg:bottom-6 lg:right-6", path.startsWith("/product/") ? "bottom-24" : "bottom-5")}>
      <WhatsAppIcon size={30} />
    </a>
  );
}
function pageName(path: string) {
  const seg = path.split("/").filter(Boolean);
  if (seg[0] === "shop" && seg[1]) return (getCategory(seg[1])?.name || seg[1]) + " shop";
  return seg.map((x) => x.replace(/-/g, " ")).join(" / ") || "home";
}
