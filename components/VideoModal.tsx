'use client';

import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import JoinButton from '@/components/JoinButton';

interface VideoModalProps {
  video: { youtubeId: string; title: string; short?: boolean } | null;
  onClose: () => void;
}

/** Plays a LittleBeastM YouTube video on the site, with the community as the next step. */
export default function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 md:p-10"
      onClick={onClose}
    >
      <div className="w-full max-w-5xl border border-white/15 bg-background" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-4 border-b border-white/15 py-3 pl-5 pr-3">
          <h2 className="truncate text-sm font-semibold uppercase tracking-[0.14em]">{video.title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-10 shrink-0 items-center justify-center border border-white/25 hover:border-primary hover:text-primary"
            aria-label="Close video"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className={video.short ? 'mx-auto aspect-[9/16] max-h-[70vh]' : 'aspect-video'}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="size-full"
          />
        </div>
        <div className="flex flex-col gap-4 border-t border-white/15 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Want the full program behind this? Every LBM course is inside the community.
          </p>
          <div className="flex shrink-0 items-center gap-5">
            <a
              href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/60 hover:text-primary md:inline-flex"
            >
              YouTube <ArrowUpRight className="size-3.5" />
            </a>
            <JoinButton>Join the community</JoinButton>
          </div>
        </div>
      </div>
    </div>
  );
}
