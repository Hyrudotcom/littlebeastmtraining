import { ArrowUpRight } from 'lucide-react';
import { SKOOL_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

interface JoinButtonProps {
  children?: React.ReactNode;
  size?: 'md' | 'lg';
  variant?: 'accent' | 'ink' | 'outline';
  className?: string;
}

/** Primary call to action: opens the LittleBeastM Skool community. Square, flat, no glow. */
export default function JoinButton({
  children = 'Join the community',
  size = 'md',
  variant = 'accent',
  className,
}: JoinButtonProps) {
  return (
    <a
      href={SKOOL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group inline-flex items-center justify-between gap-4 font-semibold transition-colors duration-200',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        size === 'lg' ? 'h-14 pl-6 pr-5 text-base' : 'h-10 pl-4 pr-3.5 text-sm',
        variant === 'accent' && 'bg-primary text-black hover:bg-foreground',
        variant === 'ink' && 'bg-black text-foreground hover:bg-foreground hover:text-black',
        variant === 'outline' && 'border border-white/25 text-foreground hover:border-primary hover:text-primary',
        className
      )}
    >
      {children}
      <ArrowUpRight
        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden
      />
    </a>
  );
}
