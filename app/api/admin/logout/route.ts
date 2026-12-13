import { NextResponse } from "next/server";
import { ADMIN_COOKIE, cookieOptions } from "@/lib/server/admin-auth";
export async function POST(req: Request) {
  const res = NextResponse.redirect(new URL("/admin/login", req.url), 303);
  res.cookies.set(ADMIN_COOKIE, "", { ...cookieOptions, maxAge: 0 });
  return res;
}
