"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { OrderSummary } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { track } from "@/lib/analytics";
import { waLink } from "@/lib/whatsapp";
import { DiamondTick } from "@/components/ui/brand";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Steps } from "./CheckoutClient";

export function OrderSuccess() {
  const sp = useSearchParams();
  const [o, setO] = useState<OrderSummary | null | undefined>(undefined);
  const tracked = useRef(false);
  useEffect(() => {
    try { const x = JSON.parse(localStorage.getItem("ff-last-order") || "null"); setO(x && (!sp.get("id") || x.orderId === sp.get("id")) ? x : null); } catch { setO(null); }
  }, [sp]);
  useEffect(() => {
    if (o && !tracked.current && o.payment !== "demo") {
      tracked.current = true;
      track("purchase", { transaction_id: o.orderId, value: o.total, shipping: o.delivery, coupon: o.coupon, items: o.lines.map((l) => ({ item_id: l.id, item_name: l.name, item_variant: l.size, price: l.unit, quantity: l.qty })) });
    }
  }, [o]);
  if (o === undefined) return <div className="h-96 animate-pulse rounded-2xl bg-surface" />;
  if (!o) return <div className="rounded-2xl glass p-10 text-center"><p className="font-display text-2xl">We couldn&apos;t find that order on this device.</p><p className="mt-2 text-dim">If you paid, it&apos;s safe — message us on WhatsApp with your Order ID.</p><a href={waLink("Hi Famous Foods, I placed an order but can't see the confirmation.")} className="btn mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-wa px-6 font-semibold text-text"><WhatsAppIcon /> WhatsApp us</a></div>;
  const c = o.customer;
  const reorder = `Hi Famous Foods, I'd like to reorder the same box as ${o.orderId}:\n${o.lines.map((l) => `• ${l.name} ${l.size} × ${l.qty}`).join("\n")}\nDeliver to: ${c.house}, ${c.street}, ${c.city} ${c.pincode}`;
  return (
    <>
      <div className="mb-8"><Steps current={3} /></div>
      {o.payment === "demo" && <p className="mb-6 rounded-xl border border-line-2 bg-beige px-4 py-3 text-center text-sm text-ink">Demo order — payments aren&apos;t configured yet, so nothing was charged or sent.</p>}
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="card relative overflow-hidden rounded-2xl p-8 text-center sm:p-12">
          <div className="relative"><DiamondTick /></div>
          <p lang="hi" className="font-deva relative mt-6 text-xl text-saffron/90">शुक्रिया</p>
          <h1 className="relative mt-1 text-[clamp(36px,5vw,64px)] leading-[0.92] text-text">Thank you, {c.name.split(" ")[0]}!</h1>
          <p className="mt-2 text-dim">{o.payment === "cod" ? "Your COD order is placed. We'll call you to confirm." : "Your payment was successful and your order is on its way to our kitchen."}</p>
          <p className="mono-label mt-8 text-dim">Order ID</p>
          <p className="mt-2 font-mono text-[clamp(26px,4vw,44px)] tracking-[0.06em] text-text">{o.orderId}</p>
          <p className="mt-4 text-sm text-dim">Expected delivery: <b className="text-text">{o.eta}</b></p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <a href={waLink(`Hi Famous Foods, my Order ID is ${o.orderId}.`)} target="_blank" rel="noopener noreferrer" className="btn inline-flex h-12 items-center justify-center gap-2 rounded-full bg-wa px-6 font-semibold text-text"><WhatsAppIcon /> Message us on WhatsApp</a>
            <Link href="/shop" className="btn btn-ghost inline-flex h-12 items-center justify-center rounded-full px-6 font-semibold"><span className="btn-txt">Continue shopping</span></Link>
          </div>
        </div>
        <div className="glass rounded-2xl p-6 sm:p-8">
          <h2 className="mt-1 text-2xl text-text">Order details</h2>
          <ul className="mt-4 divide-y divide-line text-sm">{o.lines.map((l, i) => <li key={i} className="flex justify-between gap-3 py-2.5"><span>{l.name} <span className="text-dim">{l.size} × {l.qty}</span></span><b className="price font-normal">{formatINR(l.total)}</b></li>)}</ul>
          <dl className="mt-3 space-y-1 border-t border-line pt-3 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(o.subtotal)}</dd></div>
            {o.discount > 0 && <div className="flex justify-between text-veg"><dt>Discount {o.coupon}</dt><dd>−{formatINR(o.discount)}</dd></div>}
            <div className="flex justify-between"><dt>Delivery</dt><dd>{o.delivery ? formatINR(o.delivery) : "FREE"}</dd></div>
            {o.giftWrapFee > 0 && <div className="flex justify-between"><dt>Gift wrap</dt><dd>{formatINR(o.giftWrapFee)}</dd></div>}
            {o.codFee > 0 && <div className="flex justify-between"><dt>COD fee</dt><dd>{formatINR(o.codFee)}</dd></div>}
            <div className="flex items-baseline justify-between pt-2"><dt className="mono-label text-dim">{o.payment === "cod" ? "To pay on delivery" : "Paid"}</dt><dd className="price text-2xl">{formatINR(o.total)}</dd></div>
          </dl>
          <h3 className="mono-label mt-7 font-sans text-dim">Delivering to</h3>
          <address className="mt-1 not-italic">{c.name}<br />{c.house}, {c.street}<br />{c.city}, {c.state} {c.pincode}<br />+91 {c.phone.replace(/^\+?91/, "")}</address>
          <a href={waLink(reorder)} target="_blank" rel="noopener noreferrer" className="spotlight mt-6 block rounded-2xl border border-line bg-surface p-4 font-medium text-text transition hover:border-blue-glow/50">◆ Reorder this same box anytime on WhatsApp →</a>
        </div>
      </div>
    </>
  );
}

export function OrderFailed() {
  const sp = useSearchParams();
  const reason = sp.get("reason");
  const id = sp.get("id");
  return (
    <div className="card relative mx-auto max-w-xl overflow-hidden rounded-2xl p-8 text-center sm:p-12">
      <span className="relative mx-auto grid h-20 w-20 rotate-45 place-items-center rounded-2xl border border-red-glow/60 bg-red/20"><span className="-rotate-45 font-mono text-3xl text-text">!</span></span>
      <h1 className="relative mt-10 text-[clamp(32px,5vw,56px)] leading-[0.95] text-text">{reason === "cancelled" ? "Payment cancelled" : "Payment didn't go through"}</h1>
      <p className="relative mt-4 text-lg">Your money is safe. If it was debited, it will be auto-refunded in 5–7 days.</p>
      <p className="mt-2 text-dim">Your cart is still saved — you can try again.</p>
      <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <Link href="/checkout" className="btn btn-red inline-flex h-12 items-center justify-center rounded-full px-8 font-semibold">Retry payment</Link>
        <a href={waLink(`Hi Famous Foods, my payment failed${id ? ` (ref ${id})` : ""}. Can you help?`)} target="_blank" rel="noopener noreferrer" className="btn inline-flex h-12 items-center justify-center gap-2 rounded-full bg-wa px-6 font-semibold text-text"><WhatsAppIcon /> WhatsApp help</a>
      </div>
    </div>
  );
}
