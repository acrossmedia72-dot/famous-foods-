import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { adminConfigured, isAdmin } from "@/lib/server/admin-auth";

export const metadata: Metadata = { title: "Sign in" };
const MSG: Record<string, string> = {
  wrong: "That password isn't right.",
  locked: "Too many attempts. Please wait 15 minutes and try again.",
  setup: "The dashboard isn't set up yet: add ADMIN_PASSWORD and ADMIN_SECRET (16+ characters) to the environment variables, then redeploy.",
};

export default async function Login(props: PageProps<"/admin/login">) {
  if (await isAdmin()) redirect("/admin");
  const sp = await props.searchParams;
  const error = typeof sp.error === "string" ? sp.error : adminConfigured() ? "" : "setup";
  return (
    <div className="grid min-h-dvh place-items-center px-4">
      <form action="/api/admin/login" method="post" className="w-full max-w-sm rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
        <p className="font-display text-2xl text-primary">Famous Foods</p>
        <h1 className="mt-1 text-xl">Owner dashboard</h1>
        <label htmlFor="password" className="mt-6 block text-sm font-semibold">Password</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" autoFocus aria-invalid={!!error} aria-describedby={error ? "login-err" : undefined} className="mt-1.5 h-12 w-full rounded-xl border border-line-2 px-3 focus:border-second focus:outline-none" />
        {error && <p id="login-err" role="alert" className="mt-2 text-sm text-primary">{MSG[error] || "Couldn't sign in."}</p>}
        <button className="btn btn-primary mt-5 h-12 w-full">Sign in</button>
      </form>
    </div>
  );
}
