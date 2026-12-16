import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { Mail, Users } from 'lucide-react';
import PageHero from '@/components/PageHero';
import JoinButton from '@/components/JoinButton';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Online Calisthenics Coaching',
  description:
    '1-on-1 online coaching with LittleBeastM: a 3-month program in 3 phases, custom-built around your goals, level and schedule, with direct feedback.',
  path: '/coaching',
});

const sections = [
  {
    title: 'The program',
    body: (
      <>
        <p>
          A <span className="font-semibold text-foreground">3-month program</span> split into 3 phases of 4 weeks.
          Each phase is custom-built for your goals, current level and needs.
        </p>
        <p>
          After each finished phase a new one is programmed, based on your progress, performance and our
          communication.
        </p>
      </>
    ),
  },
  {
    title: 'The approach',
    body: (
      <>
        <p>
          We build a <span className="font-semibold text-foreground">healthy, mobile, strong, bulletproof body</span>{' '}
          while working towards your goals.
        </p>
        <p>
          Getting healthy, fixing weak links and old or current injuries, and building a solid foundation comes
          first. Without a good foundation we won&apos;t get anywhere. We work realistically, step by step.
        </p>
      </>
    ),
  },
  {
    title: 'Video coaching',
    body: (
      <>
        <p>
          In the first week of each phase you record your exercises, so I can check your technique and adjust
          the program if needed.
        </p>
        <p>
          In the last week you send a progress video, and we decide together what to work on next. Video support
          can continue throughout the phase, depending on what you need.
        </p>
      </>
    ),
  },
  {
    title: 'Ongoing support',
    body: (
      <>
        <p>
          We stay in contact as much as possible. I answer questions ASAP and check in regularly. Nothing goes
          unanswered.
        </p>
        <p>
          The coaching is <span className="font-semibold text-foreground">very personal</span> if you want it to
          be, through WhatsApp and live video corrections.
        </p>
      </>
    ),
  },
];

const goals = [
  'Calisthenics',
  'Street Lifting',
  'Hypertrophy',
  'Muscle Building',
  'Hybrid Training',
  'Handbalancing',
  'Weightlifting',
  'Mobility',
  'Getting Healthier',
];

export default function CoachingPage() {
  return (
    <>
      <PageHero
        index="Coaching" eyebrow="1-on-1 online coaching"
        title={
          <>
            Coached by <span className="text-primary">LBM.</span>
          </>
        }
        intro="A personal training program and coaching built around your goals. Any level, female or male."
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.5fr_1fr]">
        <div className="border-l border-t border-white/15">
          {sections.map((s, i) => (
            <div key={s.title} className="grid gap-4 border-b border-r border-white/15 p-6 md:grid-cols-[8rem_1fr] md:p-10">
              <span className="font-display tabular text-6xl text-outline-accent">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="text-2xl font-semibold">{s.title}</h2>
                <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">{s.body}</div>
              </div>
            </div>
          ))}
          <div className="border-b border-r border-white/15 p-6 md:p-10">
            <h2 className="text-2xl font-semibold">Goals I work with</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {goals.map((g) => (
                <span key={g} className="border-l-2 border-primary py-1 pl-3 pr-4 text-sm font-medium uppercase tracking-[0.1em] text-foreground/85">
                  {g}
                </span>
              ))}
            </div>
            <p className="mt-5 text-muted-foreground">
              The more specific you are about your goals, the better. You set the goals you truly want to achieve.
            </p>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-primary p-6 md:p-10">
            <p className="folio"><b>Price</b> 3 phases</p>
            <p className="font-display tabular mt-6 text-9xl text-primary">€450</p>
            <p className="mt-2 text-foreground">3 phases of coaching, programming &amp; support</p>
            <p className="mt-1 text-sm text-muted-foreground">(each phase can run slightly longer than 4 weeks)</p>
            <div className="mt-6 border-t border-white/15 pt-6 text-muted-foreground">
              Or pay per phase: <span className="font-semibold text-foreground">€150</span>
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Online Coaching Inquiry`}
              className="mt-8 inline-flex h-14 w-full items-center justify-center gap-2 bg-primary text-sm font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-foreground"
            >
              <Mail className="size-4" /> Apply by email
            </a>
            <p className="mt-3 text-center text-sm text-muted-foreground">{CONTACT_EMAIL}</p>
          </div>

          <div className="mt-6 border border-white/15 p-6 md:p-8">
            <Users className="size-6 text-primary" strokeWidth={1.5} />
            <h3 className="mt-4 text-xl font-semibold">Not ready for 1-on-1?</h3>
            <p className="mt-2 text-muted-foreground">
              Start in the Skool community with all LBM programs and get your questions answered there.
            </p>
            <JoinButton className="mt-6" />
          </div>
        </aside>
      </section>
    </>
  );
}
