import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import JoinButton from '@/components/JoinButton';
import KnowledgeBase from '@/components/KnowledgeBase';
import { lessons, knowledgeTopics } from '@/lib/library';

export const metadata: Metadata = pageMeta({
  title: 'Knowledge Base',
  description:
    'Short LittleBeastM technique videos and training know-how: pull-up and HSPU progressions, front lever and planche tips, scapula and shoulder prehab, warm-ups, programming and nutrition.',
  path: '/knowledge',
});

export default function KnowledgePage() {
  return (
    <>
      <PageHero
        index="Study"
        eyebrow="Knowledge base"
        title={
          <>
            Understand <span className="text-primary">why.</span>
          </>
        }
        intro={`${lessons.length} technique breakdowns, progressions and tips in ${knowledgeTopics.length} topics. Learn the movement, then go train it.`}
      />

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        <KnowledgeBase />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border border-white/15 p-6 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="font-display text-3xl">Still stuck on something?</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Post your question or a video of your set in the community, and get an answer from LBM.
            </p>
          </div>
          <JoinButton size="lg">Ask in the community</JoinButton>
        </div>
      </section>
    </>
  );
}
