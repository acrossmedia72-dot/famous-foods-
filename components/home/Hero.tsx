import { siteConfig } from "@/site.config";
import { storeRating } from "@/lib/trust";
import { Button } from "@/components/ui/motion";
import { Container } from "@/components/ui/brand";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { ShieldIcon, TruckIcon } from "@/components/ui/icons";

/** Split hero on cream: headline + one line + two buttons + trust row; one large product photo. */
export function Hero() {
  const fest = siteConfig.festiveMode;
  return (
    <section className="py-10 sm:py-16 lg:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="order-2 lg:order-1">
          <p lang="hi" className="font-deva text-xl text-second-text">स्वाद</p>
          <h1 className="h-hero mt-2 max-w-xl">{fest ? siteConfig.festive.headline : "Making life easier in your kitchen"}</h1>
          <p className="mt-5 max-w-lg text-lg text-muted">
            {fest ? siteConfig.festive.sub : "Fresh, small-batch masalas, ginger garlic paste, birista and desi ghee — made in Mira Road, Mumbai and delivered across India."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={fest ? "/combos" : "/#bestsellers"} size="lg">{fest ? "Shop festive hampers" : "Shop Bestsellers"}</Button>
            <Button href="/wholesale" size="lg" variant="outline">Wholesale Enquiry</Button>
          </div>
          <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted" aria-label="Why customers trust us">
            {storeRating() && <li className="inline-flex items-center gap-1.5"><span className="text-primary">★</span><b className="font-semibold text-ink">{storeRating()!.value}</b> rating</li>}
            <li className="inline-flex items-center gap-1.5"><ShieldIcon size={17} className="text-second-text" />FSSAI certified</li>
            <li className="inline-flex items-center gap-1.5"><TruckIcon size={17} className="text-second-text" />Pan-India delivery</li>
          </ul>
        </div>
        <div className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-[24px] border border-line bg-beige">
            <MediaSlot id="HERO-IMAGE" ratio="4:3" priority label="Hero image – bestsellers together" alt="Famous Foods bestsellers: desi cow ghee, ginger garlic paste and masala packs on a beige surface" sizes="(max-width:1024px) 100vw, 560px" />
          </div>
        </div>
      </Container>
    </section>
  );
}
