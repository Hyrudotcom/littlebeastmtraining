'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Instagram, Mail, Send, Youtube } from 'lucide-react';
import JoinButton from '@/components/JoinButton';
import { CONTACT_EMAIL, INSTAGRAM_URL, SKOOL_URL, TELEGRAM_URL, YOUTUBE_URL } from '@/lib/site';

const socials = [
  { href: YOUTUBE_URL, label: 'YouTube', icon: Youtube },
  { href: INSTAGRAM_URL, label: 'Instagram', icon: Instagram },
  { href: TELEGRAM_URL, label: 'Telegram', icon: Send },
  { href: `mailto:${CONTACT_EMAIL}`, label: 'Email', icon: Mail },
];

const columns = [
  {
    title: 'Train',
    links: [
      { href: SKOOL_URL, label: 'Skool community', external: true },
      { href: '/membership', label: "What's inside" },
      { href: '/coaching', label: '1-on-1 coaching' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { href: '/programs', label: 'E-book programs' },
      { href: '/video-library', label: 'Video library' },
      { href: '/about', label: 'About LBM' },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/design/')) return null;

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/10 bg-[#050505]">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image src="/images/lbm-mark.png" alt="LBM Training" width={160} height={100} className="h-auto w-36" />
            <p className="mt-6 max-w-sm text-muted-foreground">
              Train smart. Stay consistent. Build a bulletproof body. Programs, coaching and a community
              that trains with you.
            </p>
            <JoinButton className="mt-6" />
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground/50">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {'external' in l && l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-foreground/80 hover:text-primary">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="text-foreground/80 hover:text-primary">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Little Beast M Training. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/10 text-foreground/70 transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
