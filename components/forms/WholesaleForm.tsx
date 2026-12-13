"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { categories } from "@/lib/catalog";
import { cx } from "@/lib/format";
import { isEmail, isIndianMobile, sendForm } from "@/lib/forms";
import { track } from "@/lib/analytics";
import { waLink } from "@/lib/whatsapp";
import { siteConfig } from "@/site.config";
import { DiamondTick } from "@/components/ui/brand";
import { WhatsAppIcon } from "@/components/ui/icons";

const types = ["Restaurant", "Hotel / Banquet", "Caterer / Event kitchen", "Cloud kitchen", "Retailer / Supermarket", "Other"];
const qty = ["<25kg", "25–100kg", "100–500kg", "500kg+"];

declare global { interface Window { grecaptcha?: { ready: (cb: () => void) => void; execute: (k: string, o: { action: string }) => Promise<string> } } }

export function Field({ id, label, required, error, children, hint, labelLeft }: { id: string; label: string; required?: boolean; error?: string; children: React.ReactNode; hint?: string; labelLeft?: number }) {
  return (
    <div>
      <div className="ff-field">
        {children}
        <label htmlFor={id} className="ff-label" style={labelLeft ? { left: labelLeft } : undefined}>{label}{required && <span className="text-red-glow" aria-hidden> *</span>}</label>
      </div>
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 pl-1 text-xs text-dim">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="ff-error mt-1.5 pl-1 text-sm text-red-glow">◆ {error}</p>}
    </div>
  );
}
export const inputCls = (err?: string) => cx("ff-input w-full rounded-2xl border bg-surface px-4 text-text transition duration-300", err ? "border-red-glow/70" : "border-line-2");

export function WholesaleForm() {
  const sp = useSearchParams();
  const [v, setV] = useState({ name: "", business: "", type: "", city: "", phone: "", email: "", products: [] as string[], quantity: "", message: "", sample: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  useEffect(() => { const p = sp.get("product"); const c = categories.find((x) => x.id === p); if (c) setV((s) => ({ ...s, products: [c.short] })); }, [sp]);
  useEffect(() => {
    if (!siteConfig.recaptchaSiteKey) return;
    const s = document.createElement("script"); s.src = `https://www.google.com/recaptcha/api.js?render=${siteConfig.recaptchaSiteKey}`; s.async = true; document.head.appendChild(s);
  }, []);
  const set = (k: keyof typeof v, val: unknown) => { setV((s) => ({ ...s, [k]: val })); setErrors((e) => ({ ...e, [k]: "" })); };

  function validate() {
    const e: Record<string, string> = {};
    if (v.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!v.business.trim()) e.business = "Please enter your business name.";
    if (!v.type) e.type = "Please choose a business type.";
    if (!v.city.trim()) e.city = "Please enter your city.";
    if (!isIndianMobile(v.phone)) e.phone = "Enter a valid 10-digit Indian mobile number.";
    if (v.email && !isEmail(v.email)) e.email = "That email doesn't look right.";
    if (!v.products.length) e.products = "Pick at least one product.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) { document.querySelector<HTMLElement>("[aria-invalid=true]")?.focus(); return; }
    setState("sending");
    let token: string | undefined;
    if (siteConfig.recaptchaSiteKey && window.grecaptcha) token = await new Promise((res) => window.grecaptcha!.ready(() => window.grecaptcha!.execute(siteConfig.recaptchaSiteKey, { action: "wholesale" }).then(res)));
    const bot = (new FormData(e.currentTarget).get("botcheck") as string) || "";
    const r = await sendForm(`New Wholesale Enquiry – ${v.business}, ${v.city}`, {
      "Full name": v.name, "Business name": v.business, "Business type": v.type, City: v.city, "Phone / WhatsApp": v.phone, Email: v.email,
      "Products interested in": v.products, "Estimated monthly quantity": v.quantity, Message: v.message, "Free sample requested": v.sample ? "Yes" : "No",
      ...(token ? { "g-recaptcha-response": token } : {}),
    }, { replyTo: v.email || undefined, fromName: `${v.name} (${v.business})`, botcheck: bot, lead: { type: "wholesale", name: v.name, phone: v.phone, email: v.email, business: v.business, city: v.city, data: { business_type: v.type, products: v.products, quantity: v.quantity, message: v.message, sample: v.sample } } });
    setState(r.ok ? "done" : "error");
    if (r.ok) track("generate_lead", { lead_type: "wholesale", business_type: v.type });
  }

  const waText = `Hi Famous Foods, I just sent a wholesale enquiry.\nName: ${v.name}\nBusiness: ${v.business} (${v.type})\nCity: ${v.city}\nProducts: ${v.products.join(", ")}\nMonthly qty: ${v.quantity || "—"}${v.sample ? "\nI'd like a free sample." : ""}`;

  if (state === "done") return (
    <div className="rounded-2xl glass p-8 text-center sm:p-12" role="status">
      <DiamondTick />
      <h3 className="mt-6 text-3xl font-semibold text-text">Thank you!</h3>
      <p className="mt-2 text-lg text-dim">Our team will call you within 24 hours.</p>
      <a href={waLink(waText)} target="_blank" rel="noopener noreferrer" className="btn mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-wa px-6 font-semibold text-text"><WhatsAppIcon /> Chat now on WhatsApp</a>
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-2xl glass p-5 sm:grid-cols-2 sm:p-8">
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <Field id="w-name" label="Full name" required error={errors.name}><input id="w-name" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "w-name-err" : undefined} className={inputCls(errors.name)} /></Field>
      <Field id="w-biz" label="Business name" required error={errors.business}><input id="w-biz" autoComplete="organization" value={v.business} onChange={(e) => set("business", e.target.value)} aria-invalid={!!errors.business} aria-describedby={errors.business ? "w-biz-err" : undefined} className={inputCls(errors.business)} /></Field>
      <Field id="w-type" label="Business type" required error={errors.type}>
        <select id="w-type" value={v.type} onChange={(e) => set("type", e.target.value)} aria-invalid={!!errors.type} aria-describedby={errors.type ? "w-type-err" : undefined} className={inputCls(errors.type)}><option value="">Choose…</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
      </Field>
      <Field id="w-city" label="City" required error={errors.city}><input id="w-city" autoComplete="address-level2" value={v.city} onChange={(e) => set("city", e.target.value)} aria-invalid={!!errors.city} aria-describedby={errors.city ? "w-city-err" : undefined} className={inputCls(errors.city)} /></Field>
      <Field id="w-phone" label="Phone / WhatsApp" required error={errors.phone} hint="10-digit mobile, e.g. 98XXXXXXXX"><input id="w-phone" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "w-phone-err" : "w-phone-hint"} className={inputCls(errors.phone)} /></Field>
      <Field id="w-email" label="Email" error={errors.email}><input id="w-email" type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "w-email-err" : undefined} className={inputCls(errors.email)} /></Field>
      <fieldset className="sm:col-span-2" aria-describedby={errors.products ? "w-prod-err" : undefined}>
        <legend className="mb-2 text-sm font-semibold">Products interested in<span className="text-red-glow" aria-hidden> *</span></legend>
        <div className="flex flex-wrap gap-2">
          {categories.filter((c) => c.id !== "combos").map((c) => { const on = v.products.includes(c.short); return (
            <button type="button" key={c.id} aria-pressed={on} onClick={() => set("products", on ? v.products.filter((x) => x !== c.short) : [...v.products, c.short])} className={cx("h-11 rounded-full border px-4 text-sm font-semibold transition", on ? "border-primary bg-primary text-white" : "border-line glass hover:border-blue")}>{c.short}</button>
          ); })}
        </div>
        {errors.products && <p id="w-prod-err" role="alert" className="mt-1 text-sm font-semibold text-red-glow">{errors.products}</p>}
      </fieldset>
      <Field id="w-qty" label="Estimated monthly quantity"><select id="w-qty" value={v.quantity} onChange={(e) => set("quantity", e.target.value)} className={inputCls()}><option value="">Choose…</option>{qty.map((q) => <option key={q}>{q}</option>)}</select></Field>
      <div className="flex items-end"><label className="flex min-h-12 cursor-pointer items-center gap-3 font-semibold"><input type="checkbox" checked={v.sample} onChange={(e) => set("sample", e.target.checked)} className="h-5 w-5 accent-[var(--red)]" /> Request a free sample</label></div>
      <div className="sm:col-span-2"><Field id="w-msg" label="Message"><textarea id="w-msg" rows={4} value={v.message} onChange={(e) => set("message", e.target.value)} className={cx(inputCls(), "ff-area")} placeholder="Tell us what you cook, current supplier issues, delivery schedule…" /></Field></div>
      <div className="sm:col-span-2">
        <button disabled={state === "sending"} className="btn btn-red h-14 w-full rounded-full text-lg font-semibold hover:bg-red disabled:opacity-60">{state === "sending" ? "Sending…" : "Get my wholesale quote"}</button>
        {state === "error" && <p role="alert" className="mt-2 text-center text-sm text-red-glow">Couldn&apos;t send right now. Please <a className="underline" href={waLink(waText)}>WhatsApp us</a> instead.</p>}
        <p className="mt-3 text-center text-xs text-dim">We reply within 24 hours. Your details are only used to contact you about this enquiry.</p>
      </div>
    </form>
  );
}
