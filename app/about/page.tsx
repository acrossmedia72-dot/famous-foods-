import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { Container, SectionHeading } from "@/components/ui/brand";
import { Button, Reveal } from "@/components/ui/motion";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { SplitReveal, Scramble } from "@/components/fx/Text";
import { Timeline } from "@/components/about/Timeline";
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
      <section className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
        <p aria-hidden data-parallax="0.12" data-parallax-x className="outline-text pointer-events-none absolute -bottom-[0.2em] left-0 select-none whitespace-nowrap font-display text-[24vw] font-bold leading-none tracking-[-0.05em]">SINCE {siteConfig.since}</p>
        <Container>
          <div className="flex flex-wrap items-center gap-3"><Scramble className="mono-label text-blue-glow" text="[ OUR STORY ]" /><span lang="hi" className="font-deva text-xl text-saffron/90">हमारी कहानी</span></div>
          <SplitReveal as="h1" className="mt-5 max-w-5xl text-[clamp(44px,7.5vw,116px)] uppercase leading-[0.92] text-text">{"A family recipe for "}<em className="font-accent text-grad pr-[0.05em] normal-case italic">trust,</em>{` since ${siteConfig.since}.`}</SplitReveal>
          <p className="mt-6 max-w-xl text-lg text-dim">We are a family spice shop from Mira Road. Restaurants trust us for consistency; families trust us for taste. Both get exactly the same batches.</p>
          <Reveal className="mt-12 overflow-hidden rounded-[28px] border border-line shadow-[0_0_80px_-30px_rgba(39,180,255,.6)]">
            <MediaSlot id="ABOUT-SHOP" ratio="16:9" priority label="The shop counter, Naya Nagar" alt="The Famous Foods shop counter" sizes="100vw" />
          </Reveal>
        </Container>
      </section>

      <section className="relative py-16 sm:py-24">
        <Container>
          <SectionHeading n={1} center eyebrow="Our story" title="From one counter to kitchens across India." />
          <Timeline items={timeline} />
        </Container>
      </section>

      <section className="relative py-16 sm:py-24">
        <Container>
          <SectionHeading n={2} eyebrow="Meet the family" title="The people behind the swaad." />
          <div className="grid gap-5 md:grid-cols-2">
            {[{ id: "ABOUT-FOUNDER", name: "[Founder name]", role: "Founder", quote: "“If a chef can taste the difference, so can your family. That's why we never cut corners.” (Owner: replace with a real quote.)" },
              { id: "ABOUT-NEXTGEN", name: "[Son / daughter name]", role: "Next generation", quote: "“I grew up behind this counter. Now I want every home in India to taste what our restaurant clients taste.” (Owner: replace.)" }].map((m, i) => (
              <Reveal key={m.role} delay={i * 0.1}>
                <figure className="spotlight glass grid h-full overflow-hidden rounded-[28px] p-2.5 sm:grid-cols-[minmax(0,240px)_1fr]">
                  <div className="overflow-hidden rounded-[22px]"><MediaSlot id={m.id} ratio="4:5" label={`${m.role} portrait`} sizes="240px" /></div>
                  <div className="flex flex-col justify-between p-5 sm:p-6">
                    <blockquote className="font-accent text-[1.6rem] italic leading-[1.2]">{m.quote}</blockquote>
                    <figcaption className="mono-label mt-6 text-dim"><span className="text-text">{m.name}</span> · {m.role}</figcaption>
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative py-16 sm:py-24">
        <Container>
          <SectionHeading n={3} center eyebrow="Our promise" title="Four things we never compromise on." />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[[SparkIcon, "Freshness", "Made in small batches and dispatched within 24 hours."], [LeafIcon, "Purity", "Real ingredients. Owner to confirm preservative claims per product."], [ShieldIcon, "Consistency", "The same taste batch after batch — chefs depend on it."], [BoxIcon, "Honest Pricing", "Wholesale roots mean fair prices, not brand markups."]].map(([I, t, d], i) => {
              const Icon = I as typeof SparkIcon;
              return (
                <Reveal key={t as string} delay={i * 0.06}>
                  <div className="spotlight glass flex h-full min-h-[220px] flex-col justify-between rounded-[24px] p-6">
                    <span className="spot-fill" aria-hidden />
                    <div className="flex items-start justify-between"><span className="grid h-12 w-12 rotate-45 place-items-center rounded-[10px] border border-blue-glow/50 bg-blue/15 shadow-[0_0_24px_-6px_var(--blue-glow)]"><Icon size={20} className="-rotate-45 text-blue-glow" /></span><span className="font-mono text-xs text-dim">0{i + 1}</span></div>
                    <div><h3 className="mt-6 text-xl uppercase">{t as string}</h3><p className="mt-2 text-dim">{d as string}</p></div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="relative py-16 sm:py-24">
        <Container>
          <SectionHeading n={4} eyebrow="How we make it" title="Clean, careful, by hand." />
        </Container>
        <div className="flex snap-x gap-4 overflow-x-auto px-4 pb-4 no-scrollbar sm:px-6 lg:px-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))]">
          {[["PROCESS-01", "Sourcing", "Whole spices from trusted mandis, checked by hand."], ["PROCESS-02", "Cleaning", "Garlic and ginger peeled and washed in a dedicated area."], ["PROCESS-03", "Grinding & frying", "Roasted, ground and fried in small batches — never stored for months."], ["PROCESS-04", "Packing", "Hygienically packed and sealed, with batch and date codes."]].map(([id, t, d], i) => (
            <figure key={t} className="glass w-[78vw] max-w-[360px] shrink-0 snap-start rounded-[24px] p-2.5 sm:w-[340px]">
              <div className="overflow-hidden rounded-[18px]"><MediaSlot id={id} ratio="1:1" label={t} sizes="360px" /></div>
              <figcaption className="p-3"><p className="font-mono text-xs text-blue-glow">0{i + 1}</p><b className="mt-1 block text-lg font-medium uppercase">{t}</b><p className="mt-1 text-sm text-dim">{d}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="relative py-16">
        <Container>
          <SectionHeading n={5} eyebrow="Certifications" title="Licensed, registered, accountable." size="md" />
          <div className="flex flex-wrap gap-3">
            {[["FSSAI Licence", siteConfig.fssai], ["GSTIN", siteConfig.gstin], ["Lab tests / awards", "[Owner to add]"]].map(([l, v]) => <div key={l} className="grad-border glass rounded-[18px] px-6 py-5"><p className="mono-label text-[10px] text-dim">{l}</p><p className="mt-1.5 font-mono text-lg text-text">{v}</p></div>)}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden py-20">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(4,142,207,.35),transparent_70%)]" />
        <Container className="relative flex flex-wrap items-center justify-between gap-6">
          <SplitReveal className="text-[clamp(32px,5vw,72px)] uppercase leading-[0.95] text-text">Taste the difference yourself.</SplitReveal>
          <div className="flex flex-wrap gap-3"><Button href="/shop" size="lg" magnetic label="Shop Now">Shop Now</Button><Button href="/wholesale" variant="ghost" size="lg">Become a Wholesale Partner</Button></div>
        </Container>
      </section>
    </>
  );
}
