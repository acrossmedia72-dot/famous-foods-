"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/lib/catalog";
import { cx } from "@/lib/format";
import { categorySlot } from "@/lib/mediaSlots";
import { useHydrated, useShop, useUI } from "@/lib/store";
import { siteConfig } from "@/site.config";
import en from "@/data/i18n/en.json";
import { waLink } from "@/lib/whatsapp";
import { Logo, VegDot } from "@/components/ui/brand";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Scramble } from "@/components/fx/Text";
import { BagIcon, ChevronDown, CloseIcon, HeartIcon, MenuIcon, PhoneIcon, SearchIcon, WhatsAppIcon } from "@/components/ui/icons";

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
    <div className="relative z-[61] border-b border-line bg-bg/60 text-text backdrop-blur" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto flex h-9 max-w-[1360px] items-center justify-center px-12">
        <Link key={msg} href={href} className="mono-label truncate text-center text-[10.5px] hover:text-blue-glow" style={{ animation: "fadein .5s var(--ease)" }} aria-live="polite"><span className="text-blue-glow">◆</span> {msg}</Link>
      </div>
      <button type="button" aria-label="Dismiss announcement" onClick={() => { setHidden(true); try { sessionStorage.setItem("ff-ann", "0"); } catch {} }} className="absolute right-1 top-0 grid h-9 w-11 place-items-center text-dim hover:text-text"><CloseIcon size={15} /></button>
      <style>{`@keyframes fadein{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

function CountBadge({ n, label }: { n: number; label: string }) {
  const [pulse, setPulse] = useState(0);
  const prev = useRef(n);
  useEffect(() => { if (n > prev.current) setPulse((p) => p + 1); prev.current = n; }, [n]);
  if (!n) return null;
  return <span key={pulse} aria-label={`${n} ${label}`} className={cx("btn btn-red absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 font-mono text-[10px] font-medium text-text shadow-[0_0_14px_rgba(255,74,61,.8)]", pulse > 0 && "badge-pulse")}>{n}</span>;
}

export function Header() {
  const pathname = usePathname();
  const [mega, setMega] = useState(false);
  const [compact, setCompact] = useState(false);
  const [hide, setHide] = useState(false);
  const [top, setTop] = useState(56);
  const hydrated = useHydrated();
  const cartCount = useShop((s) => s.cart.reduce((n, c) => n + c.qty, 0));
  const wishCount = useShop((s) => s.wishlist.length);
  const ui = useUI();
  const menuBtn = useRef<HTMLButtonElement>(null);
  const [origin, setOrigin] = useState("40px 40px");

  useEffect(() => {
    let last = scrollY, lastT = performance.now(), raf = 0;
    const f = () => {
      raf = 0;
      const y = scrollY, now = performance.now();
      const speed = (y - last) / Math.max(1, now - lastT);
      setCompact(y > 40);
      if (y < 120) setHide(false); else if (speed > 0.9) setHide(true); else if (y < last - 2) setHide(false);
      const bars = document.getElementById("top-bars");
      setTop(Math.max(12, (bars?.getBoundingClientRect().bottom ?? 0) + 12));
      last = y; lastT = now;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(f); };
    f(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  useEffect(() => { setMega(false); ui.set({ menuOpen: false }); }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!ui.menuOpen) return;
    const btn = menuBtn.current;
    const html = document.documentElement; html.style.overflow = "hidden"; window.__lenis?.stop();
    const k = (e: KeyboardEvent) => e.key === "Escape" && ui.set({ menuOpen: false });
    document.addEventListener("keydown", k);
    return () => { html.style.overflow = ""; window.__lenis?.start(); document.removeEventListener("keydown", k); btn?.focus(); };
  }, [ui.menuOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const openMenu = () => {
    const r = menuBtn.current?.getBoundingClientRect();
    if (r) setOrigin(`${r.left + r.width / 2}px ${r.top + r.height / 2}px`);
    ui.set({ menuOpen: true });
  };
  const iconBtn = "relative grid h-11 w-11 place-items-center rounded-full text-text transition hover:bg-surface-2";

  return (
    <>
      <header style={{ top, transform: hide && !mega ? "translateY(-160%)" : "none", transition: "transform .5s var(--ease), top .2s" }} className="fixed inset-x-0 z-[60] px-3 sm:px-4" onMouseLeave={() => setMega(false)}>
        <div className={cx("glass-strong mx-auto flex items-center gap-1 rounded-full pl-4 pr-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,.8)] transition-all duration-500", compact ? "h-[58px] max-w-[1120px]" : "h-[66px] max-w-[1240px]")} style={{ transitionTimingFunction: "var(--ease)" }}>
          <button ref={menuBtn} type="button" className={cx(iconBtn, "-ml-2 lg:hidden")} aria-label="Open menu" aria-expanded={ui.menuOpen} onClick={openMenu}><MenuIcon /></button>
          <Link href="/" aria-label="Famous Foods home" className="mr-auto lg:mr-0"><Logo compactOnMobile /></Link>

          <nav aria-label="Main" className="mx-auto hidden items-center lg:flex">
            <div onMouseEnter={() => setMega(true)}>
              <button type="button" aria-expanded={mega} aria-controls="mega-menu" onClick={() => setMega((m) => !m)} data-scramble-host data-magnetic className={cx("inline-flex h-11 items-center gap-1 rounded-full px-4 text-[0.92rem] font-medium", pathname.startsWith("/shop") ? "text-blue-glow" : "text-text")}>
                <Scramble text={en.nav.shop} onReveal={false} /> <ChevronDown size={15} className={cx("transition duration-300", mega && "rotate-180")} />
              </button>
            </div>
            {nav.map((n) => {
              const active = pathname.startsWith(n.href);
              return (
                <Link key={n.href} href={n.href} onMouseEnter={() => setMega(false)} data-scramble-host data-magnetic aria-current={active ? "page" : undefined} className={cx("relative inline-flex h-11 items-center rounded-full px-4 text-[0.92rem] font-medium transition-colors", active ? "text-blue-glow" : "text-text hover:text-blue-glow")}>
                  <Scramble text={n.label} onReveal={false} />
                  {active && <span aria-hidden className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rotate-45 bg-blue-glow shadow-[0_0_8px_var(--blue-glow)]" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center">
            <button type="button" className={iconBtn} aria-label="Search products" onClick={() => ui.set({ searchOpen: true })}><SearchIcon size={20} /></button>
            <button type="button" className={cx(iconBtn, "hidden sm:grid")} aria-label="Open wishlist" onClick={() => ui.set({ wishOpen: true })}><HeartIcon size={20} /><CountBadge n={hydrated ? wishCount : 0} label="items in wishlist" /></button>
            <button type="button" data-cart-target className={cx(iconBtn, "bg-surface-2")} aria-label="Open cart" onClick={() => ui.set({ cartOpen: true })}><BagIcon size={20} /><CountBadge n={hydrated ? cartCount : 0} label="items in cart" /></button>
          </div>
        </div>

        {/* Mega menu */}
        <div id="mega-menu" hidden={!mega} className="mx-auto mt-2 hidden max-w-[1120px] lg:block">
          <div className="glass-strong grid grid-cols-4 gap-2 rounded-[24px] p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)]" style={{ animation: "fadein .4s var(--ease)" }}>
            {categories.map((c, i) => (
              <Link key={c.id} href={`/shop/${c.id}`} className="spotlight group flex items-center gap-3 rounded-[16px] p-2.5 transition hover:bg-surface-2">
                <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-[10px]"><MediaSlot id={categorySlot(c.id)} ratio="3:4" fill compact reveal={false} label={c.name} /></span>
                <span className="min-w-0">
                  <span className="mono-label block text-[10px] text-dim">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex items-center gap-1.5 font-medium text-text group-hover:text-blue-glow">{c.isVeg !== undefined && <VegDot veg={c.isVeg} size={11} />}{c.short}</span>
                  <span className="block truncate text-xs text-dim">{c.blurb}</span>
                </span>
              </Link>
            ))}
            <Link href="/shop" className="mono-label col-span-4 rounded-[14px] border border-line py-3 text-center text-blue-glow hover:bg-surface-2">Shop all products →</Link>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu: diamond clip-path expanding from the menu button */}
      <div role={ui.menuOpen ? "dialog" : undefined} aria-modal={ui.menuOpen || undefined} aria-label="Menu" aria-hidden={!ui.menuOpen} inert={!ui.menuOpen} data-lenis-prevent
        className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-bg lg:hidden"
        style={{ clipPath: ui.menuOpen ? `circle(150% at ${origin})` : `circle(0% at ${origin})`, transition: "clip-path .7s var(--ease)", visibility: ui.menuOpen ? "visible" : "hidden", transitionProperty: "clip-path, visibility", transitionDuration: ".7s, 0s", transitionDelay: ui.menuOpen ? "0s, 0s" : "0s, .7s" }}>
        <div aria-hidden className="orb orb-a -right-40 -top-40 h-[420px] w-[420px]" />
        <div aria-hidden className="orb orb-b -bottom-40 -left-40 h-[380px] w-[380px]" />
        <div className="relative flex items-center justify-between px-4 pt-5">
          <Logo />
          <button aria-label="Close menu" onClick={() => ui.set({ menuOpen: false })} className="glass grid h-12 w-12 place-items-center rounded-full"><CloseIcon /></button>
        </div>
        <nav aria-label="Mobile" className="relative mt-8 flex flex-col px-5">
          {[{ href: "/", label: en.nav.home }, { href: "/shop", label: en.nav.shop }, ...nav, { href: "/faqs", label: "FAQs" }, { href: "/track-order", label: "Track order" }].map((n, i) => (
            <Link key={n.href} href={n.href} className="group flex min-h-[58px] items-baseline gap-4 border-b border-line py-2"
              style={{ transform: ui.menuOpen ? "none" : "translateY(40px)", opacity: ui.menuOpen ? 1 : 0, transition: `transform .8s var(--ease) ${0.15 + i * 0.05}s, opacity .6s ${0.15 + i * 0.05}s` }}>
              <span className="mono-label text-dim">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-[2rem] font-semibold uppercase leading-none tracking-[-0.03em] text-text group-hover:text-blue-glow">{n.label}</span>
            </Link>
          ))}
          <button onClick={() => ui.set({ menuOpen: false, wishOpen: true })} className="flex min-h-[58px] items-baseline gap-4 border-b border-line py-2 text-left" style={{ opacity: ui.menuOpen ? 1 : 0, transition: "opacity .6s .6s" }}>
            <span className="mono-label text-dim">{String(nav.length + 5).padStart(2, "0")}</span><span className="font-display text-[2rem] font-semibold uppercase leading-none tracking-[-0.03em]">Wishlist</span>
          </button>
          <p className="mono-label mt-8 text-dim">Shop by category</p>
          <div className="mt-3 flex flex-wrap gap-2">{categories.map((c) => <Link key={c.id} href={`/shop/${c.id}`} className="glass inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm">{c.isVeg !== undefined && <VegDot veg={c.isVeg} size={11} />}{c.short}</Link>)}</div>
        </nav>
        <div className="relative mt-auto grid grid-cols-2 gap-2 p-4 pb-[max(16px,env(safe-area-inset-bottom))]">
          <a href={waLink(en.wa.question)} target="_blank" rel="noopener noreferrer" className="btn inline-flex h-14 items-center justify-center gap-2 rounded-full bg-wa font-semibold text-text"><WhatsAppIcon /> WhatsApp</a>
          <a href={`tel:${siteConfig.phoneRaw}`} className="btn btn-ghost inline-flex h-14 items-center justify-center gap-2 rounded-full font-semibold"><PhoneIcon size={18} /> Call</a>
        </div>
      </div>
    </>
  );
}
