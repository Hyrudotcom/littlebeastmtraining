'use client';

import { useCallback, useState } from 'react';
import { Play, Search } from 'lucide-react';
import FilterBar from '@/components/FilterBar';
import VideoModal from '@/components/VideoModal';
import { knowledgeTopics, lessons, ytThumb, type KnowledgeTopic, type Lesson } from '@/lib/library';

type TopicFilter = 'all' | KnowledgeTopic;
const topicLabel = Object.fromEntries(knowledgeTopics.map((t) => [t.id, t.label])) as Record<KnowledgeTopic, string>;

/** Searchable, topic-filtered index of LittleBeastM technique videos. */
export default function KnowledgeBase() {
  const [topic, setTopic] = useState<TopicFilter>('all');
  const [query, setQuery] = useState('');
  const [playing, setPlaying] = useState<Lesson | null>(null);
  const close = useCallback(() => setPlaying(null), []);

  const q = query.trim().toLowerCase();
  const shown = lessons.filter(
    (l) => (topic === 'all' || l.topic === topic) && (!q || l.title.toLowerCase().includes(q) || topicLabel[l.topic].toLowerCase().includes(q))
  );

  const options = [
    { id: 'all' as const, label: 'All', count: lessons.length },
    ...knowledgeTopics.map((t) => ({ id: t.id, label: t.label, count: lessons.filter((l) => l.topic === t.id).length })),
  ];

  return (
    <>
      <label className="flex h-14 items-center gap-3 border border-white/15 px-4 focus-within:border-primary">
        <Search className="size-4 text-muted-foreground" aria-hidden />
        <span className="sr-only">Search technique videos</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search: front lever, scapula, HSPU..."
          className="h-full w-full bg-transparent text-base outline-none placeholder:text-foreground/35"
        />
      </label>
      <div className="mt-4">
        <FilterBar label="Topic" options={options} value={topic} onChange={setTopic} />
      </div>
      <p className="tabular mt-6 text-xs uppercase tracking-[0.14em] text-muted-foreground">
        {shown.length} {shown.length === 1 ? 'video' : 'videos'}
      </p>

      {shown.length === 0 ? (
        <p className="mt-10 text-muted-foreground">Nothing matches that search. Try another word, or ask in the community.</p>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((l) => (
            <li key={l.youtubeId}>
              <button type="button" onClick={() => setPlaying(l)} className="group block w-full text-left">
                <div className="relative aspect-video overflow-hidden border border-white/15 bg-card transition-colors group-hover:border-primary">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={ytThumb(l.youtubeId)}
                    alt=""
                    width={320}
                    height={180}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover opacity-75 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                  <span className="absolute bottom-0 left-0 inline-flex size-8 items-center justify-center bg-primary text-black">
                    <Play className="ml-0.5 size-3 fill-current" />
                  </span>
                  <span className="tabular absolute bottom-0 right-0 bg-black/80 px-2 py-0.5 text-[0.7rem] font-semibold">
                    {l.duration ?? 'Short'}
                  </span>
                </div>
                <p className="mt-3 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-foreground/45">{topicLabel[l.topic]}</p>
                <h3 className="mt-1 text-sm font-semibold leading-snug transition-colors group-hover:text-primary md:text-base">{l.title}</h3>
              </button>
            </li>
          ))}
        </ul>
      )}

      <VideoModal video={playing} onClose={close} />
    </>
  );
}
