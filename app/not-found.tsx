import Link from "next/link";
import { Container, DiamondMark } from "@/components/ui/brand";
export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <DiamondMark size={96} />
      <p className="mt-6 font-serif text-7xl font-extrabold text-blue-deep">404</p>
      <h1 className="mt-2 text-3xl font-bold">This page got lost in the masala.</h1>
      <p className="mt-3 max-w-md text-ink-soft">The link may be old or mistyped. Let&apos;s get you back to the good stuff.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="inline-flex h-12 items-center rounded-full bg-blue px-6 font-bold text-white hover:bg-blue-deep">Go to Shop</Link>
        <Link href="/" className="inline-flex h-12 items-center rounded-full border-2 border-blue-deep px-6 font-bold text-blue-deep">Home</Link>
      </div>
    </Container>
  );
}
