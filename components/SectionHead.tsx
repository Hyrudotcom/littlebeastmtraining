interface SectionHeadProps {
  index: string;
  label: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
}

/** Section opener: folio label, big outline numeral, headline and an optional side note on the grid. */
export default function SectionHead({ index, label, title, aside }: SectionHeadProps) {
  return (
    <div className="grid grid-cols-4 gap-x-5 border-t border-white/15 pt-6 md:grid-cols-12 md:gap-x-8">
      <p className="folio col-span-4 md:col-span-12">
        <b>{index}</b> {label}
      </p>
      <h2 className="font-display col-span-4 mt-10 text-6xl md:col-span-8 md:text-8xl">{title}</h2>
      {aside && (
        <div className="col-span-4 mt-6 self-end text-lg leading-relaxed text-muted-foreground md:col-span-4 md:mt-10">
          {aside}
        </div>
      )}
    </div>
  );
}
