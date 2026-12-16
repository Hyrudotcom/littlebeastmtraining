import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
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

export const metadata: Metadata = pageMeta({
  title: 'Free Calisthenics Video Library',
  description:
    'Free LittleBeastM training videos sorted by topic: calisthenics, weighted dips, handstands, ring training, mobility and technique tutorials.',
  path: '/video-library',
});

export default function VideoLibraryPage() {
  return (
    <>
      <PageHero
        index="Videos" eyebrow="Free video library"
        title={
          <>
            Watch. Learn. <span className="text-primary">Train.</span>
          </>
        }
        intro="Years of LittleBeastM training in calisthenics, weighted work and skills, sorted by topic. For every level."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 border-l border-t border-white/15 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <Link
              key={category.slug}
              href={`/video-library/${category.slug}`}
              className="group relative flex min-h-[15rem] flex-col md:min-h-[20rem] justify-end overflow-hidden border-b border-r border-white/15 p-6 md:p-8"
            >
              <Image
                src={category.image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover opacity-25 grayscale transition-all duration-500 group-hover:scale-105 group-hover:opacity-40 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20" />
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
              <span className="font-display tabular absolute left-6 top-6 text-6xl text-outline md:left-8">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="relative">
                <span className="inline-flex size-12 items-center justify-center bg-primary text-black">
                  <Play className="ml-0.5 size-5 fill-current" />
                </span>
                <h2 className="font-display mt-5 text-4xl">{category.title}</h2>
                <p className="mt-2 text-muted-foreground">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-white/15 p-6 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="font-display text-5xl">Want full programs, not just clips?</h2>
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
