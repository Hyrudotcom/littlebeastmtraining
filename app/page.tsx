import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getSortedEbooks } from '@/lib/ebooks';
import EbookCard from '@/components/EbookCard';
import BundleCard from '@/components/BundleCard';
import JoinButton from '@/components/JoinButton';
import CourseGrid from '@/components/CourseGrid';
import MembershipPerks from '@/components/MembershipPerks';
import SectionHead from '@/components/SectionHead';
import { skoolCourses } from '@/lib/site';
import { freeWorkoutCount, lessons, memberWorkoutCount } from '@/lib/library';

const disciplines = ['Calisthenics', 'Rings', 'Handstands', 'Weighted', 'Mobility', 'Hybrid', 'Breathwork', 'Nutrition', 'Hanging', 'Powerbuilding'];

const records = [
  { value: '90', unit: 'kg', label: 'Weighted pull-ups' },
  { value: '110', unit: 'kg', label: 'Weighted dips for 3 reps' },
  { value: '10', unit: 'reps', label: '90° push-ups in one set, at heavyweight' },
  { value: '17', unit: 'yrs', label: 'Age joining The Bar-Barians, the first international member' },
];

const openCourses = skoolCourses.filter((c) => c.status === 'live' || c.status === 'weekly').length;
const weeklyCourses = skoolCourses.filter((c) => c.status === 'weekly').length;

const sections = [
  { href: '/programs', name: 'Programs', verb: 'Follow', body: 'Structured paths for muscle-ups, mobility, hanging, hybrid strength and more.', count: `${openCourses} open` },
  { href: '/workouts', name: 'Workout library', verb: 'Train', body: 'Full sessions to train along with, sorted by style. Free, plus member workouts.', count: `${freeWorkoutCount + memberWorkoutCount} workouts` },
  { href: '/knowledge', name: 'Knowledge base', verb: 'Study', body: 'Technique breakdowns, progressions and tips. Understand why, then train it.', count: `${lessons.length} videos` },
  { href: '/coaching', name: '1-on-1 coaching', verb: 'Personal', body: 'A program built for you in 3 phases, with video feedback and direct contact.', count: '€150 / phase' },
];

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-foreground hover:text-primary">
      <span className="border-b border-primary pb-1">{children}</span>
      <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export default async function HomePage() {
  const ebooks = await getSortedEbooks();

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden border-b border-white/15">
        <div className="absolute inset-y-0 right-0 -z-10 w-full md:w-[58%]">
          <Image
            src="/images/lbm-hero.jpg"
            alt="LittleBeastM"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 58vw"
            className="object-cover object-[22%_10%] opacity-55 grayscale md:object-[50%_20%] md:opacity-100"
          />
          {/* legibility scrim, not decoration */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent md:bg-gradient-to-r md:from-background md:via-background/20 md:to-transparent" />
        </div>

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-8 pt-28 md:px-8 md:pb-16 md:pt-32">
          <p className="folio max-md:text-foreground/80!">
            <b>LBM</b> Community on Skool
          </p>
          <h1 className="font-display mt-5 text-[clamp(4.2rem,12.5vw,11rem)] md:mt-8">
            Build a
            <br />
            <span className="text-primary">bulletproof</span>
            <br />
            body.
          </h1>
          <div className="mt-6 grid gap-6 md:mt-10 md:grid-cols-12 md:gap-8">
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-foreground/85 md:col-span-5 md:text-xl">
              Muscle-ups, handstands, mobility, hybrid strength and nutrition. Every LittleBeastM program in one
              membership, with a community that trains alongside you.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row md:col-span-7 md:items-end md:justify-start">
              <JoinButton size="lg" />
              <a
                href="#membership"
                className="inline-flex h-14 items-center justify-center border border-white/25 px-7 text-sm sm:h-16 font-semibold uppercase tracking-[0.14em] transition-colors hover:border-foreground"
              >
                See what&apos;s inside
              </a>
            </div>
          </div>
        </div>

        <dl className="relative mx-auto grid w-full max-w-7xl grid-cols-3 border-t border-white/15 bg-background/70 px-5 md:px-8">
          {[
            [String(skoolCourses.length), 'Courses in the classroom'],
            [String(openCourses), 'Open to members today'],
            [String(weeklyCourses), 'Updated every week'],
          ].map(([v, l], i) => (
            <div key={l} className={`py-5 md:py-6 ${i ? 'border-l border-white/15 pl-4 md:pl-8' : ''}`}>
              <dt className="sr-only">{l}</dt>
              <dd className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
                <span className="font-display tabular text-4xl md:text-5xl">{v}</span>
                <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{l}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------------- MARQUEE ---------------- */}
      <div className="overflow-hidden border-b border-white/15 bg-primary py-3 text-black" aria-hidden>
        <div className="animate-marquee flex w-max">
          {[...disciplines, ...disciplines].map((d, i) => (
            <span key={i} className="font-display flex items-center px-6 text-3xl md:text-4xl">
              {d}
              <span className="ml-12 inline-block size-2 bg-black" />
            </span>
          ))}
        </div>
      </div>

      {/* ---------------- INDEX ---------------- */}
      <section className="pt-20 md:pt-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="folio border-t border-white/15 pt-6">
            <b>Index</b> Everything LBM, in one place
          </p>
          <ol className="mt-6">
            {sections.map((s, i) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 gap-y-2 border-b border-white/15 py-6 md:grid-cols-12 md:gap-x-8 md:py-8"
                >
                  <span className="tabular text-sm font-semibold text-primary md:col-span-1">/{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-5xl transition-colors group-hover:text-primary md:col-span-5 md:text-7xl">{s.name}</span>
                  <ArrowRight className="size-6 self-center text-primary transition-transform group-hover:translate-x-1 md:order-last md:col-span-1 md:justify-self-end" />
                  <span className="col-span-3 col-start-2 text-muted-foreground md:col-span-3 md:col-start-auto">{s.body}</span>
                  <span className="col-span-3 col-start-2 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/70 md:col-span-2 md:col-start-auto md:text-right">
                    <span className="text-primary">{s.verb}</span> · {s.count}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- 01 MEMBERSHIP ---------------- */}
      <section id="membership" className="scroll-mt-16 pt-20 md:pt-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHead
            index="01"
            label="Membership"
            title={
              <>
                Everything I know.
                <br />
                <span className="text-outline">One membership.</span>
              </>
            }
            aside="The Skool community is the home of LBM training. New programs and updates land there first, and you train with direct access to LBM and the other members."
          />

          {/* Flagship */}
          <div className="mt-16 grid border border-white/15 md:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-white/15 p-6 md:col-span-5 md:border-b-0 md:border-r md:p-10">
              <p className="folio">
                <b>Flagship</b> Program
              </p>
              <div className="mt-10 flex items-end gap-4">
                <span className="font-display tabular text-[11rem] leading-[0.75] text-primary md:text-[15rem]">4</span>
                <span className="pb-2 text-sm uppercase tracking-[0.14em] text-muted-foreground">
                  phases
                  <br />
                  3–5 weeks each
                </span>
              </div>
            </div>
            <div className="p-6 md:col-span-7 md:p-10">
              <h3 className="font-display text-5xl md:text-7xl">Ring muscle-up mastery</h3>
              <p className="mt-5 max-w-xl text-lg text-foreground/75">
                The complete method from beginner to muscle-up mastery, simply explained and all on video. Also
                for anyone who wants to get stronger on the rings.
              </p>
              <ul className="mt-8 border-t border-white/15">
                {['Full training program in 4 phases', 'Complete exercise library on video', 'Included with the membership'].map(
                  (item, i) => (
                    <li key={item} className="flex items-baseline gap-5 border-b border-white/15 py-4">
                      <span className="tabular text-xs font-semibold text-primary">0{i + 1}</span>
                      <span className="font-medium">{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <MembershipPerks />
          </div>

          <div className="mt-24 flex flex-wrap items-end justify-between gap-6">
            <h3 className="font-display text-5xl md:text-6xl">Inside the classroom</h3>
            <TextLink href="/membership">All {skoolCourses.length} courses</TextLink>
          </div>
          <div className="mt-8">
            <CourseGrid limit={6} />
          </div>
          <div className="mt-10">
            <JoinButton size="lg">Join LBM on Skool</JoinButton>
          </div>
        </div>
      </section>

      {/* ---------------- 02 COACH ---------------- */}
      <section className="pt-24 md:pt-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHead
            index="02"
            label="Your coach"
            title={
              <>
                Learn from the <span className="text-primary">Sensei.</span>
              </>
            }
            aside={
              <>
                Pure calisthenics roots, now hybrid: calisthenics, weightlifting, handbalancing, conditioning and
                mobility, so no weak links get left behind. Co-author of FitnessFAQs&apos; Bodyweight Evolution.
                <span className="mt-6 block">
                  <TextLink href="/about">Read the story</TextLink>
                </span>
              </>
            }
          />
          <dl className="mt-16 grid grid-cols-2 border-l border-t border-white/15 md:grid-cols-4">
            {records.map((r) => (
              <div key={r.label} className="border-b border-r border-white/15 p-6 md:p-8">
                <dt className="sr-only">{r.label}</dt>
                <dd>
                  <span className="font-display tabular text-7xl md:text-8xl">{r.value}</span>
                  <span className="ml-2 text-sm font-semibold uppercase tracking-[0.14em] text-primary">{r.unit}</span>
                  <p className="mt-6 text-sm text-muted-foreground">{r.label}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- 03 E-BOOKS ---------------- */}
      {ebooks.length > 0 && (
        <section className="pt-24 md:pt-32">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHead
              index="03"
              label="E-books"
              title="Prefer one program?"
              aside={
                <>
                  Buy a single program and keep it. The PDF download link arrives by email after checkout.
                  <span className="mt-6 block">
                    <TextLink href="/programs">All programs</TextLink>
                  </span>
                </>
              }
            />
            <div className="mt-16 grid grid-cols-2 gap-4 md:gap-8 lg:grid-cols-4">
              {ebooks.map((ebook) => (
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

      {/* ---------------- 04 COACHING ---------------- */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="folio border-t border-white/15 pt-6">
            <b>04</b> 1-on-1 coaching
          </p>
          <Link
            href="/coaching"
            className="group relative mt-10 grid border border-white/15 transition-colors hover:border-primary md:grid-cols-12"
          >
            <div className="p-6 md:col-span-8 md:p-12">
              <h3 className="font-display text-6xl md:text-8xl">
                Coached by <span className="text-primary">LBM.</span>
              </h3>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                A program built around your goals, level and schedule, in 3 phases of 4 weeks. Technique checks on
                video, progress reviews and direct contact with LBM.
              </p>
            </div>
            <div className="flex flex-col justify-between gap-10 border-t border-white/15 p-6 md:col-span-4 md:border-l md:border-t-0 md:p-12">
              <p>
                <span className="font-display tabular text-8xl text-primary">€150</span>
                <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">per phase</span>
              </p>
              <span className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em]">
                <span className="border-b border-primary pb-1">See how it works</span>
                <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ---------------- FINAL CTA ---------------- */}
      <section className="relative overflow-hidden bg-primary text-black">
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
          <h2 className="font-display text-[clamp(4rem,12vw,11rem)] md:col-span-12">
            Stop training
            <br />
            alone.
          </h2>
          <p className="max-w-md text-lg font-medium text-black/80 md:col-span-5">
            Join the LittleBeastM community on Skool: every program, weekly updates and people who keep you
            consistent.
          </p>
          <div className="flex items-end md:col-span-7 md:justify-end">
            <JoinButton size="lg" variant="ink">
              Join the community
            </JoinButton>
          </div>
        </div>
      </section>
    </>
  );
}
