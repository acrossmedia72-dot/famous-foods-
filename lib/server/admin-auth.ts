import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const ADMIN_COOKIE = "ff_admin";
const MAX_AGE = 7 * 24 * 3600; // 7 days

export const adminConfigured = () => !!process.env.ADMIN_PASSWORD && !!process.env.ADMIN_SECRET && process.env.ADMIN_SECRET.length >= 16;

const sign = (payload: string) => createHmac("sha256", process.env.ADMIN_SECRET!).update(payload).digest("base64url");
const safeEq = (a: string, b: string) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

export function makeSessionToken() {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const payload = `v1.${exp}`;
  return `${payload}.${sign(payload)}`;
}
export function verifySessionToken(token: string | undefined | null) {
  if (!token || !adminConfigured()) return false;
  const i = token.lastIndexOf(".");
  if (i < 0) return false;
  const payload = token.slice(0, i), sig = token.slice(i + 1);
  if (!safeEq(sig, sign(payload))) return false;
  const exp = Number(payload.split(".")[1]);
  return Number.isFinite(exp) && exp > Date.now() / 1000;
}
export function checkPassword(input: string) {
  const pw = process.env.ADMIN_PASSWORD || "";
  if (!pw) return false;
  // compare HMACs so length differences don't leak through timing
  return safeEq(sign("pw:" + input), sign("pw:" + pw));
}
export const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" as const, path: "/", maxAge: MAX_AGE };

/** For /admin pages: redirect to the login page unless signed in. */
export async function requireAdmin() {
  const c = await cookies();
  if (!verifySessionToken(c.get(ADMIN_COOKIE)?.value)) redirect("/admin/login");
}
/** For /api/admin/* route handlers. */
export async function isAdmin() {
  const c = await cookies();
  return verifySessionToken(c.get(ADMIN_COOKIE)?.value);
}
export const unauthorized = () => Response.json({ error: "Unauthorized" }, { status: 401 });
