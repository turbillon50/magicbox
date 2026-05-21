import { PageHero } from "@/components/marketing/PageHero";

export function LegalShell({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero title={title} lead={lead} />
      <section className="container pb-24">
        <article className="prose prose-invert mx-auto max-w-3xl text-sm text-on-surface-variant">
          {children}
        </article>
      </section>
    </>
  );
}
