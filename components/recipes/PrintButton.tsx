"use client";
import { PrintIcon } from "@/components/ui/icons";
export function PrintButton() {
  return <button type="button" onClick={() => window.print()} className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-ink/15 px-5 font-bold"><PrintIcon size={20} /> Print</button>;
}
