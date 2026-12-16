import { cn } from '@/lib/utils';

interface FilterBarProps<T extends string> {
  label: string;
  options: { id: T; label: string; count?: number }[];
  value: T;
  onChange: (id: T) => void;
}

/** Row of square filter tabs. The active one gets the orange underline, never a pill. */
export default function FilterBar<T extends string>({ label, options, value, onChange }: FilterBarProps<T>) {
  return (
    <div role="tablist" aria-label={label} className="-mx-5 flex overflow-x-auto border-b border-white/15 px-5 md:mx-0 md:px-0">
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.id)}
            className={cn(
              'relative shrink-0 px-4 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors md:px-5',
              active ? 'text-foreground' : 'text-foreground/50 hover:text-foreground'
            )}
          >
            {o.label}
            {o.count !== undefined && <span className="tabular ml-2 text-primary">{o.count}</span>}
            <span
              className={cn(
                'absolute inset-x-4 bottom-0 h-0.5 bg-primary transition-transform duration-200 md:inset-x-5',
                active ? 'scale-x-100' : 'scale-x-0'
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
