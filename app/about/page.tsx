import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/site.config";
import { Container, SectionHeading } from "@/components/ui/brand";
import { Button, Reveal } from "@/components/ui/motion";
import { ShieldIcon, SparkIcon, LeafIcon, BoxIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "About Us — A Family Spice House in Mira Road",
  description: `Famous Foods is a family-run spice and ready-to-cook food shop in Naya Nagar, Mira Road, Mumbai, supplying restaurants and homes since ${siteConfig.since}.`,
  alternates: { canonical: "/about" },
};

const timeline = [
  { year: String(siteConfig.since), title: "The shop opens", text: "A small counter in Naya Nagar, Mira Road — fresh ginger garlic paste, birista and masalas, made the way the family always made them. (Owner: add the real story.)" },
  { year: "[YEAR]", title: "First restaurant clients", text: "Local biryani houses start buying birista by the kilo. Word spreads among chefs." },
  { year: "[YEAR]", title: "Wholesale grows", text: "Caterers, banquets and supermarkets join. Half the business is now wholesale." },
  { year: "Today", title: "The next generation brings Famous Foods online", text: "The same small batches, now delivered to home kitchens across India." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pb-16 pt-14 text-white sm:pb-24 sm:pt-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p lang="hi" className="font-deva text-2xl text-turmeric">हमारी कहानी</p>
            <h1 className="mt-2 text-[2.5rem] font-extrabold leading-[1.05] sm:text-[3.5rem]">A family recipe for trust, since {siteConfig.since}.</h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">We are a family spice shop from Mira Road. Restaurants trust us for consistency; families trust us for taste. Both get exactly the same batches.</p>
          </div>
          <div className="relative grid grid-cols-5 gap-3">
            <div className="relative col-span-3 aspect-[4/5] overflow-hidden rounded-[16px]"><Image src="/images/about/shop-counter.svg" alt="The Famous Foods shop counter with bowls of masalas and birista" fill priority sizes="(max-width:1024px) 60vw, 30vw" className="object-cover" /></div>
            <div className="relative col-span-2 mt-16 aspect-[4/5] overflow-hidden rounded-[16px]"><Image src="/images/about/founder.svg" alt="Founder of Famous Foods (photo placeholder)" fill sizes="(max-width:1024px) 40vw, 20vw" className="object-cover" /></div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading center eyebrow="Our story" title="From one counter to kitchens across India." />
          <ol className="relative mx-auto max-w-3xl">
            <span aria-hidden className="absolute bottom-0 left-[19px] top-0 w-0.5 bg-gradient-to-b from-blue via-blue to-red sm:left-1/2" />
            {timeline.map((t, i) => (
              <Reveal key={i} delay={0.05}>
                <li className={`relative mb-10 pl-14 sm:w-1/2 sm:pl-0 ${i % 2 ? "sm:ml-auto sm:pl-12" : "sm:pr-12 sm:text-right"}`}>
                  <span aria-hidden className={`absolute left-2.5 top-1 h-5 w-5 rotate-45 rounded-[4px] border-4 border-ivory ${i === timeline.length - 1 ? "bg-red" : "bg-blue"} sm:left-auto ${i % 2 ? "sm:-left-2.5" : "sm:-right-2.5"}`} />
                  <p className="font-serif text-3xl font-extrabold text-red">{t.year}</p>
                  <h3 className="mt-1 text-xl font-bold text-blue-deep">{t.title}</h3>
                  <p className="mt-2 text-ink-soft">{t.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-sand/60 py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Meet the family" title="The people behind the swaad." />
          <div className="grid gap-6 md:grid-cols-2">
            {[{ img: "/images/about/founder.svg", name: "[Founder name]", role: "Founder", quote: "“If a chef can taste the difference, so can your family. That's why we never cut corners.” (Owner: replace with a real quote.)" },
              { img: "/images/about/next-gen.svg", name: "[Son / daughter name]", role: "Next generation", quote: "“I grew up behind this counter. Now I want every home in India to taste what our restaurant clients taste.” (Owner: replace.)" }].map((m) => (
              <figure key={m.role} className="grid overflow-hidden rounded-[16px] bg-white shadow-soft sm:grid-cols-[200px_1fr]">
                <div className="relative aspect-square sm:aspect-auto"><Image src={m.img} alt={`${m.role} portrait (placeholder)`} fill sizes="200px" className="object-cover" /></div>
                <div className="p-6"><blockquote className="font-serif text-xl leading-snug">{m.quote}</blockquote><figcaption className="mt-4 text-sm"><b>{m.name}</b> · {m.role}</figcaption></div>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading center eyebrow="Our promise" title="Four things we never compromise on." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[[SparkIcon, "Freshness", "Made in small batches and dispatched within 24 hours."], [LeafIcon, "Purity", "Real ingredients. Owner to confirm preservative claims per product."], [ShieldIcon, "Consistency", "The same taste batch after batch — chefs depend on it."], [BoxIcon, "Honest Pricing", "Wholesale roots mean fair prices, not brand markups."]].map(([I, t, d]) => {
              const Icon = I as typeof SparkIcon;
              return <div key={t as string} className="rounded-[12px] bg-white p-6 text-center shadow-soft"><span className="mx-auto grid h-14 w-14 rotate-45 place-items-center rounded-[12px] bg-blue"><Icon size={24} className="-rotate-45 text-white" /></span><h3 className="mt-6 text-xl font-bold text-blue-deep">{t as string}</h3><p className="mt-2 text-ink-soft">{d as string}</p></div>;
            })}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-16 text-white sm:py-24">
        <Container>
          <SectionHeading light eyebrow="How we make it" title="Clean, careful, by hand." />
          <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0">
            {[["/images/about/sourcing.svg", "Sourcing", "Whole spices from trusted mandis, checked by hand."], ["/images/about/cleaning.svg", "Cleaning", "Garlic and ginger peeled and washed in a dedicated area."], ["/images/about/grinding.svg", "Grinding & frying", "Roasted, ground and fried in small batches — never stored for months."], ["/images/about/packing.svg", "Packing", "Hygienically packed and sealed, with batch and date codes."]].map(([src, t, d]) => (
              <figure key={t} className="w-[70vw] shrink-0 snap-start sm:w-auto">
                <div className="relative aspect-square overflow-hidden rounded-[12px]"><Image src={src} alt={t} fill sizes="(max-width:640px) 70vw, 25vw" className="object-cover" /></div>
                <figcaption className="mt-3"><b className="font-serif text-lg">{t}</b><p className="text-sm text-white/75">{d}</p></figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Certifications" title="Licensed, registered, accountable." />
          <div className="flex flex-wrap gap-3">
            {[["FSSAI Licence", siteConfig.fssai], ["GSTIN", siteConfig.gstin], ["Lab tests / awards", "[Owner to add]"]].map(([l, v]) => <div key={l} className="rounded-[12px] border-2 border-dashed border-blue/30 bg-white px-6 py-4"><p className="text-xs font-bold uppercase tracking-[0.15em] text-ink-soft">{l}</p><p className="mt-1 font-mono font-bold">{v}</p></div>)}
          </div>
        </Container>
      </section>

      <section className="bg-blue-deep py-14 text-white">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-[1.75rem] font-bold sm:text-[2.25rem]">Taste the difference yourself.</h2>
          <div className="flex flex-wrap gap-3"><Button href="/shop" variant="white" size="lg">Shop Now</Button><Button href="/wholesale" variant="outline-light" size="lg">Become a Wholesale Partner</Button></div>
        </Container>
      </section>
    </>
  );
}
