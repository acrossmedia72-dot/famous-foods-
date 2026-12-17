"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { categories } from "@/lib/catalog";
import { cx } from "@/lib/format";
import { useHydrated, useShop, useUI } from "@/lib/store";
import { siteConfig } from "@/site.config";
import en from "@/data/i18n/en.json";
import { waLink } from "@/lib/whatsapp";
import { Logo, VegDot } from "@/components/ui/brand";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, PhoneIcon, SearchIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Dialog } from "./Dialog";

const nav = [
  { href: "/shop", label: en.nav.shop },
  { href: "/combos", label: en.nav.combos },
  { href: "/wholesale", label: en.nav.wholesale },
  { href: "/recipes", label: en.nav.recipes },
  { href: "/about", label: en.nav.about },
];

export function AnnouncementBar() {
  const msg = siteConfig.festiveMode
    ? `${siteConfig.festive.name} special: use ${siteConfig.festive.coupon} on orders above ₹999`
    : `Free delivery on orders above ₹${siteConfig.freeShippingThreshold} · Dispatch within 24 hours`;
  return (
    <div className="bg-primary text-white">
      <p className="mx-auto max-w-[1200px] px-4 py-2 text-center text-[13px] font-medium">{msg}</p>
    </div>
  );
}

function CountBadge({ n }: { n: number; label?: string }) {
  if (!n) return null;
  return <span aria-hidden className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">{n}</span>;
}

export function Header() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const cartCount = useShop((s) => s.cart.reduce((n, c) => n + c.qty, 0));
  const wishCount = useShop((s) => s.wishlist.length);
  const ui = useUI();
  useEffect(() => { ui.set({ menuOpen: false }); }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  const iconBtn = "relative grid h-11 w-11 place-items-center rounded-full text-ink transition hover:bg-beige hover:text-primary";

  return (
    <>
      <header className="sticky top-0 z-[60] border-b border-line bg-white">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center gap-2 px-4 sm:px-6">
          <button type="button" className={cx(iconBtn, "-ml-2 lg:hidden")} aria-label="Open menu" aria-expanded={ui.menuOpen} onClick={() => ui.set({ menuOpen: true })}><MenuIcon /></button>
          <Link href="/" aria-label="Famous Foods home" className="mr-auto lg:mr-0"><Logo /></Link>
          <nav aria-label="Main" className="mx-auto hidden items-center gap-1 lg:flex">
            {nav.map((n) => {
              const active = pathname.startsWith(n.href);
              return <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined} className={cx("rounded-full px-4 py-2 text-[15px] font-medium transition-colors", active ? "text-primary" : "text-ink hover:text-primary")}>{n.label}</Link>;
            })}
          </nav>
          <div className="flex items-center">
            <button type="button" className={iconBtn} aria-label="Search products" onClick={() => ui.set({ searchOpen: true })}><SearchIcon size={21} /></button>
            <button type="button" className={iconBtn} aria-label={`Open wishlist, ${hydrated ? wishCount : 0} item${wishCount === 1 ? "" : "s"}`} onClick={() => ui.set({ wishOpen: true })}><HeartIcon size={21} /><CountBadge n={hydrated ? wishCount : 0} label="items in wishlist" /></button>
            <button type="button" data-cart-target className={iconBtn} aria-label={`Open cart, ${hydrated ? cartCount : 0} item${cartCount === 1 ? "" : "s"}`} onClick={() => ui.set({ cartOpen: true })}><BagIcon size={21} /><CountBadge n={hydrated ? cartCount : 0} label="items in cart" /></button>
          </div>
        </div>
      </header>

      <Dialog open={ui.menuOpen} onClose={() => ui.set({ menuOpen: false })} label="Menu" side="left" className="flex h-full w-[min(86vw,360px)] flex-col bg-cream">
        <div className="flex items-center justify-between border-b border-line bg-white p-4">
          <Logo />
          <button aria-label="Close menu" onClick={() => ui.set({ menuOpen: false })} className="grid h-11 w-11 place-items-center rounded-full hover:bg-beige"><CloseIcon /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <nav aria-label="Mobile" className="flex flex-col">
            {[{ href: "/", label: en.nav.home }, ...nav, { href: "/contact", label: en.nav.contact }, { href: "/faqs", label: "FAQs" }, { href: "/track-order", label: "Track order" }].map((n) => (
              <Link key={n.href} href={n.href} className="flex min-h-[52px] items-center border-b border-line font-display text-xl text-primary">{n.label}</Link>
            ))}
            <button onClick={() => ui.set({ menuOpen: false, wishOpen: true })} className="flex min-h-[52px] items-center border-b border-line text-left font-display text-xl text-primary">Wishlist</button>
          </nav>
          <p className="eyebrow mt-6">Shop by category</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {categories.map((c) => (
              <Link key={c.id} href={`/shop/${c.id}`} className="card flex min-h-12 items-center gap-1.5 rounded-xl px-3 text-sm font-medium">{c.isVeg !== undefined && <VegDot veg={c.isVeg} size={11} />}{c.short}</Link>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-line bg-white p-4">
          <a href={waLink(en.wa.question)} target="_blank" rel="noopener noreferrer" className="btn h-12 bg-wa text-white"><WhatsAppIcon /> WhatsApp</a>
          <a href={`tel:${siteConfig.phoneRaw}`} className="btn btn-outline h-12"><PhoneIcon size={18} /> Call</a>
        </div>
      </Dialog>
    </>
  );
}
