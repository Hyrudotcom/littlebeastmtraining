import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
import JoinButton from '@/components/JoinButton';
import SectionHead from '@/components/SectionHead';
import VideoTiles from '@/components/VideoTiles';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Online Calisthenics Coaching',
  description:
    '1-on-1 online coaching with LittleBeastM: a 3-month program in 3 phases of 4 weeks, custom-built around your goals, level and schedule, with video feedback and direct contact. €150 per phase.',
  path: '/coaching',
});

const APPLY_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Online Coaching Application')}&body=${encodeURIComponent(
  'Hi LBM,\n\nMy goals:\nMy training history and current level:\nInjuries or weak links:\nHow many days and hours I can train per week:\nEquipment I have:\n\n'
)}`;

function ApplyButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={APPLY_HREF}
      className={`group inline-flex h-16 items-center justify-between gap-6 bg-primary pl-7 pr-5 text-sm font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-foreground ${className}`}
    >
      Apply for coaching
      <Mail className="size-4" aria-hidden />
    </a>
  );
}

const PriceLine = () => (
  <p className="mt-4 text-sm text-muted-foreground">€150 per phase · Online · 3 phases of 4 weeks</p>
);

const problems = [
  'You train hard and often, but your numbers have barely moved in months.',
  'An old injury or a weak link keeps coming back the moment you push harder.',
  'You jump between programs and YouTube workouts, and none of it adds up to a plan.',
];

const goals = [
  'Calisthenics',
  'Street lifting',
  'Hypertrophy',
  'Muscle building',
  'Hybrid training',
  'Handbalancing',
  'Weightlifting',
  'Mobility',
  'Getting healthier',
];

const steps = [
  {
    title: 'Tell me where you are.',
    body: 'Send your application by email: your goals, training history, current level, injuries and how much time you can train. The more specific your goals, the better.',
  },
  {
    title: 'Get your first phase.',
    body: 'I build a 4-week phase for your goals, level and needs. Health, weak links and old or current injuries come first, because without a solid foundation we get nowhere.',
  },
  {
    title: 'Show me your technique.',
    body: 'In the first week of each phase you film your exercises. I check your technique and adjust the program where needed. Video support continues through the phase if you need it.',
  },
  {
    title: 'Progress, then the next phase.',
    body: 'In the last week you send a progress video and we decide together what to work on next. The next phase is programmed from your progress, performance and our communication.',
  },
];

const included = [
  'A custom training program in 3 phases of 4 weeks',
  'A new phase after each one, built on your progress',
  'Technique check on video in the first week of every phase',
  'Progress video review at the end of every phase',
  'Contact through WhatsApp, with questions answered as soon as possible',
  'Live video corrections, if you want the coaching that personal',
];

const results = [
  { youtubeId: 'wUTfrsPWLGg', title: '2 months with LittleBeastM online coaching', label: 'Client progress' },
  { youtubeId: 'VLJobZfKn8I', title: 'Sofia: phase 1 progress video', label: 'Client progress' },
  { youtubeId: 'Bsk12Y_HIjw', title: 'Gavin: phase 1 training', label: 'Client training' },
  { youtubeId: 'cbmDp8vmiF4', title: 'Vincent: new phase, straddle planche', label: 'Client training' },
];

const faqs = [
  {
    q: 'Is this for my level?',
    a: 'Yes. Coaching is for any level, female or male. Your program starts from where you are today.',
  },
  {
    q: 'I have an old injury. Can I still join?',
    a: 'Yes. Fixing weak links and old or current injuries is part of the program. We build a healthy foundation first and work step by step.',
  },
  {
    q: 'Do I train live with you?',
    a: 'You train on your own schedule. The coaching comes through your program, video reviews and direct contact on WhatsApp, plus live video corrections if you want them.',
  },
  {
    q: 'How long is a phase?',
    a: 'A phase is 4 weeks. It can run slightly longer when needed, and the price stays the same.',
  },
  {
    q: 'What does it cost?',
    a: '€150 per phase, or €450 for all 3 phases. You can pay per phase.',
  },
  {
    q: 'What if I want to start smaller?',
    a: 'Join the LBM community on Skool. Every program is in there and you can ask your questions in the community.',
  },
];

export default function CoachingPage() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative isolate overflow-hidden border-b border-white/15">
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[45%] md:block">
          <Image src="/images/lbm-hero.jpg" alt="" fill priority sizes="45vw" className="object-cover object-[50%_20%] grayscale" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/30 to-transparent" />
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-24 md:pt-44">
          <p className="folio">
            <b>Coaching</b> 1-on-1 online coaching
          </p>
          <h1 className="font-display mt-8 max-w-4xl text-6xl md:text-[8.5rem]">
            Build a body <span className="text-primary">without weak links.</span>
          </h1>
          <ul className="mt-10 flex flex-wrap border-l border-t border-white/15 md:max-w-3xl">
            {['Personal coaching', 'Online', '3 phases of 4 weeks', '€150 per phase'].map((t, i) => (
              <li
                key={t}
                className={`border-b border-r border-white/15 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] ${i === 3 ? 'text-primary' : 'text-foreground/80'}`}
              >
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-xl text-lg text-foreground/85 md:text-xl">
            A personal program built around your goals, level and schedule. Health and a solid foundation come
            first, because without a good foundation we won&apos;t get anywhere.
          </p>
          <div className="mt-10">
            <ApplyButton />
            <PriceLine />
          </div>
        </div>
      </section>

      {/* ---------- 01 PROBLEM ---------- */}
      <section className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
        <SectionHead index="01" label="Sound familiar?" title="The work is there. The progress isn't." />
        <ol className="mt-14 grid border-l border-t border-white/15 md:grid-cols-3">
          {problems.map((p, i) => (
            <li key={p} className="border-b border-r border-white/15 p-6 md:p-10">
              <span className="font-display tabular text-6xl text-outline-accent">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-8 text-lg leading-relaxed text-foreground/85">{p}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- 02 GOALS ---------- */}
      <section className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
        <SectionHead
          index="02"
          label="Your goal sets the direction"
          title={
            <>
              Healthy. Mobile. <span className="text-primary">Strong.</span>
            </>
          }
          aside="We build a healthy, mobile, strong, bulletproof body while working towards your goals. Realistically, step by step."
        />
        <ul className="mt-14 grid grid-cols-2 border-l border-t border-white/15 md:grid-cols-3">
          {goals.map((g) => (
            <li key={g} className="flex items-center gap-4 border-b border-r border-white/15 p-5 md:p-6">
              <span className="size-2 shrink-0 bg-primary" />
              <span className="font-display text-2xl md:text-4xl">{g}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- 03 PROCESS ---------- */}
      <section className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
        <SectionHead
          index="03"
          label="Process"
          title={
            <>
              First, understand your body.
              <br />
              <span className="text-outline">Then build the plan.</span>
            </>
          }
        />
        <ol className="mt-14 border-t border-white/15">
          {steps.map((s, i) => (
            <li key={s.title} className="grid gap-4 border-b border-white/15 py-8 md:grid-cols-12 md:gap-8 md:py-10">
              <span className="font-display tabular text-7xl text-primary md:col-span-2">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-display text-4xl md:col-span-4 md:text-5xl">{s.title}</h3>
              <p className="text-lg leading-relaxed text-muted-foreground md:col-span-6">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <ApplyButton />
          <PriceLine />
        </div>
      </section>

      {/* ---------- 04 RESULTS ---------- */}
      <section className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
        <SectionHead
          index="04"
          label="Clients"
          title="See the coaching at work."
          aside="Progress and training videos from LBM online coaching clients, on the LittleBeastM YouTube channel."
        />
        <div className="mt-14">
          <VideoTiles tiles={results} />
        </div>
      </section>

      {/* ---------- 05 COACH ---------- */}
      <section className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
        <div className="grid border border-white/15 md:grid-cols-12">
          <div className="relative aspect-square border-b border-white/15 md:col-span-5 md:aspect-auto md:border-b-0 md:border-r">
            <Image src="/images/lbm-hero.jpg" alt="LittleBeastM" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover grayscale" />
          </div>
          <div className="p-6 md:col-span-7 md:p-12">
            <p className="folio">
              <b>05</b> Your coach
            </p>
            <h2 className="font-display mt-8 text-5xl md:text-7xl">Work directly with LBM.</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                First international and youngest member of The Bar-Barians at 17. 90 kg weighted pull-ups, 110 kg dips
                for 3 reps and 10 ninety-degree push-ups in one set, at heavyweight.
              </p>
              <p>
                Pure calisthenics roots, now hybrid: calisthenics, weightlifting, handbalancing, conditioning and
                mobility, so no weak links get left behind. Co-author of FitnessFAQs&apos; Bodyweight Evolution.
              </p>
            </div>
            <Link href="/about" className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] hover:text-primary">
              <span className="border-b border-primary pb-1">Read the story</span>
              <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- 06 INCLUDED + PRICE ---------- */}
      <section id="apply" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-24 md:px-8 md:pt-32">
        <SectionHead index="06" label="What you get" title="Your coaching, all in one place." />
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <ol className="border-t border-white/15 lg:col-span-7">
            {included.map((item, i) => (
              <li key={item} className="flex items-baseline gap-6 border-b border-white/15 py-5">
                <span className="tabular text-xs font-semibold text-primary">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-lg font-medium">{item}</span>
              </li>
            ))}
          </ol>
          <div className="border border-primary p-6 md:p-10 lg:col-span-5">
            <p className="folio">
              <b>Price</b> Per phase
            </p>
            <p className="font-display tabular mt-6 text-9xl text-primary">€150</p>
            <p className="mt-2 text-foreground">Per 4-week phase of coaching, programming and support</p>
            <div className="mt-6 border-t border-white/15 pt-6 text-muted-foreground">
              All 3 phases: <span className="font-semibold text-foreground">€450</span>
            </div>
            <ApplyButton className="mt-8 w-full" />
            <p className="mt-3 text-center text-sm text-muted-foreground">Opens an email to {CONTACT_EMAIL}</p>
          </div>
        </div>
      </section>

      {/* ---------- 07 FAQ ---------- */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHead index="07" label="FAQ" title="Before you start." />
        <div className="mt-14 border-t border-white/15">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-white/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-semibold md:text-2xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="font-display text-3xl text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-3xl pb-8 text-lg leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-white/15 p-6 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="font-display text-5xl">Not ready for 1-on-1?</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Start in the LBM community on Skool with every program, and get your questions answered there.
            </p>
          </div>
          <JoinButton size="lg" />
        </div>
      </section>
    </>
  );
}
