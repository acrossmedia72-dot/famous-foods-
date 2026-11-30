import { Container, PageHero } from "@/components/ui/brand";
export function PolicyPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} outline="Policy" eyebrow="Policies" intro={`Last updated: ${updated}. Draft for the owner to review before launch.`} />
      <Container className="pb-24">
        <article className="policy mx-auto max-w-[720px] space-y-5 text-[1.02rem] leading-7 text-text/90 [&_a]:text-blue-glow [&_a]:underline [&_b]:text-text [&_li]:ml-5 [&_li]:list-[square] [&_li]:marker:text-blue-glow">{children}</article>
      </Container>
    </>
  );
}
