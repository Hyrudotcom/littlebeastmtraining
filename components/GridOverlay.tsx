'use client';

import { usePathname } from 'next/navigation';

/** The visible 12-column grid that runs behind every public page. */
export default function GridOverlay() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
      <div className="mx-auto grid h-full max-w-7xl grid-cols-4 border-x border-white/[0.035] px-5 md:grid-cols-12 md:px-8">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className={`border-r border-white/[0.022] ${i >= 4 ? 'hidden md:block' : ''} ${i === 11 || i === 3 ? 'md:border-r-0' : ''}`} />
        ))}
      </div>
    </div>
  );
}
