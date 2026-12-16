import Link from 'next/link';
import { ArrowUpRight, Play } from 'lucide-react';
import PageHero from '@/components/PageHero';
import JoinButton from '@/components/JoinButton';
import { YOUTUBE_URL } from '@/lib/site';
const categories = [
  {
    title: 'Calisthenics',
    description: 'Bodyweight strength exercises',
    slug: 'calisthenics',
    image: '/images/lbm-blueprint.png',
  },
  {
    title: 'Weighted Dips',
    description: 'Heavy dip progressions & techniques',
    slug: 'weighted-dips',
    image: '/images/elite-weighted-dips.png',
  },
  {
    title: 'Handstands',
    description: 'Balance, presses & handstand skills',
    slug: 'handstands',
    image: '/images/hs-press.png',
  },
  {
    title: 'Ring Training',
    description: 'Gymnastics ring exercises',
    slug: 'ring-training',
    image: '/images/lbm-blueprint.png',
  },
  {
    title: 'Mobility',
    description: 'Flexibility & mobility flows',
    slug: 'mobility',
    image: '/images/lbm-diet.png',
  },
  {
    title: 'Tutorials',
    description: 'Skill breakdowns & technique tips',
    slug: 'tutorials',
    image: '/images/lbm-blueprint.png',
  },
];

export default function VideoLibraryPage() {
  return (
    <>
      <PageHero
        eyebrow="Free video library"
        title={
          <>
            Watch. Learn. <span className="text-primary">Train.</span>
          </>
        }
        intro="Years of LittleBeastM training in calisthenics, weighted work and skills, sorted by topic. For every level."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {categories.map((category, i) => (
            <Link
              key={category.slug}
              href={`/video-library/${category.slug}`}
              className="group relative flex min-h-[18rem] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0c] p-8 transition-colors hover:border-primary/60"
            >
              <div
                className="absolute inset-0 bg-cover bg-center opacity-25 grayscale transition-all duration-500 group-hover:scale-105 group-hover:opacity-40 group-hover:grayscale-0"
                style={{ backgroundImage: `url(${category.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
              <span className="font-display absolute right-6 top-4 text-7xl text-white/10">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="relative">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-primary text-black transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-0.5 size-5 fill-current" />
                </span>
                <h2 className="font-display mt-5 text-4xl">{category.title}</h2>
                <p className="mt-2 text-muted-foreground">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="font-display text-4xl">Want full programs, not just clips?</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Members get structured, step-by-step courses with every exercise on video. Or follow along on{' '}
              <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                YouTube <ArrowUpRight className="inline size-4" />
              </a>
            </p>
          </div>
          <JoinButton size="lg" />
        </div>
      </section>
    </>
  );
}
