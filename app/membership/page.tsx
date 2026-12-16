import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Image from 'next/image';
import { Check } from 'lucide-react';
import PageHero from '@/components/PageHero';
import JoinButton from '@/components/JoinButton';
import CourseGrid from '@/components/CourseGrid';
import MembershipPerks from '@/components/MembershipPerks';
import SectionHead from '@/components/SectionHead';
import { skoolCourses } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Membership: Join the LBM Community on Skool',
  description:
    'Join the LittleBeastM community on Skool: ring muscle-ups, HSPU, handstands, mobility, hanging, breathwork, hybrid training and nutrition programs, with weekly updates.',
  path: '/membership',
});

const steps = [
  { n: '01', title: 'Join on Skool', body: 'Open the community on Skool and create your account.' },
  { n: '02', title: 'Pick your program', body: 'Start with muscle-ups, mobility, hanging or hybrid. The classroom shows you where to begin.' },
  { n: '03', title: 'Train & check in', body: 'Post your progress, ask questions and get feedback from LBM and the crew.' },
];

export default function MembershipPage() {
  return (
    <>
      <PageHero
        index="Membership" eyebrow="The LBM community on Skool"
        title={
          <>
            Train with <span className="text-primary">LittleBeastM.</span>
          </>
        }
        intro={`The home of LBM training: ${skoolCourses.length} courses and programs, weekly hybrid and nutrition updates, and a community that keeps you consistent.`}
      >
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <JoinButton size="lg" />
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm uppercase tracking-[0.12em] text-foreground/70">
            {['Every program in one place', 'New content every week', 'Direct access to LBM'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="size-4 text-primary" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <MembershipPerks />

        <div className="mt-24">
          <SectionHead
            index="01"
            label="The classroom"
            title={
              <>
                {skoolCourses.length} courses
                <br />
                <span className="text-outline">and counting</span>
              </>
            }
            aside="Programs that are open today, plus everything being built. Members get each new course as soon as it is published."
          />
          <div className="mt-12">
            <CourseGrid />
          </div>
        </div>

        <div className="mt-24">
          <SectionHead index="02" label="How it works" title="Three steps" />
        </div>
        <div className="mt-12 grid border-l border-t border-white/15 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="border-b border-r border-white/15 p-6 md:p-8">
              <span className="font-display tabular text-8xl text-outline-accent">{s.n}</span>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative border-t border-white/15">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-[1fr_1.1fr] md:px-8 md:py-28">
          <div className="relative aspect-square overflow-hidden border border-white/15">
            <Image src="/images/lbm-hero.jpg" alt="LittleBeastM" fill sizes="(max-width: 768px) 100vw, 45vw" className="object-cover grayscale" />
          </div>
          <div>
            <blockquote className="font-display text-4xl md:text-6xl">
              &ldquo;If I can do it, with my help, <span className="text-primary">you shall do it.</span>&rdquo;
            </blockquote>
            <p className="mt-6 text-muted-foreground">
              LBM is 100kg and set a heavyweight record with 10 ninety-degree push-ups in one set. Everything he
              learned getting there is inside the community.
            </p>
            <JoinButton size="lg" className="mt-10" />
          </div>
        </div>
      </section>
    </>
  );
}
