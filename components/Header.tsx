'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import JoinButton from '@/components/JoinButton';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/membership', label: 'Membership' },
  { href: '/programs', label: 'Programs' },
  { href: '/workouts', label: 'Workouts' },
  { href: '/knowledge', label: 'Knowledge' },
  { href: '/coaching', label: 'Coaching' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname?.startsWith('/admin')) return null;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open ? 'border-b border-white/15 bg-background' : 'border-b border-white/0 bg-transparent'
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="LBM Training home">
          <Image
            src="/images/lbm-figure.png"
            alt=""
            width={70}
            height={26}
            className="h-auto w-14 transition-transform duration-300 group-hover:-translate-y-0.5 md:w-16"
            priority
          />
          <span className="font-display text-2xl leading-none md:text-[1.7rem]">
            LBM <span className="text-primary">Training</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((link) => {
            const active = pathname === link.href || pathname?.startsWith(link.href + '/');
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'group relative px-3 py-2 text-[0.78rem] xl:px-4 font-medium uppercase tracking-[0.14em] transition-colors',
                  active ? 'text-foreground' : 'text-foreground/60 hover:text-foreground'
                )}
              >
                {link.label}
                <span
                  className={cn(
                    'absolute inset-x-3 -bottom-0.5 xl:inset-x-4 h-0.5 origin-left bg-primary transition-transform duration-300',
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <JoinButton className="hidden sm:inline-flex">Join</JoinButton>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center border border-white/25 text-foreground lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/15 bg-background px-5 pb-8 pt-4 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display border-b border-white/10 py-4 text-3xl text-foreground/90 hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <JoinButton size="lg" className="mt-6 w-full">
            Join the community
          </JoinButton>
        </div>
      )}
    </header>
  );
}
