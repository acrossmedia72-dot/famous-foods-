"use client";
import { useState } from "react";
import { cx } from "@/lib/format";
import { isEmail, isIndianMobile, sendForm } from "@/lib/forms";
import { track } from "@/lib/analytics";

export function NewsletterForm({ dark, compact }: { dark?: boolean; compact?: boolean }) {
  const [v, setV] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const id = compact ? "nl-footer" : "nl-main";
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const bot = (new FormData(e.currentTarget).get("botcheck") as string) || "";
    if (!isEmail(v) && !isIndianMobile(v)) { setErr("Enter a valid email or 10-digit mobile number."); return; }
    setErr(""); setState("sending");
    const r = await sendForm("Newsletter signup — Famous Foods", { contact: v, source: compact ? "footer" : "home" }, { botcheck: bot });
    setState(r.ok ? "done" : "error");
    if (r.ok) track("generate_lead", { lead_type: "newsletter" });
  }
  if (state === "done") return <p role="status" className={cx("font-semibold", dark ? "text-turmeric" : "text-veg")}>Welcome to the family! Use code <b>WELCOME10</b> on your first order.</p>;
  return (
    <form onSubmit={submit} noValidate className="w-full">
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label htmlFor={id} className="sr-only">Email or WhatsApp number</label>
      <div className={cx("flex gap-2", compact ? "flex-col" : "flex-col sm:flex-row")}>
        <input id={id} value={v} onChange={(e) => setV(e.target.value)} aria-invalid={!!err} aria-describedby={err ? `${id}-err` : undefined} placeholder="Email or WhatsApp number" className={cx("h-12 min-w-0 flex-1 rounded-full px-5", dark ? "border border-white/20 bg-white/10 text-white placeholder:text-white/60" : "border border-ink/15 bg-white")} />
        <button disabled={state === "sending"} className={cx("h-12 shrink-0 rounded-full px-6 font-bold", dark ? "bg-blue text-white hover:bg-white hover:text-blue-deep" : "bg-red text-white hover:bg-red-deep")}>{state === "sending" ? "Joining…" : "Get 10% off"}</button>
      </div>
      {err && <p id={`${id}-err`} role="alert" className={cx("mt-2 text-sm", dark ? "text-turmeric" : "text-red")}>{err}</p>}
      {state === "error" && <p role="alert" className="mt-2 text-sm text-red">Something went wrong. Please try again or WhatsApp us.</p>}
    </form>
  );
}
