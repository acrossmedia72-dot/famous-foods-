"use client";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getProduct } from "@/lib/catalog";
import { cx, formatINR } from "@/lib/format";
import { deliveryEstimate } from "@/lib/delivery";
import { isEmail, isIndianMobile } from "@/lib/validate";
import { useHydrated, useShop } from "@/lib/store";
import { track } from "@/lib/analytics";
import { siteConfig } from "@/site.config";
import type { Customer, OrderSummary } from "@/lib/types";
import { CouponField, FreeDeliveryBar, useCartTotals } from "@/components/layout/CartDrawer";
import { Field, inputCls } from "@/components/forms/WholesaleForm";
import { ChevronDown, LockIcon } from "@/components/ui/icons";

declare global { interface Window { Razorpay?: new (o: Record<string, unknown>) => { open: () => void; on: (e: string, cb: (r: unknown) => void) => void } } }

const STATES = ["Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"];
const SAVE_KEY = "ff-checkout";
type Form = Customer & { sameWhatsapp: boolean; whatsapp: string };
const empty: Form = { name: "", phone: "", email: "", pincode: "", city: "", state: "", house: "", street: "", landmark: "", note: "", giftWrap: false, giftMessage: "", sameWhatsapp: true, whatsapp: "" };

export function Steps({ current }: { current: number }) {
  const steps = ["Cart", "Details", "Payment", "Done"];
  return (
    <ol className="flex items-center gap-2 text-xs font-bold sm:text-sm" aria-label="Checkout progress">
      {steps.map((s, i) => (
        <li key={s} className="flex flex-1 items-center gap-2" aria-current={i === current ? "step" : undefined}>
          <span className={cx("grid h-7 w-7 shrink-0 rotate-45 place-items-center rounded-[6px]", i < current ? "bg-veg text-white" : i === current ? "bg-blue text-white" : "bg-sand text-ink-soft")}><span className="-rotate-45">{i < current ? "✓" : i + 1}</span></span>
          <span className={i === current ? "text-blue-deep" : "text-ink-soft"}>{s}</span>
          {i < steps.length - 1 && <span aria-hidden className={cx("h-0.5 flex-1 rounded", i < current ? "bg-veg" : "bg-sand")} />}
        </li>
      ))}
    </ol>
  );
}

export function CheckoutClient() {
  const router = useRouter();
  const hydrated = useHydrated();
  const cart = useShop((s) => s.cart);
  const coupon = useShop((s) => s.coupon);
  const clear = useShop((s) => s.clear);
  const [f, setF] = useState<Form>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [cod, setCod] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [pinState, setPinState] = useState<"idle" | "loading" | "ok" | "fail">("idle");
  const [summaryOpen, setSummaryOpen] = useState(false);
  const totals = useCartTotals({ cod, giftWrap: f.giftWrap });
  const began = useRef(false);
  const hasGift = cart.some((c) => getProduct(c.id)?.gift);

  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); if (s) setF((x) => ({ ...x, ...s, note: "", giftMessage: "", giftWrap: false })); } catch {} }, []);
  useEffect(() => { if (hydrated && cart.length && !began.current) { began.current = true; track("begin_checkout", { value: totals.total, coupon: coupon || undefined }); } }, [hydrated, cart.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = <K extends keyof Form>(k: K, v: Form[K]) => { setF((s) => ({ ...s, [k]: v })); setErrors((e) => ({ ...e, [k]: "" })); };

  async function lookupPin(pin: string) {
    if (!/^[1-9]\d{5}$/.test(pin)) return;
    setPinState("loading");
    try {
      const r = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const j = await r.json();
      const po = j?.[0]?.PostOffice?.[0];
      if (po) { setF((s) => ({ ...s, city: s.city || po.District, state: STATES.find((x) => x.toLowerCase() === String(po.State).toLowerCase()) || po.State })); setPinState("ok"); }
      else setPinState("fail");
    } catch { setPinState("fail"); }
  }

  function validate() {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!isIndianMobile(f.phone)) e.phone = "Enter a valid 10-digit mobile number.";
    if (!f.sameWhatsapp && f.whatsapp && !isIndianMobile(f.whatsapp)) e.whatsapp = "Enter a valid WhatsApp number.";
    if (f.email && !isEmail(f.email)) e.email = "That email doesn't look right.";
    if (!/^[1-9]\d{5}$/.test(f.pincode)) e.pincode = "Enter a valid 6-digit pincode.";
    if (!f.house?.trim()) e.house = "Please enter your house / flat.";
    if (!f.street?.trim()) e.street = "Please enter your street / area.";
    if (!f.city.trim()) e.city = "Please enter your city.";
    if (!f.state.trim()) e.state = "Please choose your state.";
    setErrors(e);
    if (Object.keys(e).length) setTimeout(() => document.querySelector<HTMLElement>("[aria-invalid=true]")?.focus(), 0);
    return !Object.keys(e).length;
  }

  function finish(summary: OrderSummary) {
    try { localStorage.setItem("ff-last-order", JSON.stringify(summary)); } catch {}
    clear();
    router.push(`/order-success?id=${summary.orderId}`);
  }

  async function pay() {
    setErr("");
    if (!validate()) return;
    const { sameWhatsapp, whatsapp, ...rest } = f;
    try { const { note, giftMessage, giftWrap, ...save } = rest; void note; void giftMessage; void giftWrap; localStorage.setItem(SAVE_KEY, JSON.stringify({ ...save, sameWhatsapp, whatsapp })); } catch {}
    const customer: Customer = { ...rest, phone: f.phone.replace(/[^\d+]/g, ""), note: [f.note, !sameWhatsapp && whatsapp ? `WhatsApp: ${whatsapp}` : ""].filter(Boolean).join(" · ") };
    const items = cart.map(({ id, size, qty, picks }) => ({ id, size, qty, picks }));
    setBusy(true);
    try {
      if (cod) {
        const r = await fetch("/api/cod-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items, coupon, customer }) });
        const j = await r.json(); if (!r.ok) throw new Error(j.error);
        return finish(j.summary);
      }
      const r = await fetch("/api/create-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items, coupon, customer }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Could not start payment.");
      if (j.mode === "demo") return finish(j.summary);
      if (!window.Razorpay) throw new Error("Payment window didn't load. Check your connection and try again.");
      const rz = new window.Razorpay({
        key: j.keyId, order_id: j.razorpayOrderId, amount: j.amount, currency: "INR",
        name: "Famous Foods", description: `Order ${j.ffId}`, image: `${window.location.origin}/images/logo-mark.svg`,
        prefill: { name: customer.name, contact: customer.phone, email: customer.email || undefined },
        notes: { ff_id: j.ffId }, theme: { color: "#048ECF" },
        handler: async (resp: Record<string, string>) => {
          setBusy(true);
          const v = await fetch("/api/verify-payment", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(resp) });
          const vj = await v.json().catch(() => ({}));
          if (v.ok && vj.ok) finish(vj.summary);
          else router.push(`/order-failed?reason=verify&id=${j.ffId}`);
        },
        modal: { ondismiss: () => { setBusy(false); router.push(`/order-failed?reason=cancelled`); } },
      });
      rz.on("payment.failed", () => { router.push(`/order-failed?reason=failed&id=${j.ffId}`); });
      rz.open();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
      setBusy(false);
    }
  }

  if (!hydrated) return <div className="h-96 animate-pulse rounded-[16px] bg-sand" />;
  if (!cart.length) return (
    <div className="rounded-[16px] bg-white p-10 text-center shadow-soft">
      <p className="font-serif text-2xl">Your cart is empty.</p>
      <Link href="/shop" className="mt-5 inline-flex h-12 items-center rounded-full bg-blue px-6 font-bold text-white">Continue shopping</Link>
    </div>
  );

  const eta = deliveryEstimate(f.pincode);
  const summary = (
    <div className="space-y-4">
      <ul className="divide-y divide-ink/10">
        {cart.map((c) => { const p = getProduct(c.id)!; const line = totals.lines.find((l) => l.id === c.id && l.size === c.size && (l.picks || []).join() === (c.picks || []).join()); return (
          <li key={c.key} className="flex items-center gap-3 py-3">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[8px] bg-sand"><Image src={p.images[0]} alt="" fill sizes="56px" className="object-cover" /><span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[0.65rem] font-bold text-white">{c.qty}</span></span>
            <span className="min-w-0 flex-1 text-sm"><span className="block font-semibold">{p.name}</span><span className="text-ink-soft">{c.size}</span></span>
            <span className="text-sm font-bold">{line ? formatINR(line.total) : "—"}</span>
          </li>
        ); })}
      </ul>
      <CouponField />
      <dl className="space-y-1.5 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(totals.subtotal)}</dd></div>
        {totals.discount > 0 && <div className="flex justify-between text-veg"><dt>Discount ({totals.coupon?.code})</dt><dd>−{formatINR(totals.discount)}</dd></div>}
        <div className="flex justify-between"><dt>Delivery</dt><dd>{totals.delivery ? formatINR(totals.delivery) : "FREE"}</dd></div>
        {totals.giftWrapFee > 0 && <div className="flex justify-between"><dt>Gift wrap</dt><dd>{formatINR(totals.giftWrapFee)}</dd></div>}
        {totals.codFee > 0 && <div className="flex justify-between"><dt>COD fee</dt><dd>{formatINR(totals.codFee)}</dd></div>}
        <div className="flex justify-between border-t border-ink/10 pt-2 text-lg font-extrabold"><dt>Total</dt><dd>{formatINR(totals.total)}</dd></div>
      </dl>
      <FreeDeliveryBar amount={totals.subtotal - totals.discount} />
      <p className="text-sm text-ink-soft">{eta ? <>Estimated delivery: <b className="text-ink">{eta.text}</b></> : "Enter your pincode to see the delivery date."}</p>
    </div>
  );

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <div className="mb-8"><Steps current={1} /></div>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          {/* Mobile collapsible summary */}
          <div className="rounded-[14px] bg-white shadow-soft lg:hidden">
            <button type="button" aria-expanded={summaryOpen} onClick={() => setSummaryOpen((o) => !o)} className="flex h-14 w-full items-center justify-between px-5 font-bold">
              <span className="flex items-center gap-2">Order summary <ChevronDown size={18} className={cx("transition", summaryOpen && "rotate-180")} /></span><span>{formatINR(totals.total)}</span>
            </button>
            {summaryOpen && <div className="border-t border-ink/10 p-5">{summary}</div>}
          </div>

          <section className="rounded-[14px] bg-white p-5 shadow-soft sm:p-7" aria-labelledby="h-contact">
            <h2 id="h-contact" className="mb-5 text-xl font-bold text-blue-deep">Contact</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Full name" required error={errors.name}><input id="name" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} className={inputCls(errors.name)} /></Field>
              <Field id="phone" label="Mobile number" required error={errors.phone}><div className="flex"><span className="grid h-12 place-items-center rounded-l-[10px] border border-r-0 border-ink/15 bg-sand px-3 text-sm font-semibold">+91</span><input id="phone" type="tel" inputMode="numeric" autoComplete="tel-national" value={f.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} className={cx(inputCls(errors.phone), "rounded-l-none")} /></div></Field>
              <label className="flex min-h-11 items-center gap-3 text-sm font-semibold sm:col-span-2"><input type="checkbox" checked={f.sameWhatsapp} onChange={(e) => set("sameWhatsapp", e.target.checked)} className="h-5 w-5 accent-[var(--brand-blue)]" /> Same number on WhatsApp</label>
              {!f.sameWhatsapp && <Field id="whatsapp" label="WhatsApp number" error={errors.whatsapp}><input id="whatsapp" type="tel" value={f.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} aria-invalid={!!errors.whatsapp} className={inputCls(errors.whatsapp)} /></Field>}
              <Field id="email" label="Email (optional, for receipt)" error={errors.email}><input id="email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} className={inputCls(errors.email)} /></Field>
            </div>
          </section>

          <section className="rounded-[14px] bg-white p-5 shadow-soft sm:p-7" aria-labelledby="h-addr">
            <h2 id="h-addr" className="mb-5 text-xl font-bold text-blue-deep">Delivery address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="pincode" label="Pincode" required error={errors.pincode} hint={pinState === "loading" ? "Looking up city…" : pinState === "ok" ? "City and state filled from pincode." : pinState === "fail" ? "Couldn't auto-fill — please type city and state." : "We'll fill city and state for you."}>
                <input id="pincode" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={f.pincode} onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); set("pincode", v); if (v.length === 6) lookupPin(v); }} aria-invalid={!!errors.pincode} aria-describedby={errors.pincode ? "pincode-err" : "pincode-hint"} className={inputCls(errors.pincode)} />
              </Field>
              <Field id="city" label="City" required error={errors.city}><input id="city" autoComplete="address-level2" value={f.city} onChange={(e) => set("city", e.target.value)} aria-invalid={!!errors.city} className={inputCls(errors.city)} /></Field>
              <Field id="state" label="State" required error={errors.state}><select id="state" autoComplete="address-level1" value={f.state} onChange={(e) => set("state", e.target.value)} aria-invalid={!!errors.state} className={inputCls(errors.state)}><option value="">Choose…</option>{STATES.map((s) => <option key={s}>{s}</option>)}{f.state && !STATES.includes(f.state) && <option>{f.state}</option>}</select></Field>
              <Field id="house" label="House / Flat / Building" required error={errors.house}><input id="house" autoComplete="address-line1" value={f.house} onChange={(e) => set("house", e.target.value)} aria-invalid={!!errors.house} className={inputCls(errors.house)} /></Field>
              <div className="sm:col-span-2"><Field id="street" label="Street / Area" required error={errors.street}><input id="street" autoComplete="address-line2" value={f.street} onChange={(e) => set("street", e.target.value)} aria-invalid={!!errors.street} className={inputCls(errors.street)} /></Field></div>
              <div className="sm:col-span-2"><Field id="landmark" label="Landmark (optional)"><input id="landmark" value={f.landmark} onChange={(e) => set("landmark", e.target.value)} className={inputCls()} /></Field></div>
              <div className="sm:col-span-2"><Field id="note" label="Delivery note (optional)"><input id="note" value={f.note} onChange={(e) => set("note", e.target.value)} placeholder="e.g. Please deliver after 6 pm" className={inputCls()} /></Field></div>
            </div>
            <div className="mt-5 rounded-[12px] bg-sand/70 p-4">
              <label className="flex min-h-11 items-center gap-3 font-semibold"><input type="checkbox" checked={!!f.giftWrap} onChange={(e) => set("giftWrap", e.target.checked)} className="h-5 w-5 accent-[var(--brand-red)]" /> 🎁 Gift wrap this order (+{formatINR(siteConfig.giftWrapFee)})</label>
              {(f.giftWrap || hasGift) && <div className="mt-3"><Field id="giftMessage" label="Gift message (optional)"><textarea id="giftMessage" maxLength={200} rows={2} value={f.giftMessage} onChange={(e) => set("giftMessage", e.target.value)} className={cx(inputCls(), "h-auto py-3")} placeholder="Happy Diwali! With love…" /></Field></div>}
            </div>
          </section>

          <section className="rounded-[14px] bg-white p-5 shadow-soft sm:p-7" aria-labelledby="h-pay">
            <h2 id="h-pay" className="mb-4 text-xl font-bold text-blue-deep">Payment</h2>
            {siteConfig.codEnabled && (
              <div className="mb-4 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Payment method">
                {[false, true].map((c) => <button key={String(c)} type="button" role="radio" aria-checked={cod === c} onClick={() => setCod(c)} className={cx("min-h-14 rounded-[12px] border-2 px-4 text-left font-semibold", cod === c ? "border-blue bg-blue/5" : "border-ink/10")}>{c ? `Cash on Delivery (+${formatINR(siteConfig.codFee)})` : "Pay online — UPI, cards, net banking"}</button>)}
              </div>
            )}
            <p className="mb-4 text-sm text-ink-soft">UPI · GPay · PhonePe · Paytm · Cards · Net banking · Wallets</p>
            <button type="button" onClick={pay} disabled={busy} className="flex h-16 w-full items-center justify-center gap-2 rounded-full bg-red text-lg font-extrabold text-white transition hover:bg-red-deep disabled:opacity-60">
              {busy ? "Please wait…" : cod ? `Place COD order · ${formatINR(totals.total)}` : <><LockIcon size={20} /> Pay {formatINR(totals.total)} securely</>}
            </button>
            {err && <p role="alert" className="mt-3 text-center text-sm font-semibold text-red">{err}</p>}
            <p className="mt-3 flex items-center justify-center gap-1.5 text-sm text-ink-soft"><LockIcon size={16} /> 100% secure payments by Razorpay</p>
            <p className="mt-2 text-center text-xs text-ink-soft">By placing this order you agree to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/refund-policy" className="underline">Refund Policy</Link>.</p>
          </section>
        </div>
        <aside className="hidden lg:block"><div className="sticky top-28 rounded-[14px] bg-white p-6 shadow-soft"><h2 className="mb-4 text-xl font-bold text-blue-deep">Order summary</h2>{summary}</div></aside>
      </div>
    </>
  );
}
