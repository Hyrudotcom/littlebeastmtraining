'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Lock, Play } from 'lucide-react';
import FilterBar from '@/components/FilterBar';
import VideoModal from '@/components/VideoModal';
import { SKOOL_URL } from '@/lib/site';
import { workouts, workoutStyles, ytThumb, type Workout, type WorkoutStyle } from '@/lib/library';
import { cn } from '@/lib/utils';

type StyleFilter = 'all' | WorkoutStyle;
type AccessFilter = 'all' | 'free' | 'members';

const styleIds = new Set<string>(workoutStyles.map((s) => s.id));

/** Filterable grid of free YouTube workouts and member workouts that unlock in the Skool community. */
export default function WorkoutLibrary() {
  const [style, setStyle] = useState<StyleFilter>('all');
  const [access, setAccess] = useState<AccessFilter>('all');
  const [playing, setPlaying] = useState<{ youtubeId: string; title: string } | null>(null);
  const close = useCallback(() => setPlaying(null), []);

  // Deep links like /workouts?style=handstands (old video-library categories redirect here).
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get('style');
    // Read after hydration so the full grid stays in the static HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (s && styleIds.has(s)) setStyle(s as WorkoutStyle);
  }, []);

  const pick = (s: StyleFilter) => {
    setStyle(s);
    const url = new URL(window.location.href);
    if (s === 'all') url.searchParams.delete('style');
    else url.searchParams.set('style', s);
    window.history.replaceState(null, '', url);
  };

  const byStyle = useMemo(() => (style === 'all' ? workouts : workouts.filter((w) => w.style === style)), [style]);
  const shown = access === 'all' ? byStyle : byStyle.filter((w) => w.access === access);

  const styleOptions = [
    { id: 'all' as const, label: 'All', count: workouts.length },
    ...workoutStyles.map((s) => ({ id: s.id, label: s.label, count: workouts.filter((w) => w.style === s.id).length })),
  ];

  return (
    <>
      <FilterBar label="Training style" options={styleOptions} value={style} onChange={pick} />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex border border-white/15" role="group" aria-label="Access">
          {(
            [
              ['all', 'All'],
              ['free', 'Free'],
              ['members', 'Members'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={access === id}
              onClick={() => setAccess(id)}
              className={cn(
                'h-10 px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors',
                access === id ? 'bg-foreground text-black' : 'text-foreground/60 hover:text-foreground'
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="tabular text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {shown.length} {shown.length === 1 ? 'workout' : 'workouts'}
        </p>
      </div>

      <ul className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((w) => (
          <li key={w.access === 'free' ? w.youtubeId : w.title}>
            <WorkoutCard workout={w} onPlay={setPlaying} />
          </li>
        ))}
      </ul>

      <VideoModal video={playing} onClose={close} />
    </>
  );
}

const styleLabel = Object.fromEntries(workoutStyles.map((s) => [s.id, s.label])) as Record<WorkoutStyle, string>;

function WorkoutCard({ workout: w, onPlay }: { workout: Workout; onPlay: (v: { youtubeId: string; title: string }) => void }) {
  const meta = (
    <div className="mt-4">
      <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-foreground/45">
        {styleLabel[w.style]}
        <span className="mx-2 text-foreground/25">/</span>
        {w.access === 'free' ? <span className="tabular">{w.duration}</span> : w.note}
      </p>
      <h3 className="mt-2 text-lg font-semibold leading-snug transition-colors group-hover:text-primary">{w.title}</h3>
    </div>
  );

  if (w.access === 'free') {
    return (
      <button type="button" onClick={() => onPlay({ youtubeId: w.youtubeId, title: w.title })} className="group block w-full text-left">
        <div className="relative aspect-video overflow-hidden border border-white/15 bg-card transition-colors group-hover:border-primary">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ytThumb(w.youtubeId)}
            alt=""
            width={320}
            height={180}
            loading="lazy"
            decoding="async"
            className="size-full object-cover opacity-80 grayscale transition duration-300 group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0"
          />
          <span className="absolute bottom-0 left-0 inline-flex size-11 items-center justify-center bg-primary text-black">
            <Play className="ml-0.5 size-4 fill-current" />
          </span>
          <span className="tabular absolute bottom-0 right-0 bg-black/80 px-2.5 py-1 text-xs font-semibold">{w.duration}</span>
        </div>
        {meta}
      </button>
    );
  }

  return (
    <a href={SKOOL_URL} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="bg-grid relative flex aspect-video flex-col justify-between overflow-hidden border border-white/15 bg-card p-5 transition-colors group-hover:border-primary">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground/45">{w.course}</p>
        <div className="flex items-end justify-between gap-4">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            <Lock className="size-3.5" /> Members
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground/60 transition-colors group-hover:text-foreground">
            Unlock in the community
          </span>
        </div>
      </div>
      {meta}
    </a>
  );
}
