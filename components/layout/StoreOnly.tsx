"use client";
import { usePathname } from "next/navigation";

/** Renders store chrome (header, footer, floating buttons, tracking) everywhere except /admin. */
export function StoreOnly({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return path.startsWith("/admin") ? null : <>{children}</>;
}
