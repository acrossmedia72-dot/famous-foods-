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

function Confetti() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current!, ctx = c.getContext("2d")!;
    const W = (c.width = window.innerWidth), H = (c.height = window.innerHeight);
    const colors = ["#048ECF", "#AF2620", "#E0A526", "#035C88"];
    const ps = Array.from({ length: 120 }, () => ({ x: W / 2 + (Math.random() - 0.5) * 200, y: H / 3, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 12 - 4, s: 6 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: colors[Math.floor(Math.random() * 4)] }));
    let f = 0, raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      ps.forEach((p) => { p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Math.PI / 4 + p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s); ctx.restore(); });
      if (++f < 150) raf = requestAnimationFrame(tick); else ctx.clearRect(0, 0, W, H);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[90]" />;
}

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
  if (o === undefined) return <div className="h-96 animate-pulse rounded-[16px] bg-sand" />;
  if (!o) return <div className="rounded-[16px] bg-white p-10 text-center shadow-soft"><p className="font-serif text-2xl">We couldn&apos;t find that order on this device.</p><p className="mt-2 text-ink-soft">If you paid, it&apos;s safe — message us on WhatsApp with your Order ID.</p><a href={waLink("Hi Famous Foods, I placed an order but can't see the confirmation.")} className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-[#1f8f4e] px-6 font-bold text-white"><WhatsAppIcon /> WhatsApp us</a></div>;
  const c = o.customer;
  const reorder = `Hi Famous Foods, I'd like to reorder the same box as ${o.orderId}:\n${o.lines.map((l) => `• ${l.name} ${l.size} × ${l.qty}`).join("\n")}\nDeliver to: ${c.house}, ${c.street}, ${c.city} ${c.pincode}`;
  return (
    <>
      <Confetti />
      <div className="mb-8"><Steps current={3} /></div>
      {o.payment === "demo" && <p className="mb-4 rounded-[12px] bg-turmeric/25 p-3 text-center text-sm font-semibold">Demo order — payments aren&apos;t configured yet, so nothing was charged or sent.</p>}
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[16px] bg-white p-8 text-center shadow-soft">
          <DiamondTick />
          <p lang="hi" className="font-deva mt-4 text-xl text-red">शुक्रिया</p>
          <h1 className="text-[2rem] font-extrabold text-blue-deep">Thank you, {c.name.split(" ")[0]}!</h1>
          <p className="mt-2 text-ink-soft">{o.payment === "cod" ? "Your COD order is placed. We'll call you to confirm." : "Your payment was successful and your order is on its way to our kitchen."}</p>
          <p className="mt-5 text-sm text-ink-soft">Order ID</p>
          <p className="font-mono text-2xl font-bold tracking-wider">{o.orderId}</p>
          <p className="mt-4 text-sm">Expected delivery: <b>{o.eta}</b></p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <a href={waLink(`Hi Famous Foods, my Order ID is ${o.orderId}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1f8f4e] px-6 font-bold text-white"><WhatsAppIcon /> Message us on WhatsApp</a>
            <Link href="/shop" className="inline-flex h-12 items-center justify-center rounded-full border-2 border-blue-deep px-6 font-bold text-blue-deep">Continue shopping</Link>
          </div>
        </div>
        <div className="rounded-[16px] bg-white p-6 shadow-soft sm:p-8">
          <h2 className="text-xl font-bold text-blue-deep">Order details</h2>
          <ul className="mt-4 divide-y divide-ink/10 text-sm">{o.lines.map((l, i) => <li key={i} className="flex justify-between gap-3 py-2.5"><span>{l.name} <span className="text-ink-soft">{l.size} × {l.qty}</span></span><b>{formatINR(l.total)}</b></li>)}</ul>
          <dl className="mt-3 space-y-1 border-t border-ink/10 pt-3 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(o.subtotal)}</dd></div>
            {o.discount > 0 && <div className="flex justify-between text-veg"><dt>Discount {o.coupon}</dt><dd>−{formatINR(o.discount)}</dd></div>}
            <div className="flex justify-between"><dt>Delivery</dt><dd>{o.delivery ? formatINR(o.delivery) : "FREE"}</dd></div>
            {o.giftWrapFee > 0 && <div className="flex justify-between"><dt>Gift wrap</dt><dd>{formatINR(o.giftWrapFee)}</dd></div>}
            {o.codFee > 0 && <div className="flex justify-between"><dt>COD fee</dt><dd>{formatINR(o.codFee)}</dd></div>}
            <div className="flex justify-between text-lg font-extrabold"><dt>{o.payment === "cod" ? "To pay on delivery" : "Paid"}</dt><dd>{formatINR(o.total)}</dd></div>
          </dl>
          <h3 className="mt-6 font-sans text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Delivering to</h3>
          <address className="mt-1 not-italic">{c.name}<br />{c.house}, {c.street}<br />{c.city}, {c.state} {c.pincode}<br />+91 {c.phone.replace(/^\+?91/, "")}</address>
          <a href={waLink(reorder)} target="_blank" rel="noopener noreferrer" className="mt-6 block rounded-[12px] bg-sand p-4 font-semibold text-blue-deep hover:bg-sand/70">🔁 Reorder this same box anytime on WhatsApp →</a>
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
    <div className="mx-auto max-w-xl rounded-[16px] bg-white p-8 text-center shadow-soft sm:p-12">
      <span className="mx-auto grid h-20 w-20 rotate-45 place-items-center rounded-[14px] bg-red/10"><span className="-rotate-45 text-4xl font-bold text-red">!</span></span>
      <h1 className="mt-8 text-[2rem] font-extrabold text-blue-deep">{reason === "cancelled" ? "Payment cancelled" : "Payment didn't go through"}</h1>
      <p className="mt-3 text-lg">Your money is safe. If it was debited, it will be auto-refunded in 5–7 days.</p>
      <p className="mt-2 text-ink-soft">Your cart is still saved — you can try again.</p>
      <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <Link href="/checkout" className="inline-flex h-12 items-center justify-center rounded-full bg-red px-8 font-bold text-white hover:bg-red-deep">Retry payment</Link>
        <a href={waLink(`Hi Famous Foods, my payment failed${id ? ` (ref ${id})` : ""}. Can you help?`)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1f8f4e] px-6 font-bold text-white"><WhatsAppIcon /> WhatsApp help</a>
      </div>
    </div>
  );
}
