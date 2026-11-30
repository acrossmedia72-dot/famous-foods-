"use client";
import { PrintIcon } from "@/components/ui/icons";
export function PrintButton() {
  return <button type="button" onClick={() => window.print()} className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 font-semibold"><PrintIcon size={20} /> Print</button>;
}
