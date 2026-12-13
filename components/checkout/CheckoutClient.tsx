"use client";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { productSlot } from "@/lib/mediaSlots";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getProduct } from "@/lib/catalog";
import { cx, formatINR } from "@/lib/format";
import { deliveryEstimate } from "@/lib/delivery";
import { isEmail, isIndianMobile } from "@/lib/validate";
import { useHydrated, useShop } from "@/lib/store";
import { track, trackingIds } from "@/lib/analytics";
import { cityForPincode, stateForPincode } from "@/lib/pincode";
import { TrustBadges } from "@/components/ui/brand";
import { waLink } from "@/lib/whatsapp";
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
  const steps = ["Cart", "Details", "Pay", "Done"];
  return (
    <ol className="flex items-center gap-2 text-sm sm:gap-3" aria-label="Checkout progress">
      {steps.map((s, i) => (
        <li key={s} className="flex flex-1 items-center gap-2" aria-current={i === current ? "step" : undefined}>
          <span className={cx("grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold", i < current ? "bg-veg text-white" : i === current ? "bg-primary text-white" : "bg-beige text-muted")}>{i < current ? "✓" : i + 1}</span>
          <span className={cx("hidden min-[380px]:inline", i === current ? "font-semibold text-ink" : "text-muted")}>{s}</span>
          {i < steps.length - 1 && <span aria-hidden className={cx("h-0.5 flex-1 rounded", i < current ? "bg-veg" : "bg-line-2")} />}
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
  const [moreOpen, setMoreOpen] = useState(false);
  const totals = useCartTotals({ cod, giftWrap: f.giftWrap });
  const began = useRef(false);
  const hasGift = cart.some((c) => getProduct(c.id)?.gift);

  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); if (s) setF((x) => ({ ...x, ...s, note: "", giftMessage: "", giftWrap: false })); } catch {} }, []);
  useEffect(() => { if (hydrated && cart.length && !began.current) { began.current = true; track("begin_checkout", { value: totals.total, coupon: coupon || undefined }); } }, [hydrated, cart.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = <K extends keyof Form>(k: K, v: Form[K]) => { setF((s) => ({ ...s, [k]: v })); setErrors((e) => ({ ...e, [k]: "" })); };

  async function lookupPin(pin: string) {
    if (!/^[1-9]\d{5}$/.test(pin)) return;
    const st = stateForPincode(pin), ct = cityForPincode(pin);
    setF((s) => ({ ...s, state: st || s.state, city: ct || s.city }));
    setErrors((e) => ({ ...e, city: "", state: "" }));
    const est = deliveryEstimate(pin);
    track("pincode_check", { pincode: pin, zone: est?.zone, location: "checkout" });
    setPinState(st ? "ok" : "loading");
    try {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 3500);
      const r = await fetch(`https://api.postalpincode.in/pincode/${pin}`, { signal: ctl.signal });
      clearTimeout(t);
      const j = await r.json();
      const po = j?.[0]?.PostOffice?.[0];
      if (po) { setF((s) => ({ ...s, city: ct || po.District || s.city, state: STATES.find((x) => x.toLowerCase() === String(po.State).toLowerCase()) || po.State })); setPinState("ok"); }
      else if (!st) setPinState("fail");
    } catch { if (!st) setPinState("fail"); }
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
    const trk = trackingIds();
    const value = totals.total;
    track("add_shipping_info", { value, coupon: coupon || undefined, zone: deliveryEstimate(f.pincode)?.zone });
    track("add_payment_info", { value, payment_type: cod ? "cod" : "online" });
    setBusy(true);
    try {
      if (cod) {
        const r = await fetch("/api/cod-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items, coupon, customer, track: trk }) });
        const j = await r.json(); if (!r.ok) throw new Error(j.error);
        return finish(j.summary);
      }
      const r = await fetch("/api/create-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items, coupon, customer, track: trk }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Could not start payment.");
      if (j.mode === "demo") return finish(j.summary);
      if (!window.Razorpay) throw new Error("Payment window didn't load. Check your connection and try again.");
      let reported = false;
      const unpaid = (status: "failed" | "cancelled", reason: string) => {
        if (reported) return; reported = true;
        track("payment_failed", { value, reason, order_id: j.ffId });
        fetch("/api/order-status", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderId: j.ffId, razorpayOrderId: j.razorpayOrderId, status }), keepalive: true }).catch(() => {});
      };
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
          else { track("payment_failed", { value, reason: "verify", order_id: j.ffId }); router.push(`/order-failed?reason=verify&id=${j.ffId}`); }
        },
        modal: { ondismiss: () => { setBusy(false); unpaid("cancelled", "cancelled"); router.push(`/order-failed?reason=cancelled`); } },
      });
      rz.on("payment.failed", () => { unpaid("failed", "failed"); router.push(`/order-failed?reason=failed&id=${j.ffId}`); });
      rz.open();
    } catch (e) {
      track("payment_failed", { value, reason: "start" });
      setErr(e instanceof Error ? e.message : "Something went wrong.");
      setBusy(false);
    }
  }

  if (!hydrated) return <div className="h-96 animate-pulse rounded-2xl bg-surface" />;
  if (!cart.length) return (
    <div className="rounded-2xl glass p-10 text-center">
      <p className="font-display text-2xl">Your cart is empty.</p>
      <Link href="/shop" className="btn btn-blue mt-5 inline-flex h-12 items-center rounded-full px-6 font-semibold">Continue shopping</Link>
    </div>
  );

  const eta = deliveryEstimate(f.pincode);
  const summary = (
    <div className="space-y-4">
      <ul className="divide-y divide-line">
        {cart.map((c) => { const p = getProduct(c.id)!; const line = totals.lines.find((l) => l.id === c.id && l.size === c.size && (l.picks || []).join() === (c.picks || []).join()); return (
          <li key={c.key} className="flex items-center gap-3 py-3">
            <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl"><MediaSlot id={productSlot(p.slug)} fill compact reveal={false} label={p.name} sizes="56px" /><span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-elev px-1 text-[0.65rem] font-semibold text-text">{c.qty}</span></span>
            <span className="min-w-0 flex-1 text-sm"><span className="block font-medium">{p.name}</span><span className="mono-label text-[10px] text-dim">{c.size}</span></span>
            <span className="price text-sm">{line ? formatINR(line.total) : "—"}</span>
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
        <div className="flex items-baseline justify-between border-t border-line pt-3"><dt className="mono-label text-dim">Total</dt><dd className="price text-2xl">{formatINR(totals.total)}</dd></div>
      </dl>
      <FreeDeliveryBar amount={totals.subtotal - totals.discount} />
      <p className="text-sm text-dim">{eta ? <>Estimated delivery: <b className="text-text">{eta.text}</b></> : "Enter your pincode to see the delivery date."}</p>
    </div>
  );

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <div className="mb-8"><Steps current={1} /></div>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          {/* Mobile collapsible summary */}
          <div className="card rounded-2xl lg:hidden">
            <button type="button" aria-expanded={summaryOpen} onClick={() => setSummaryOpen((o) => !o)} className="flex h-14 w-full items-center justify-between px-5 font-semibold">
              <span className="flex items-center gap-2">Order summary <ChevronDown size={18} className={cx("transition", summaryOpen && "rotate-180")} /></span><span>{formatINR(totals.total)}</span>
            </button>
            {summaryOpen && <div className="border-t border-line p-5">{summary}</div>}
          </div>

          <section className="card rounded-2xl p-5 sm:p-8" aria-labelledby="h-details">
            <h2 id="h-details" className="mb-1 mt-1 text-2xl text-text">Your details</h2>
            <p className="mb-6 text-sm text-muted">We&apos;ll send order updates on WhatsApp. Saved on this device for next time.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="phone" label="Mobile number (WhatsApp)" required error={errors.phone} labelLeft={72}><div className="flex"><span className="grid h-[58px] place-items-center rounded-l-2xl border border-r-0 border-line-2 bg-surface px-3.5 font-mono text-sm text-dim">+91</span><input id="phone" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={14} value={f.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} className={cx(inputCls(errors.phone), "rounded-l-none")} /></div></Field>
              <Field id="name" label="Full name" required error={errors.name}><input id="name" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} className={inputCls(errors.name)} /></Field>
              <Field id="pincode" label="Pincode" required error={errors.pincode} hint={pinState === "loading" ? "Looking up city…" : pinState === "ok" ? "City and state filled in — edit if needed." : pinState === "fail" ? "Couldn't auto-fill — please type city and state." : "We'll fill city and state for you."}>
                <input id="pincode" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={f.pincode} onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); set("pincode", v); if (v.length === 6) lookupPin(v); }} aria-invalid={!!errors.pincode} aria-describedby={errors.pincode ? "pincode-err" : "pincode-hint"} className={inputCls(errors.pincode)} />
              </Field>
              <Field id="house" label="House / Flat / Building" required error={errors.house}><input id="house" autoComplete="address-line1" value={f.house} onChange={(e) => set("house", e.target.value)} aria-invalid={!!errors.house} className={inputCls(errors.house)} /></Field>
              <div className="sm:col-span-2"><Field id="street" label="Street / Area" required error={errors.street}><input id="street" autoComplete="address-line2" value={f.street} onChange={(e) => set("street", e.target.value)} aria-invalid={!!errors.street} className={inputCls(errors.street)} /></Field></div>
              <Field id="city" label="City" required error={errors.city}><input id="city" autoComplete="address-level2" value={f.city} onChange={(e) => set("city", e.target.value)} aria-invalid={!!errors.city} className={inputCls(errors.city)} /></Field>
              <Field id="state" label="State" required error={errors.state}><select id="state" autoComplete="address-level1" value={f.state} onChange={(e) => set("state", e.target.value)} aria-invalid={!!errors.state} className={inputCls(errors.state)}><option value="">Choose…</option>{STATES.map((s) => <option key={s}>{s}</option>)}{f.state && !STATES.includes(f.state) && <option>{f.state}</option>}</select></Field>
            </div>

            <button type="button" aria-expanded={moreOpen || !!errors.email || !!errors.whatsapp} aria-controls="more-fields" onClick={() => setMoreOpen((o) => !o)} className="mt-5 flex min-h-11 items-center gap-2 text-sm font-semibold text-second-text underline-offset-4 hover:underline">
              <ChevronDown size={16} className={cx("transition", (moreOpen || errors.email || errors.whatsapp) && "rotate-180")} /> Add email, landmark, delivery note or gift wrap
            </button>
            {(moreOpen || !!errors.email || !!errors.whatsapp) && (
              <div id="more-fields" className="mt-3 grid gap-4 sm:grid-cols-2">
                <Field id="email" label="Email (for receipt)" error={errors.email}><input id="email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} className={inputCls(errors.email)} /></Field>
                <Field id="landmark" label="Landmark"><input id="landmark" value={f.landmark} onChange={(e) => set("landmark", e.target.value)} className={inputCls()} /></Field>
                <div className="sm:col-span-2"><Field id="note" label="Delivery note"><input id="note" value={f.note} onChange={(e) => set("note", e.target.value)} placeholder="e.g. Please deliver after 6 pm" className={inputCls()} /></Field></div>
                <label className="flex min-h-11 items-center gap-3 text-sm font-semibold sm:col-span-2"><input type="checkbox" checked={!f.sameWhatsapp} onChange={(e) => set("sameWhatsapp", !e.target.checked)} className="h-5 w-5 accent-[var(--blue)]" /> My WhatsApp number is different</label>
                {!f.sameWhatsapp && <Field id="whatsapp" label="WhatsApp number" error={errors.whatsapp}><input id="whatsapp" type="tel" value={f.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} aria-invalid={!!errors.whatsapp} className={inputCls(errors.whatsapp)} /></Field>}
                <div className="rounded-2xl border border-line bg-surface p-4 sm:col-span-2">
                  <label className="flex min-h-11 items-center gap-3 font-semibold"><input type="checkbox" checked={!!f.giftWrap} onChange={(e) => set("giftWrap", e.target.checked)} className="h-5 w-5 accent-[var(--red)]" /> 🎁 Gift wrap this order (+{formatINR(siteConfig.giftWrapFee)})</label>
                  {(f.giftWrap || hasGift) && <div className="mt-3"><Field id="giftMessage" label="Gift message (optional)"><textarea id="giftMessage" maxLength={200} rows={2} value={f.giftMessage} onChange={(e) => set("giftMessage", e.target.value)} className={cx(inputCls(), "ff-area")} placeholder="Happy Diwali! With love…" /></Field></div>}
                </div>
              </div>
            )}
          </section>

          <section className="card rounded-2xl p-5 sm:p-8" aria-labelledby="h-pay">
            <h2 id="h-pay" className="mb-5 mt-1 text-2xl text-text">Payment</h2>
            {siteConfig.codEnabled && (
              <div className="mb-4 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Payment method">
                {[false, true].map((c) => <button key={String(c)} type="button" role="radio" aria-checked={cod === c} onClick={() => setCod(c)} className={cx("min-h-14 rounded-2xl border px-4 text-left font-semibold", cod === c ? "border-blue-glow/70 bg-blue/15" : "border-line-2 bg-surface")}>{c ? `Cash on Delivery (+${formatINR(siteConfig.codFee)})` : "Pay online — UPI, cards, net banking"}</button>)}
              </div>
            )}
            <div className="mb-4 rounded-2xl bg-surface p-4 text-sm">
              <div className="flex justify-between"><span>{cart.reduce((n, c) => n + c.qty, 0)} items{totals.discount > 0 ? ` · ${totals.coupon?.code} applied` : ""}</span><span className="font-semibold">{formatINR(totals.total)}</span></div>
              <p className="mt-1 text-muted">{eta ? <>Arrives <b className="text-ink">{eta.text}</b> ({eta.zone})</> : "Enter your pincode to see the delivery date."}</p>
            </div>
            <button type="button" onClick={pay} disabled={busy} className="btn btn-red flex h-16 w-full items-center justify-center gap-2 rounded-full text-lg font-semibold disabled:opacity-60">
              {busy ? "Please wait…" : cod ? `Place COD order · ${formatINR(totals.total)}` : <><LockIcon size={20} /> Pay {formatINR(totals.total)} securely</>}
            </button>
            {err && <p role="alert" className="mt-3 text-center text-sm font-semibold text-red-glow">{err} <a href={waLink("Hi Famous Foods, I need help placing my order.")} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { location: "checkout_error" })} className="underline">Order on WhatsApp</a></p>}
            <p className="mono-label mt-4 text-center text-[10px] text-dim">UPI · GPay · PhonePe · Paytm · Cards · Net banking</p>
            <TrustBadges compact className="mt-3 justify-center" />
            <p className="mt-3 text-center text-xs text-dim">By placing this order you agree to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/refund-policy" className="underline">Refund Policy</Link>.</p>
          </section>
        </div>
        <aside className="hidden lg:block"><div className="card sticky top-28 rounded-2xl p-7"><h2 className="mb-5 mt-1 text-2xl text-text">Order summary</h2>{summary}</div></aside>
      </div>
    </>
  );
}
