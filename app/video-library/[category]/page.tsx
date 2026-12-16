import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { videoCategories as categoryInfo } from '@/lib/videos';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

const videos = [
  {
    id: 'MlhgKRolhzI',
    title: '100KG X 2 Military Press at 90KG BW!!!',
    views: '236K views',
  },
  {
    id: 'Ovk9mm-Y-i4',
    title: 'The Handstand Push-up MONSTER',
    views: '173K views',
  },
  {
    id: 'Bisbty-wy-A',
    title: 'Front Lever Training Tutorial',
    views: '173K views',
  },
  {
    id: 'eWy6b2Esurw',
    title: 'Calisthenics Athlete does Bench Press for first time!',
    views: '158K views',
  },
  {
    id: '1K_HuIzfIb4',
    title: '7 Exercises to Increase your Pull-ups',
    views: '96K views',
  },
  {
    id: 'PpfIaQwB0dQ',
    title: 'Huge Biceps, 90KG chin ups and Pause Squats',
    views: '95K views',
  },
  {
    id: 'FPCB9eR7NbU',
    title: '100KG Dips Park Workout!',
    views: '92K views',
  },
  {
    id: 'Sgpf98ifJt8',
    title: 'LITTLEBEASTM',
    views: '85K views',
  },
  {
    id: 'Ac8T5E3jc0s',
    title: '10 90 Degree Push-ups World Record at 90kg BW!',
    views: '79K views',
  },
];

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const info = categoryInfo[category];
  if (!info) return { title: 'Videos' };
  return pageMeta({
    title: `${info.title} Videos`,
    description: `${info.description}. Free LittleBeastM training videos, plus full programs in the LBM community.`,
    path: `/video-library/${category}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;

  const info = categoryInfo[category];

  if (!info) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 md:px-8 md:pt-40">
      <div>
        {/* Back Link */}
        <Link
          href="/video-library"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          Back to Video Library
        </Link>

        {/* Header */}
        <div className="mb-12">
          <p className="folio"><b>Videos</b> Video library</p>
          <h1 className="font-display mt-5 mb-4 text-6xl md:text-8xl">{info.title}</h1>
          <p className="text-lg text-muted-foreground">
            {info.description}
          </p>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, i) => (
            <a
              key={video.id}
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="relative aspect-video overflow-hidden border border-white/15 hover:border-primary transition-all duration-300">
                {/* YouTube Thumbnail */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  srcSet={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg 320w, https://i.ytimg.com/vi/${video.id}/hqdefault.jpg 480w, https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg 1280w`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                  width={480}
                  height={270}
                  loading={i < 1 ? 'eager' : 'lazy'}
                  fetchPriority={i < 1 ? 'high' : 'auto'}
                  decoding="async"
                  alt={video.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 group-hover:scale-105"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-all duration-300">
                  <div className="w-14 h-14 bg-primary flex items-center justify-center">
                    <svg className="w-6 h-6 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <h2 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {video.title}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {video.views}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* YouTube CTA */}
        <div className="mt-12">
          <a
            href="https://www.youtube.com/@littlebeastmtraining"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-2 bg-primary px-8 text-sm font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-foreground"
          >
            Watch More on YouTube
          </a>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(categoryInfo).map((category) => ({
    category,
  }));
}
