"use client";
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
        <div role="region" aria-label="Cookie consent" className="fixed inset-x-3 bottom-[76px] z-[70] mx-auto flex max-w-xl items-center gap-3 rounded-[14px] bg-ink p-3 pl-4 text-sm text-ivory shadow-lift lg:bottom-4">
          <p className="flex-1">We use cookies to remember your cart and improve the site. <a href="/privacy-policy" className="underline">Learn more</a></p>
          <button onClick={() => { put("ff-consent", "no"); setConsent("no"); }} className="h-11 rounded-full px-3 text-ivory/80 hover:text-white">Decline</button>
          <button onClick={() => { put("ff-consent", "yes"); setConsent("yes"); }} className="h-11 rounded-full bg-blue px-5 font-bold">Accept</button>
        </div>
      )}
    </>
  );
}

/** First visit only, ≤1.2s: the two diamond halves slide in and lock together. */
export function OpeningLoader() {
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (get("ff-loaded") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    put("ff-loaded", "1"); setShow(true);
    const a = setTimeout(() => setLeaving(true), 850), b = setTimeout(() => setShow(false), 1200);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (!show) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-ivory transition-opacity duration-300" style={{ opacity: leaving ? 0 : 1 }}>
      <svg width="140" height="140" viewBox="0 0 100 100">
        <g style={{ animation: "ff-in-a .6s cubic-bezier(.2,.9,.3,1) both" }}><rect x="20" y="20" width="42" height="42" rx="4" transform="rotate(45 41 41)" fill="#048ECF" /></g>
        <g style={{ animation: "ff-in-b .6s cubic-bezier(.2,.9,.3,1) both" }}><rect x="38" y="38" width="42" height="42" rx="4" transform="rotate(45 59 59)" fill="#AF2620" /></g>
      </svg>
      <style>{`@keyframes ff-in-a{from{transform:translate(-60px,-60px);opacity:0}to{transform:none;opacity:1}}@keyframes ff-in-b{from{transform:translate(60px,60px);opacity:0}to{transform:none;opacity:1}}`}</style>
    </div>
  );
}

/** Once per visitor, after 25s or desktop exit intent; never on checkout. */
export function WelcomePopup() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (path.startsWith("/checkout") || path.startsWith("/order") || get("ff-welcome")) return;
    const show = () => { if (get("ff-welcome")) return; put("ff-welcome", "1"); setOpen(true); };
    const t = setTimeout(show, 25000);
    const onLeave = (e: MouseEvent) => { if (e.clientY <= 0 && window.matchMedia("(pointer: fine)").matches) show(); };
    document.addEventListener("mouseout", onLeave);
    return () => { clearTimeout(t); document.removeEventListener("mouseout", onLeave); };
  }, [path]);
  const code = siteConfig.welcomeCoupon;
  return (
    <Dialog open={open} onClose={() => setOpen(false)} label="Welcome offer" className="w-[min(460px,94vw)] overflow-hidden rounded-[18px] bg-ivory text-center">
      <button onClick={() => setOpen(false)} aria-label="Close offer" className="absolute right-2 top-2 z-10 grid h-11 w-11 place-items-center rounded-full hover:bg-sand"><CloseIcon /></button>
      <div className="bg-blue-deep px-8 pb-8 pt-10 text-white">
        <DiamondMark size={64} mono="white" className="mx-auto" />
        <p lang="hi" className="font-deva mt-3 text-turmeric">स्वागत है</p>
        <h2 className="mt-1 text-3xl font-bold">Your first order is on us — well, 10% of it.</h2>
      </div>
      <div className="p-8">
        <p className="text-ink-soft">Use this code at checkout:</p>
        <button onClick={() => { navigator.clipboard?.writeText(code); setCopied(true); }} className="mt-3 inline-flex h-14 items-center gap-3 rounded-full border-2 border-dashed border-red px-8 font-mono text-2xl font-bold tracking-widest text-red">{code}</button>
        <p className="mt-2 h-5 text-sm text-veg" aria-live="polite">{copied ? "Copied!" : ""}</p>
        <button onClick={() => { useShop.getState().setCoupon(code); setOpen(false); }} className="mt-2 h-12 w-full rounded-full bg-red font-bold text-white hover:bg-red-deep">Apply to my cart</button>
      </div>
    </Dialog>
  );
}

export function TestModeBanner({ mode }: { mode: "test" | "demo" | "live" }) {
  if (mode === "live") return null;
  return (
    <div className="relative z-[62] bg-turmeric px-4 py-1.5 text-center text-xs font-bold text-ink">
      {mode === "test" ? "TEST MODE — Razorpay test keys active. No real money is charged." : "DEMO MODE — payments not configured yet. Checkout simulates an order; nothing is charged or sent."}
    </div>
  );
}
