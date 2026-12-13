"use client";
import { track } from "@/lib/analytics";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/site.config";
import { useShop, useUI } from "@/lib/store";
import { DiamondMark } from "@/components/ui/brand";
import { CloseIcon } from "@/components/ui/icons";
import { Dialog } from "./Dialog";

const get = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const put = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };

/** Rehydrates persisted cart/wishlist after mount (avoids SSR mismatches). */
export function StoreHydrator() {
  const set = useUI((s) => s.set);
  useEffect(() => { Promise.resolve(useShop.persist.rehydrate()).finally(() => set({ hydrated: true })); }, [set]);
  return null;
}

export function ConsentAndAnalytics() {
  const [consent, setConsent] = useState<string | null>("pending");
  useEffect(() => setConsent(get("ff-consent")), []);
  const { ga4, metaPixel, clarity } = siteConfig.analytics;
  const granted = consent === "yes";
  return (
    <>
      {granted && ga4 && (<>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga4}');`}</Script>
      </>)}
      {granted && metaPixel && <Script id="fbq" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixel}');fbq('track','PageView');`}</Script>}
      {granted && clarity && <Script id="clarity" strategy="lazyOnload">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarity}");`}</Script>}
      {consent === null && (
        <div role="region" aria-label="Cookie consent" className="card fixed inset-x-3 bottom-[90px] z-[70] mx-auto flex max-w-xl items-center gap-3 rounded-2xl p-3 pl-4 text-sm text-text lg:bottom-4">
          <p className="flex-1">We use cookies to remember your cart and improve the site. <a href="/privacy-policy" className="underline">Learn more</a></p>
          <button onClick={() => { put("ff-consent", "no"); setConsent("no"); }} className="h-11 rounded-full px-3 text-dim hover:text-text">Decline</button>
          <button onClick={() => { put("ff-consent", "yes"); setConsent("yes"); }} className="btn btn-blue h-11 rounded-full px-5 font-semibold">Accept</button>
        </div>
      )}
    </>
  );
}

/** Once per visitor, after 25s or desktop exit intent; never on checkout. */
export function WelcomePopup() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  // Once per visitor; after 30s or on exit intent; never on checkout/order pages;
  // on product pages, never during the first 15s (let people read the product first).
  useEffect(() => {
    if (path.startsWith("/checkout") || path.startsWith("/order") || get("ff-welcome")) return;
    const start = Date.now();
    const isProduct = path.startsWith("/product/");
    const show = () => {
      if (get("ff-welcome") || location.pathname.startsWith("/checkout")) return;
      if (isProduct && Date.now() - start < 15000) return;
      put("ff-welcome", "1"); setOpen(true); track("popup_view", { popup: "welcome", page: path });
    };
    const t = setTimeout(show, 30000);
    const onLeave = (e: MouseEvent) => { if (e.clientY <= 0 && !e.relatedTarget && window.matchMedia("(pointer: fine)").matches) show(); };
    document.addEventListener("mouseout", onLeave);
    return () => { clearTimeout(t); document.removeEventListener("mouseout", onLeave); };
  }, [path]);
  const code = siteConfig.welcomeCoupon;
  return (
    <Dialog open={open} onClose={() => setOpen(false)} label="Welcome offer" className="card w-[min(460px,94vw)] overflow-hidden rounded-2xl text-center">
      <button onClick={() => setOpen(false)} aria-label="Close offer" className="absolute right-2 top-2 z-10 grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2"><CloseIcon /></button>
      <div className="relative overflow-hidden border-b border-line px-8 pb-8 pt-10 text-text">
        <DiamondMark size={64} className="relative mx-auto" />
        <p lang="hi" className="font-deva mt-3 text-saffron">स्वागत है</p>
        <h2 className="relative mt-2 text-[1.7rem] leading-[1]">Your first order is on us — well, 10% of it.</h2>
      </div>
      <div className="p-8">
        <p className="text-dim">Use this code at checkout:</p>
        <button onClick={() => { navigator.clipboard?.writeText(code); setCopied(true); track("popup_convert", { popup: "welcome", action: "copy", coupon: code }); }} className="mt-3 inline-flex h-14 items-center gap-3 rounded-full border border-dashed border-blue-glow/60 bg-blue/10 px-8 font-mono text-2xl tracking-[0.2em] text-text">{code}</button>
        <p className="mt-2 h-5 text-sm text-veg" aria-live="polite">{copied ? "Copied!" : ""}</p>
        <button onClick={() => { useShop.getState().setCoupon(code); setOpen(false); track("popup_convert", { popup: "welcome", action: "apply", coupon: code }); }} className="btn btn-red mt-2 h-12 w-full rounded-full font-semibold">Apply to my cart</button>
      </div>
    </Dialog>
  );
}

export function TestModeBanner({ mode }: { mode: "test" | "demo" | "live" }) {
  if (mode === "live") return null;
  return (
    <div className="relative z-[62] bg-saffron px-4 py-1.5 text-center font-mono text-[10.5px] font-medium tracking-[0.08em] text-bg">
      {mode === "test" ? "TEST MODE — Razorpay test keys active. No real money is charged." : "DEMO MODE — payments not configured yet. Checkout simulates an order; nothing is charged or sent."}
    </div>
  );
}
