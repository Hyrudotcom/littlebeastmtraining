'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import JoinButton from '@/components/JoinButton';
import { cn } from '@/lib/utils';

const HIDDEN_ON = ['/admin', '/checkout', '/download'];

/**
 * Phone-only bar that keeps the Skool join button in reach once the visitor
 * scrolls past the hero. It steps aside when the footer is on screen.
 */
export default function MobileJoinBar() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const footer = document.querySelector('footer');
    const io = footer
      ? new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting))
      : null;
    if (footer && io) io.observe(footer);

    return () => {
      window.removeEventListener('scroll', onScroll);
      io?.disconnect();
    };
  }, [pathname]);

  if (HIDDEN_ON.some((p) => pathname?.startsWith(p))) return null;

  const show = pastHero && !footerVisible;

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-background/95 px-4 pt-3 backdrop-blur transition-transform duration-300 md:hidden',
        'pb-[max(0.75rem,env(safe-area-inset-bottom))]',
        show ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      )}
      inert={!show}
    >
      <JoinButton className="w-full" size="md">
        Join the community on Skool
      </JoinButton>
    </div>
  );
}
