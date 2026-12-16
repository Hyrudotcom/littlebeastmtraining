import { ArrowUpRight } from 'lucide-react';
import { SKOOL_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

interface JoinButtonProps {
  children?: React.ReactNode;
  size?: 'md' | 'lg';
  variant?: 'solid' | 'light';
  className?: string;
}

/** Primary call to action: opens the LittleBeastM Skool community. */
export default function JoinButton({
  children = 'Join the community',
  size = 'md',
  variant = 'solid',
  className,
}: JoinButtonProps) {
  return (
    <a
      href={SKOOL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-[0.12em] transition-all duration-300',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        size === 'lg' ? 'h-14 px-8 text-sm' : 'h-11 px-6 text-xs',
        variant === 'solid'
          ? 'bg-primary text-primary-foreground shadow-[0_10px_40px_-10px_rgba(255,107,53,0.8)] hover:bg-[#ff7d4d] hover:shadow-[0_14px_50px_-8px_rgba(255,107,53,0.9)]'
          : 'bg-foreground text-background hover:bg-white',
        className
      )}
    >
      {children}
      <ArrowUpRight
        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden
      />
    </a>
  );
}
