export function PageHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden px-6 pb-12 pt-40 text-center">
      <div className="liquid-blob left-1/4 top-10 h-72 w-72 bg-primary" />
      <div className="liquid-blob right-1/4 top-20 h-64 w-64 bg-accent [animation-delay:-6s]" />
      <p className="relative text-sm uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
      <h1 className="relative mt-4 text-5xl font-bold md:text-7xl">{title}</h1>
      {sub && <p className="relative mx-auto mt-4 max-w-xl text-muted-foreground">{sub}</p>}
    </section>
  );
}
