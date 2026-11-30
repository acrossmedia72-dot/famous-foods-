import { Container, PageHero } from "@/components/ui/brand";
export function PolicyPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} eyebrow="Policies" intro={`Last updated: ${updated}. Draft for the owner to review before launch.`} />
      <Container className="py-12">
        <article className="mx-auto max-w-3xl space-y-5 text-[1.02rem] leading-7 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-blue-deep [&_li]:ml-5 [&_li]:list-disc [&_a]:font-semibold [&_a]:text-blue-deep [&_a]:underline">{children}</article>
      </Container>
    </>
  );
}
