"use client";
import { useState } from "react";
import { cx } from "@/lib/format";
import { track } from "@/lib/analytics";
import { isEmail, isIndianMobile, sendForm } from "@/lib/forms";
import { DiamondTick } from "@/components/ui/brand";
import { Field, inputCls } from "./WholesaleForm";

const subjects = ["Order help", "Product question", "Wholesale", "Feedback"];

export function ContactForm() {
  const [v, setV] = useState({ name: "", phone: "", email: "", subject: subjects[0], message: "" });
  const [e, setE] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const set = (k: keyof typeof v, val: string) => { setV((s) => ({ ...s, [k]: val })); setE((x) => ({ ...x, [k]: "" })); };
  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const err: Record<string, string> = {};
    if (v.name.trim().length < 2) err.name = "Please enter your name.";
    if (!isIndianMobile(v.phone)) err.phone = "Enter a valid 10-digit mobile number.";
    if (v.email && !isEmail(v.email)) err.email = "That email doesn't look right.";
    if (v.message.trim().length < 5) err.message = "Please write a short message.";
    setE(err);
    if (Object.keys(err).length) return;
    setState("sending");
    const bot = (new FormData(ev.currentTarget).get("botcheck") as string) || "";
    const r = await sendForm(`Website contact – ${v.subject} – ${v.name}`, { Name: v.name, Phone: v.phone, Email: v.email, Subject: v.subject, Message: v.message }, { replyTo: v.email || undefined, fromName: v.name, botcheck: bot, lead: { type: "contact", name: v.name, phone: v.phone, email: v.email, data: { subject: v.subject, message: v.message } } });
    setState(r.ok ? "done" : "error");
    if (r.ok) track("generate_lead", { lead_type: "contact" });
  }
  if (state === "done") return <div role="status" className="rounded-2xl glass p-10 text-center"><DiamondTick /><h2 className="mt-6 text-2xl font-semibold text-text">Message sent!</h2><p className="mt-2 text-dim">We usually reply within a few hours.</p></div>;
  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-2xl glass p-5 sm:grid-cols-2 sm:p-8">
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <Field id="c-name" label="Name" required error={e.name}><input id="c-name" autoComplete="name" value={v.name} onChange={(x) => set("name", x.target.value)} aria-invalid={!!e.name} aria-describedby={e.name ? "c-name-err" : undefined} className={inputCls(e.name)} /></Field>
      <Field id="c-phone" label="Phone" required error={e.phone}><input id="c-phone" type="tel" autoComplete="tel" value={v.phone} onChange={(x) => set("phone", x.target.value)} aria-invalid={!!e.phone} aria-describedby={e.phone ? "c-phone-err" : undefined} className={inputCls(e.phone)} /></Field>
      <Field id="c-email" label="Email" error={e.email}><input id="c-email" type="email" autoComplete="email" value={v.email} onChange={(x) => set("email", x.target.value)} aria-invalid={!!e.email} aria-describedby={e.email ? "c-email-err" : undefined} className={inputCls(e.email)} /></Field>
      <Field id="c-sub" label="Subject"><select id="c-sub" value={v.subject} onChange={(x) => set("subject", x.target.value)} className={inputCls()}>{subjects.map((s) => <option key={s}>{s}</option>)}</select></Field>
      <div className="sm:col-span-2"><Field id="c-msg" label="Message" required error={e.message}><textarea id="c-msg" rows={5} value={v.message} onChange={(x) => set("message", x.target.value)} aria-invalid={!!e.message} aria-describedby={e.message ? "c-msg-err" : undefined} className={cx(inputCls(e.message), "ff-area")} /></Field></div>
      <div className="sm:col-span-2"><button disabled={state === "sending"} className="btn btn-blue h-14 w-full rounded-full text-lg font-semibold disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button>
        {state === "error" && <p role="alert" className="mt-2 text-center text-sm text-red-glow">Couldn&apos;t send. Please WhatsApp or call us.</p>}</div>
    </form>
  );
}
