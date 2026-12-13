"use client";
import { useEffect } from "react";
import { listPlaceholders } from "@/lib/trust";

/** Development only: lists every placeholder still in site.config.ts / data in the browser console. */
export function DevPlaceholderWarning() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    const list = listPlaceholders();
    if (list.length) console.warn(`[Famous Foods] ${list.length} placeholder(s) to replace before launch:\n- ` + list.join("\n- "));
  }, []);
  return null;
}
