import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import JoinButton from '@/components/JoinButton';
import WorkoutLibrary from '@/components/WorkoutLibrary';
import { freeWorkoutCount, memberWorkoutCount } from '@/lib/library';

export const metadata: Metadata = pageMeta({
  title: 'Workout Library',
  description:
    'Free LittleBeastM workouts to train along with: calisthenics, handstands and HSPU, weighted pull-ups and dips, front lever, rings, hybrid strength and mobility. Member workouts unlock in the LBM community.',
  path: '/workouts',
});

export default function WorkoutsPage() {
  return (
    <>
      <PageHero
        index="Library"
        eyebrow="Workout library"
        title={
          <>
            Pick a session. <span className="text-primary">Train.</span>
          </>
        }
        intro="Full LittleBeastM training sessions, sorted by style. Press play and train along, or unlock the structured member programs in the community."
      >
        <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/15 pt-6">
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Free to watch</dt>
            <dd className="font-display tabular mt-2 text-3xl">{freeWorkoutCount}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Member workouts</dt>
            <dd className="font-display tabular mt-2 text-3xl text-primary">{memberWorkoutCount}</dd>
          </div>
        </dl>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        <WorkoutLibrary />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border border-primary p-6 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="font-display text-3xl">Single sessions are a start.</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Members follow structured programs in phases, with every exercise on video and direct answers from LBM
              in the community.
            </p>
          </div>
          <JoinButton size="lg" />
        </div>
      </section>
    </>
  );
}
