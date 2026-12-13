import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminConfigured, checkPassword, cookieOptions, makeSessionToken } from "@/lib/server/admin-auth";
import { rateLimit, clientIp } from "@/lib/server/ratelimit";

export async function POST(req: Request) {
  const back = (err: string) => NextResponse.redirect(new URL(`/admin/login?error=${err}`, req.url), 303);
  if (!adminConfigured()) return back("setup");
  // 5 attempts per 15 minutes per IP
  if (!rateLimit("admin-login:" + clientIp(req.headers), 5, 15 * 60_000)) return back("locked");
  const form = await req.formData();
  const pw = String(form.get("password") || "").slice(0, 200);
  if (!checkPassword(pw)) { await new Promise((r) => setTimeout(r, 600)); return back("wrong"); }
  const res = NextResponse.redirect(new URL("/admin", req.url), 303);
  res.cookies.set(ADMIN_COOKIE, makeSessionToken(), cookieOptions);
  return res;
}
