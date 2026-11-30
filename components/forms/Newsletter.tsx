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
  if (state === "done") return <p role="status" className={cx("font-semibold", dark ? "text-saffron" : "text-veg")}>Welcome to the family! Use code <b>WELCOME10</b> on your first order.</p>;
  return (
    <form onSubmit={submit} noValidate className="w-full">
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label htmlFor={id} className="sr-only">Email or WhatsApp number</label>
      {compact ? (
        <div className="flex flex-col gap-2">
          <input id={id} value={v} onChange={(e) => setV(e.target.value)} aria-invalid={!!err} aria-describedby={err ? `${id}-err` : undefined} placeholder="Email or WhatsApp number" className="h-12 min-w-0 rounded-full border border-line-2 bg-surface px-5 focus:border-blue focus:shadow-[0_0_0_3px_rgba(4,142,207,.25)] focus:outline-none" />
          <button disabled={state === "sending"} className="btn btn-blue h-12 rounded-full px-6 font-semibold">{state === "sending" ? "Joining…" : "Get 10% off"}</button>
        </div>
      ) : (
        <div className="glass-strong flex items-center gap-2 rounded-full p-1.5 pl-6 transition-shadow focus-within:shadow-[0_0_0_3px_rgba(4,142,207,.3),0_0_40px_-10px_rgba(39,180,255,.6)]">
          <input id={id} value={v} onChange={(e) => setV(e.target.value)} aria-invalid={!!err} aria-describedby={err ? `${id}-err` : undefined} placeholder="Email or WhatsApp number" className="h-12 min-w-0 flex-1 bg-transparent text-base focus:outline-none" />
          <button disabled={state === "sending"} data-magnetic aria-label="Get 10% off" className="btn btn-blue inline-flex h-12 shrink-0 items-center gap-2 rounded-full px-5 font-mono text-[11px] uppercase tracking-[0.12em] shadow-[0_0_30px_-6px_rgba(39,180,255,.8)]">
            {state === "sending" ? "Joining…" : <><span className="hidden sm:inline">Get 10% off</span><span aria-hidden className="text-lg">→</span></>}
          </button>
        </div>
      )}
      {err && <p id={`${id}-err`} role="alert" className={cx("mt-2 text-sm", "text-red-glow")}>{err}</p>}
      {state === "error" && <p role="alert" className="mt-2 text-sm text-red-glow">Something went wrong. Please try again or WhatsApp us.</p>}
    </form>
  );
}
