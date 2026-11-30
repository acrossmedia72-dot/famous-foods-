import Link from "next/link";
import { Container } from "@/components/ui/brand";

export default function NotFound() {
  return (
    <Container className="flex min-h-[90vh] flex-col items-center justify-center pb-20 pt-36 text-center">
      <p className="mono-label text-red-glow">[ Error · Page not found ]</p>
      <p className="glitch relative mt-4 select-none font-display text-[clamp(120px,30vw,340px)] font-bold leading-[0.85] tracking-[-0.06em] text-text" data-text="404" aria-hidden>404</p>
      <h1 className="mt-6 text-[clamp(26px,4vw,48px)] uppercase leading-tight">This page got lost in the masala.</h1>
      <p className="mt-4 max-w-md text-dim">The link may be old or mistyped. Let&apos;s get you back to the good stuff.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="btn btn-blue inline-flex h-12 items-center rounded-full px-6 font-semibold">Go to Shop</Link>
        <Link href="/" className="btn btn-ghost inline-flex h-12 items-center rounded-full px-6 font-semibold"><span className="btn-txt">Home</span></Link>
      </div>
    </Container>
  );
}
