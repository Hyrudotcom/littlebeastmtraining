interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}

/** Shared top-of-page header for inner pages (sits under the fixed nav). */
export default function PageHero({ eyebrow, title, intro, children }: PageHeroProps) {
  return (
    <section className="grain relative overflow-hidden border-b border-white/10">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-24 md:pt-44">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="font-display mt-5 max-w-5xl text-6xl md:text-8xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
