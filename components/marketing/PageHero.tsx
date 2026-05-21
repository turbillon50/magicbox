export function PageHero({ title, lead }: { title: string; lead?: string }) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 mesh-bg opacity-60" />
      <div className="container relative py-16 md:py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center animate-fade-up">
          <h1 className="text-balance text-headline-xl text-foreground sm:text-display-1">
            <span className="text-gradient">{title}</span>
          </h1>
          {lead && <p className="max-w-2xl text-pretty text-base text-on-surface-variant sm:text-lg">{lead}</p>}
        </div>
      </div>
    </section>
  );
}
