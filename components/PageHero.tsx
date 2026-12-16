interface PageHeroProps {
  eyebrow: string;
  index?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}

/** Shared top-of-page header for inner pages (sits under the fixed nav). */
export default function PageHero({ eyebrow, index, title, intro, children }: PageHeroProps) {
  return (
    <section className="relative border-b border-white/15">
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-20 md:pt-44">
        <p className="folio">
          {index && <b>{index}</b>} {eyebrow}
        </p>
        <h1 className="font-display mt-8 max-w-5xl text-6xl md:text-[8.5rem]">{title}</h1>
        {intro && <p className="mt-8 max-w-2xl text-lg text-muted-foreground md:text-xl">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
