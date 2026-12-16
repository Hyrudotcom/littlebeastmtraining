import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, PlayCircle, UserRound } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import EbookCard from '@/components/EbookCard';
import BundleCard from '@/components/BundleCard';
import JoinButton from '@/components/JoinButton';
import CourseGrid from '@/components/CourseGrid';
import MembershipPerks from '@/components/MembershipPerks';
import { skoolCourses } from '@/lib/site';

// Custom order for ebooks
const ebookOrder = ['the-lbm-blueprint', 'elite-weighted-dips', 'handstand-press-program', 'lbm-nutrition'];

const disciplines = [
  'Calisthenics',
  'Rings',
  'Handstands',
  'Weighted',
  'Mobility',
  'Hybrid',
  'Breathwork',
  'Nutrition',
  'Hanging',
  'Powerbuilding',
];

const records = [
  { value: '90', unit: 'kg', label: 'Weighted pull-ups' },
  { value: '110', unit: 'kg', label: 'Weighted dips × 3' },
  { value: '10', unit: '×', label: '90° push-ups in one set, heavyweight record' },
  { value: '17', unit: 'yrs', label: 'Youngest & first international Bar-Barian' },
];

export default async function HomePage() {
  const ebooks = await prisma.ebook.findMany();
  const sortedEbooks = ebooks.sort((a, b) => {
    const aIndex = ebookOrder.indexOf(a.slug);
    const bIndex = ebookOrder.indexOf(b.slug);
    return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
  });

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-y-0 right-0 w-full md:w-[58%]">
            <Image
              src="/images/lbm-hero.jpg"
              alt="LittleBeastM"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover object-[22%_10%] opacity-60 md:object-[50%_20%] md:opacity-100"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/10 md:bg-gradient-to-r md:from-background md:via-background/85 md:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />
          <div className="absolute right-[10%] top-1/3 h-[28rem] w-[28rem] rounded-full bg-primary/25 mix-blend-color blur-3xl" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pb-24">
          <span className="eyebrow">The LBM community · now on Skool</span>
          <h1 className="font-display mt-6 text-[clamp(4rem,12vw,10.5rem)]">
            Build a
            <br />
            <span className="text-primary">bulletproof</span>
            <br />
            body.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/75 md:text-xl">
            Join the LBM community: {skoolCourses.length} courses from muscle-ups to mobility, weekly hybrid
            programming, and a crew that trains with you. Coached by LittleBeastM.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <JoinButton size="lg" />
            <Link
              href="#membership"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/20 px-8 text-sm font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-white/50 hover:bg-white/5"
            >
              See what&apos;s inside
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- MARQUEE ---------------- */}
      <div className="relative -rotate-1 overflow-hidden border-y border-black/20 bg-primary py-4 text-primary-foreground">
        <div className="animate-marquee flex w-max">
          {[...disciplines, ...disciplines].map((d, i) => (
            <span key={i} className="font-display flex items-center px-6 text-3xl text-black md:text-4xl">
              {d}
              <span className="ml-12 inline-block size-2.5 rotate-45 bg-black" />
            </span>
          ))}
        </div>
      </div>

      {/* ---------------- MEMBERSHIP ---------------- */}
      <section id="membership" className="relative scroll-mt-20 py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-[2.3fr_1fr]">
            <div>
              <span className="eyebrow">The membership</span>
              <h2 className="font-display mt-5 text-6xl md:text-8xl">
                Everything I know.
                <br />
                <span className="text-outline">One membership.</span>
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground lg:pb-3">
              The Skool community is the home of LBM training. Every program, guide and update lands there
              first, and you get direct access to me and the rest of the crew.
            </p>
          </div>

          {/* Flagship course */}
          <div className="grain relative mt-16 overflow-hidden rounded-[2rem] border border-primary/30 bg-gradient-to-br from-primary/25 via-[#140904] to-background p-8 md:p-14">
            <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-primary/30 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <span className="rounded-full bg-primary px-3 py-1 text-[0.7rem] font-bold uppercase tracking-widest text-black">
                  Flagship program
                </span>
                <h3 className="font-display mt-6 text-5xl md:text-7xl">Ring muscle-up mastery</h3>
                <p className="mt-5 max-w-lg text-lg text-foreground/75">
                  The complete method to go from beginner to muscle-up mastery. Simply explained, all on video.
                  Also for anyone who wants to get stronger on the rings.
                </p>
              </div>
              <ul className="space-y-4">
                {[
                  '4 progressive phases, 3–5 weeks each',
                  'Full exercise library on video',
                  'Beginner to mastery, step by step',
                  'Included with your membership',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 backdrop-blur">
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-black">
                      <Check className="size-4" strokeWidth={3} />
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <MembershipPerks />
          </div>

          <div className="mt-20 flex flex-wrap items-end justify-between gap-6">
            <h3 className="font-display text-4xl md:text-5xl">Inside the classroom</h3>
            <Link href="/membership" className="group inline-flex items-center gap-2 font-semibold text-primary">
              See all {skoolCourses.length} courses
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-8">
            <CourseGrid limit={6} />
          </div>

          <div className="mt-12 flex justify-center">
            <JoinButton size="lg">Join LBM on Skool</JoinButton>
          </div>
        </div>
      </section>

      {/* ---------------- COACH ---------------- */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#0b0b0b] py-24 md:py-32">
        <div className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]" />
        <div className="relative mx-auto grid max-w-7xl gap-16 px-5 md:px-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <span className="eyebrow">Your coach</span>
            <h2 className="font-display mt-5 text-6xl md:text-7xl">
              Learn from the <span className="text-primary">Sensei.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Pure calisthenics roots, now hybrid: calisthenics, weightlifting, handbalancing, conditioning and
              mobility, so no weak links get left behind. Co-author of FitnessFAQs&apos; Bodyweight Evolution
              and training people since the Bar-Barian forum days.
            </p>
            <Link href="/about" className="group mt-8 inline-flex items-center gap-2 font-semibold text-primary">
              Read the story
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
            {records.map((r) => (
              <div key={r.label} className="bg-[#0b0b0b] p-7 md:p-10">
                <dt className="sr-only">{r.label}</dt>
                <dd>
                  <span className="font-display text-6xl md:text-8xl">
                    {r.value}
                    <span className="ml-1 text-3xl text-primary md:text-4xl">{r.unit}</span>
                  </span>
                  <p className="mt-3 text-sm text-muted-foreground">{r.label}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- E-BOOKS ---------------- */}
      {sortedEbooks.length > 0 && (
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="eyebrow">Standalone programs</span>
                <h2 className="font-display mt-5 text-5xl md:text-7xl">Prefer an e-book?</h2>
                <p className="mt-4 max-w-xl text-muted-foreground">
                  Own a single program forever. Instant PDF download after checkout.
                </p>
              </div>
              <Link href="/programs" className="group inline-flex items-center gap-2 font-semibold text-primary">
                All programs
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
              {sortedEbooks.map((ebook) => (
                <EbookCard
                  key={ebook.id}
                  id={ebook.id}
                  title={ebook.title}
                  price={ebook.price}
                  coverImage={ebook.coverImage}
                  slug={ebook.slug}
                />
              ))}
            </div>
            <div className="mt-8">
              <BundleCard />
            </div>
          </div>
        </section>
      )}

      {/* ---------------- COACHING + VIDEOS ---------------- */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 md:px-8">
          <Link
            href="/coaching"
            className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-10 transition-colors hover:border-primary/50"
          >
            <UserRound className="size-10 text-primary" />
            <h3 className="font-display mt-8 text-5xl">1-on-1 coaching</h3>
            <p className="mt-4 max-w-md text-muted-foreground">
              A 3-month program built around your goals, with video feedback and direct contact with LBM.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold text-primary">
              From €150 per phase
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link
            href="/video-library"
            className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-10 transition-colors hover:border-primary/50"
          >
            <PlayCircle className="size-10 text-primary" />
            <h3 className="font-display mt-8 text-5xl">Video library</h3>
            <p className="mt-4 max-w-md text-muted-foreground">
              Free tutorials and raw training sessions: weighted dips, handstands, rings, mobility and more.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold text-primary">
              Start watching
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {/* ---------------- FINAL CTA ---------------- */}
      <section className="grain relative overflow-hidden bg-primary py-24 text-black md:py-32">
        <Image
          src="/images/lbm-figure.png"
          alt=""
          width={702}
          height={255}
          className="pointer-events-none absolute -right-20 bottom-0 w-[42rem] max-w-none opacity-15 invert"
        />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="font-display text-[clamp(3.5rem,10vw,9rem)]">
            Stop training
            <br />
            alone.
          </h2>
          <p className="mt-6 max-w-xl text-lg font-medium text-black/75">
            Join the LittleBeastM community on Skool and get every program, every update and a crew that
            keeps you consistent.
          </p>
          <JoinButton size="lg" variant="light" className="mt-10 bg-black text-white hover:bg-[#1a1a1a]">
            Join the community
          </JoinButton>
        </div>
      </section>
    </>
  );
}
