"use client";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";
export function TrackForm() {
  const [id, setId] = useState("");
  useEffect(() => { try { const o = JSON.parse(localStorage.getItem("ff-last-order") || "null"); if (o?.orderId) setId(o.orderId); } catch {} }, []);
  return (
    <form className="mx-auto max-w-lg rounded-[16px] bg-white p-6 shadow-soft sm:p-8" onSubmit={(e) => { e.preventDefault(); window.open(waLink(`Hi Famous Foods, please share the tracking status for my order ${id.trim().toUpperCase()}.`), "_blank"); }}>
      <label htmlFor="oid" className="mb-1.5 block text-sm font-bold">Order ID</label>
      <input id="oid" value={id} onChange={(e) => setId(e.target.value)} placeholder="FF-20261130-AB12" className="h-12 w-full rounded-[10px] border border-ink/15 px-4 font-mono uppercase" required pattern="[Ff][Ff]-\d{8}-[A-Za-z0-9]{4}" title="Format: FF-YYYYMMDD-XXXX" />
      <button className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1f8f4e] font-bold text-white"><WhatsAppIcon /> Message us on WhatsApp</button>
      <p className="mt-3 text-center text-sm text-ink-soft">Want the same box again? Ask for a reorder in the same chat.</p>
    </form>
  );
}
