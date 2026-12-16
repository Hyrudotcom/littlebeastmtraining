'use client';

import { useCallback, useState } from 'react';
import { Play } from 'lucide-react';
import VideoModal from '@/components/VideoModal';
import { ytThumb } from '@/lib/library';

interface Tile {
  youtubeId: string;
  title: string;
  label: string;
}

/** A small row of YouTube videos that play on the page. */
export default function VideoTiles({ tiles }: { tiles: Tile[] }) {
  const [playing, setPlaying] = useState<Tile | null>(null);
  const close = useCallback(() => setPlaying(null), []);
  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <li key={t.youtubeId}>
            <button type="button" onClick={() => setPlaying(t)} className="group block w-full text-left">
              <div className="relative aspect-video overflow-hidden border border-white/15 bg-card transition-colors group-hover:border-primary">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ytThumb(t.youtubeId)}
                  alt=""
                  width={320}
                  height={180}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover opacity-80 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                />
                <span className="absolute bottom-0 left-0 inline-flex size-10 items-center justify-center bg-primary text-black">
                  <Play className="ml-0.5 size-4 fill-current" />
                </span>
              </div>
              <p className="mt-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-primary">{t.label}</p>
              <h3 className="mt-1 font-semibold leading-snug transition-colors group-hover:text-primary">{t.title}</h3>
            </button>
          </li>
        ))}
      </ul>
      <VideoModal video={playing} onClose={close} />
    </>
  );
}
