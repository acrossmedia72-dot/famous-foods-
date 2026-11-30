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
  const item = "flex flex-1 flex-col items-center justify-center gap-0.5 text-[0.7rem] font-semibold min-h-[56px]";
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h)) ? "text-blue-deep" : "text-ink-soft";
  return (
    <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-[55] flex border-t border-ink/10 bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <Link href="/" className={cx(item, active("/"))}><HomeIcon size={22} />{en.nav.home}</Link>
      <Link href="/shop" className={cx(item, active("/shop"))}><GridIcon size={22} />{en.nav.shop}</Link>
      <Link href="/wholesale" className={cx(item, active("/wholesale"))}><StoreIcon size={22} />{en.nav.wholesale}</Link>
      <button type="button" data-cart-target onClick={() => setUI({ cartOpen: true })} className={cx(item, "relative text-ink-soft")} aria-label={`Cart, ${hydrated ? count : 0} items`}>
        <span className="relative"><BagIcon size={22} />{hydrated && count > 0 && <span className="absolute -right-2.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-red px-1 text-[0.62rem] font-bold text-white">{count}</span>}</span>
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
      className="wa-pulse fixed bottom-[76px] right-4 z-[54] grid h-14 w-14 place-items-center rounded-full bg-[#1f8f4e] text-white shadow-lift transition hover:scale-105 lg:bottom-6 lg:right-6">
      <WhatsAppIcon size={30} />
    </a>
  );
}
