"use client";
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
    <nav aria-label="Quick navigation" className="glass-strong fixed inset-x-3 bottom-[max(10px,env(safe-area-inset-bottom))] z-[55] flex rounded-full p-1 shadow-[0_20px_50px_-10px_rgba(0,0,0,.9)] lg:hidden">
      <Link href="/" className={cx(item, active("/"))}><HomeIcon size={22} />{en.nav.home}</Link>
      <Link href="/shop" className={cx(item, active("/shop"))}><GridIcon size={22} />{en.nav.shop}</Link>
      <Link href="/wholesale" className={cx(item, active("/wholesale"))}><StoreIcon size={22} />{en.nav.wholesale}</Link>
      <button type="button" data-cart-target onClick={() => setUI({ cartOpen: true })} className={cx(item, "relative text-text")} aria-label={`Cart, ${hydrated ? count : 0} items`}>
        <span className="relative"><BagIcon size={22} />{hydrated && count > 0 && <span className="btn btn-red absolute -right-2.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[0.62rem] font-semibold text-text shadow-[0_0_12px_rgba(255,74,61,.8)]">{count}</span>}</span>
        {en.nav.cart}
      </button>
    </nav>
  );
}

export function WhatsAppFloat() {
  const path = usePathname();
  if (path === "/checkout") return null;
  return (
    <a href={waLink(en.wa.question, siteConfig.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="Chat with Famous Foods on WhatsApp"
      data-magnetic className="glass-strong wa-pulse fixed bottom-[88px] right-4 z-[54] grid h-14 w-14 place-items-center rounded-full text-[#3ddc84] transition hover:scale-105 lg:bottom-6 lg:right-6">
      <WhatsAppIcon size={28} />
    </a>
  );
}
