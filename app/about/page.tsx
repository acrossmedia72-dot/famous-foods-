import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { fssaiNumber } from "@/lib/trust";
import { Container, SectionHeading } from "@/components/ui/brand";
import { Button } from "@/components/ui/motion";
import { MediaSlot } from "@/components/ui/MediaSlot";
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

const process = [
  { id: "STORY-01", title: "Garlic → paste", text: "Fresh ginger and garlic, peeled and ground the same morning. No powders, no shortcuts." },
  { id: "STORY-02", title: "Onion → golden birista", text: "Hand-sliced onions fried slowly until every ring turns deep gold and crisp." },
  { id: "STORY-03", title: "Whole spices → masala", text: "Whole spices roasted in small batches and ground into blends measured for one perfect pan." },
];
const section = "py-12 sm:py-20";

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line bg-beige py-10 sm:py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p lang="hi" className="font-deva text-lg text-second-text">हमारी कहानी</p>
            <h1 className="h-hero mt-2">A family recipe for trust, since {siteConfig.since}.</h1>
            <p className="mt-5 max-w-xl text-lg text-muted">We are a family spice shop from Mira Road. Restaurants trust us for consistency; families trust us for taste. Both get exactly the same batches.</p>
          </div>
          <div className="overflow-hidden rounded-[20px] border border-line">
            <MediaSlot id="ABOUT-SHOP" ratio="4:3" priority label="Shop counter" alt="The Famous Foods shop counter in Naya Nagar, Mira Road" sizes="(max-width:1024px) 100vw, 560px" />
          </div>
        </Container>
      </section>

      <section className={section} aria-labelledby="kitchen-h">
        <Container>
          <SectionHeading center hindi="रसोई से" title="From our kitchen to yours" sub="How every pack is made — in small batches, by hand, in Mira Road." />
          <div className="grid gap-5 md:grid-cols-3">
            {process.map((s, i) => (
              <figure key={s.id} className="card overflow-hidden rounded-2xl">
                <MediaSlot id={s.id} type="video" ratio="4:3" label={`${s.title} – process`} alt={s.title} sizes="(max-width:768px) 100vw, 380px" />
                <figcaption className="p-5"><p className="text-sm font-semibold text-second-text">Step {i + 1}</p><h3 className="mt-1 text-xl">{s.title}</h3><p className="mt-1.5 text-[15px] text-muted">{s.text}</p></figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className={`${section} bg-beige`}>
        <Container className="max-w-3xl">
          <SectionHeading center eyebrow="Our story" title="From one counter to kitchens across India" />
          <ol className="relative space-y-8 border-l-2 border-line-2 pl-8">
            {timeline.map((t, i) => (
              <li key={i} className="relative">
                <span aria-hidden className="absolute -left-[41px] top-1.5 h-4 w-4 rotate-45 border-2 border-white bg-primary" />
                <p className="font-display text-2xl text-primary">{t.year}</p>
                <h3 className="mt-1 font-sans text-lg font-semibold tracking-normal text-ink">{t.title}</h3>
                <p className="mt-1 text-muted">{t.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className={section}>
        <Container>
          <SectionHeading eyebrow="Meet the family" title="The people behind the swaad" />
          <div className="grid gap-5 md:grid-cols-2">
            {[{ id: "ABOUT-FOUNDER", name: "[Founder name]", role: "Founder", quote: "“If a chef can taste the difference, so can your family. That's why we never cut corners.” (Owner: replace with a real quote.)" },
              { id: "ABOUT-NEXTGEN", name: "[Son / daughter name]", role: "Next generation", quote: "“I grew up behind this counter. Now I want every home in India to taste what our restaurant clients taste.” (Owner: replace.)" }].map((m) => (
              <figure key={m.role} className="card grid overflow-hidden rounded-2xl sm:grid-cols-[200px_1fr]">
                <MediaSlot id={m.id} ratio="4:5" label={`${m.role} portrait`} alt={`${m.role} of Famous Foods`} sizes="200px" />
                <div className="flex flex-col justify-between p-6">
                  <blockquote className="font-display text-xl leading-snug text-ink">{m.quote}</blockquote>
                  <figcaption className="mt-4 text-sm"><b>{m.name}</b> · <span className="text-muted">{m.role}</span></figcaption>
                </div>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className={`${section} bg-beige`}>
        <Container>
          <SectionHeading center eyebrow="Our promise" title="Four things we never compromise on" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[[SparkIcon, "Freshness", "Made in small batches and dispatched within 24 hours."], [LeafIcon, "Purity", "Real ingredients, clearly listed on every pack."], [ShieldIcon, "Consistency", "The same taste batch after batch — chefs depend on it."], [BoxIcon, "Honest pricing", "Wholesale roots mean fair prices, not brand markups."]].map(([I, t, d]) => {
              const Icon = I as typeof SparkIcon;
              return <li key={t as string} className="card rounded-2xl p-6"><span className="grid h-11 w-11 place-items-center rounded-full bg-beige text-primary"><Icon size={21} /></span><h3 className="mt-4 text-xl">{t as string}</h3><p className="mt-1.5 text-[15px] text-muted">{d as string}</p></li>;
            })}
          </ul>
        </Container>
      </section>

      <section className={section}>
        <Container>
          <SectionHeading eyebrow="How we make it" title="Clean, careful, by hand" />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[["PROCESS-01", "Sourcing", "Whole spices from trusted mandis, checked by hand."], ["PROCESS-02", "Cleaning", "Garlic and ginger peeled and washed in a dedicated area."], ["PROCESS-03", "Grinding & frying", "Roasted, ground and fried in small batches."], ["PROCESS-04", "Packing", "Hygienically packed and sealed, with batch and date codes."]].map(([id, t, d]) => (
              <figure key={t}>
                <div className="overflow-hidden rounded-2xl border border-line"><MediaSlot id={id} ratio="1:1" label={`${t} photo`} alt={t} sizes="(max-width:1024px) 50vw, 280px" /></div>
                <figcaption className="mt-3"><b className="font-semibold">{t}</b><p className="text-sm text-muted">{d}</p></figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            {[...(fssaiNumber() ? [["FSSAI Licence", fssaiNumber()!]] : []), ["GSTIN", siteConfig.gstin]].map(([l, v]) => <div key={l} className="card rounded-2xl px-5 py-4"><p className="text-xs font-semibold text-muted">{l}</p><p className="mt-1 font-semibold">{v}</p></div>)}
          </div>
        </Container>
      </section>

      <section className="bg-primary py-10 text-white sm:py-12">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-[clamp(24px,3vw,34px)] text-white">Taste the difference yourself.</h2>
          <div className="flex flex-wrap gap-3"><Button href="/shop" variant="white" size="lg">Shop Now</Button><Button href="/wholesale" variant="outline-light" size="lg">Become a Wholesale Partner</Button></div>
        </Container>
      </section>
    </>
  );
}
