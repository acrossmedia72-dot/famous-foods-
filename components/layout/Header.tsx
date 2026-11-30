"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories } from "@/lib/catalog";
import { cx } from "@/lib/format";
import { useHydrated, useShop, useUI } from "@/lib/store";
import { siteConfig } from "@/site.config";
import en from "@/data/i18n/en.json";
import { waLink } from "@/lib/whatsapp";
import { DiamondMark, Logo, VegDot } from "@/components/ui/brand";
import { BagIcon, ChevronDown, CloseIcon, HeartIcon, MenuIcon, PhoneIcon, SearchIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Dialog } from "./Dialog";

const nav = [
  { href: "/combos", label: en.nav.combos },
  { href: "/wholesale", label: en.nav.wholesale },
  { href: "/recipes", label: en.nav.recipes },
  { href: "/about", label: en.nav.about },
  { href: "/contact", label: en.nav.contact },
];

export function AnnouncementBar() {
  const [i, setI] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => { try { if (sessionStorage.getItem("ff-ann") === "0") setHidden(true); } catch {} }, []);
  useEffect(() => { if (paused) return; const t = setInterval(() => setI((x) => (x + 1) % en.announce.length), 4000); return () => clearInterval(t); }, [paused]);
  if (hidden) return null;
  const msgs = siteConfig.festiveMode ? [`${siteConfig.festive.name} special: use ${siteConfig.festive.coupon} on orders above ₹999`, ...en.announce] : en.announce;
  const msg = msgs[i % msgs.length];
  const href = msg.includes("wholesale") ? "/wholesale" : "/shop";
  return (
    <div className="relative z-[61] bg-ink text-[0.82rem] font-medium text-ivory" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto flex h-9 max-w-[1280px] items-center justify-center px-12">
        <Link key={msg} href={href} className="truncate text-center hover:underline" style={{ animation: "fadein .4s ease" }} aria-live="polite">{msg}</Link>
      </div>
      <button type="button" aria-label="Dismiss announcement" onClick={() => { setHidden(true); try { sessionStorage.setItem("ff-ann", "0"); } catch {} }} className="absolute right-1 top-0 grid h-9 w-11 place-items-center text-ivory/70 hover:text-ivory"><CloseIcon size={16} /></button>
      <style>{`@keyframes fadein{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

function CountBadge({ n, label }: { n: number; label: string }) {
  if (!n) return null;
  return <span aria-label={`${n} ${label}`} className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-[5px] bg-red px-1 text-[0.68rem] font-bold text-white" style={{ transform: "rotate(45deg)" }}><span style={{ transform: "rotate(-45deg)" }}>{n}</span></span>;
}

export function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/" || pathname === "/wholesale";
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const hydrated = useHydrated();
  const cartCount = useShop((s) => s.cart.reduce((n, c) => n + c.qty, 0));
  const wishCount = useShop((s) => s.wishlist.length);
  const ui = useUI();
  useEffect(() => { const f = () => setScrolled(window.scrollY > 24); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => { setMega(false); ui.set({ menuOpen: false }); }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  const transparent = overHero && !scrolled && !mega;
  const tone = transparent ? "text-ivory" : "text-ink";
  const iconBtn = cx("relative grid h-11 w-11 place-items-center rounded-full transition", transparent ? "hover:bg-white/10" : "hover:bg-sand");

  return (
    <>
      <header className={cx("sticky top-0 z-[60] transition-[background,box-shadow] duration-300", transparent ? "bg-transparent" : "bg-ivory/95 shadow-[0_6px_24px_-12px_rgba(20,24,31,.25)] backdrop-blur", overHero && "-mb-[76px]")} onMouseLeave={() => setMega(false)}>
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center gap-2 px-4 sm:px-6 lg:px-8">
          <button type="button" className={cx(iconBtn, tone, "lg:hidden")} aria-label="Open menu" aria-expanded={ui.menuOpen} onClick={() => ui.set({ menuOpen: true })}><MenuIcon /></button>
          <Link href="/" aria-label="Famous Foods home" className="mr-auto lg:mr-0"><Logo light={transparent} compactOnMobile /></Link>

          <nav aria-label="Main" className="mx-auto hidden items-center gap-1 lg:flex">
            <div onMouseEnter={() => setMega(true)}>
              <button type="button" aria-expanded={mega} aria-controls="mega-menu" onClick={() => setMega((m) => !m)} className={cx("inline-flex h-11 items-center gap-1 rounded-full px-4 font-semibold", tone, pathname.startsWith("/shop") && "split-line")}>
                {en.nav.shop} <ChevronDown size={16} className={cx("transition", mega && "rotate-180")} />
              </button>
            </div>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onMouseEnter={() => setMega(false)} className={cx("inline-flex h-11 items-center rounded-full px-4 font-semibold transition hover:opacity-80", tone, pathname.startsWith(n.href) && "split-line")}>{n.label}</Link>
            ))}
          </nav>

          <div className={cx("flex items-center", tone)}>
            <button type="button" className={iconBtn} aria-label="Search products" onClick={() => ui.set({ searchOpen: true })}><SearchIcon /></button>
            <button type="button" className={cx(iconBtn, "hidden sm:grid")} aria-label="Open wishlist" onClick={() => ui.set({ wishOpen: true })}><HeartIcon /><CountBadge n={hydrated ? wishCount : 0} label="items in wishlist" /></button>
            <button type="button" data-cart-target className={iconBtn} aria-label="Open cart" onClick={() => ui.set({ cartOpen: true })}><BagIcon /><CountBadge n={hydrated ? cartCount : 0} label="items in cart" /></button>
          </div>
        </div>

        {/* Mega menu */}
        <div id="mega-menu" hidden={!mega} className="absolute inset-x-0 top-full hidden border-t border-ink/5 bg-ivory shadow-lift lg:block">
          <div className="mx-auto grid max-w-[1280px] grid-cols-4 gap-4 p-8">
            {categories.map((c) => (
              <Link key={c.id} href={`/shop/${c.id}`} className="group flex items-center gap-4 rounded-[12px] p-3 transition hover:bg-sand">
                <span className="diamond-mask relative h-16 w-16 shrink-0 overflow-hidden bg-sand"><Image src={c.image} alt="" fill sizes="64px" className="object-cover transition group-hover:scale-110" /></span>
                <span>
                  <span className="flex items-center gap-1.5 font-serif text-lg font-semibold text-blue-deep">{c.isVeg !== undefined && <VegDot veg={c.isVeg} size={12} />}{c.short}</span>
                  <span className="block text-sm text-ink-soft">{c.blurb}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="border-t border-ink/5 bg-sand/60 py-3 text-center text-sm"><Link href="/shop" className="font-bold text-blue-deep hover:underline">Shop all products →</Link></div>
        </div>
      </header>

      {/* Mobile drawer */}
      <Dialog open={ui.menuOpen} onClose={() => ui.set({ menuOpen: false })} label="Menu" side="left" className="flex h-full w-[min(88vw,380px)] flex-col bg-ivory">
        <div className="flex items-center justify-between border-b border-ink/5 p-4">
          <Logo />
          <button aria-label="Close menu" onClick={() => ui.set({ menuOpen: false })} className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand"><CloseIcon /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Shop by category</p>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((c) => (
              <Link key={c.id} href={`/shop/${c.id}`} className="flex min-h-[72px] flex-col justify-end rounded-[12px] bg-sand p-3 font-semibold leading-tight">
                <span className="mb-1 flex items-center gap-1">{c.isVeg !== undefined ? <VegDot veg={c.isVeg} size={12} /> : <DiamondMark size={16} />}</span>{c.short}
              </Link>
            ))}
          </div>
          <nav aria-label="Mobile" className="mt-6 flex flex-col">
            {[{ href: "/", label: en.nav.home }, { href: "/shop", label: "All products" }, ...nav, { href: "/faqs", label: "FAQs" }, { href: "/track-order", label: "Track order" }].map((n) => (
              <Link key={n.href} href={n.href} className="flex min-h-12 items-center border-b border-ink/5 font-serif text-xl font-semibold">{n.label}</Link>
            ))}
            <button onClick={() => ui.set({ menuOpen: false, wishOpen: true })} className="flex min-h-12 items-center border-b border-ink/5 text-left font-serif text-xl font-semibold">Wishlist</button>
          </nav>
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-ink/5 p-4">
          <a href={waLink(en.wa.question)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1f8f4e] font-bold text-white"><WhatsAppIcon /> WhatsApp</a>
          <a href={`tel:${siteConfig.phoneRaw}`} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-blue-deep font-bold text-blue-deep"><PhoneIcon size={18} /> Call</a>
        </div>
      </Dialog>
    </>
  );
}
