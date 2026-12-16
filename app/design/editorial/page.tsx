import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Instrument_Serif } from 'next/font/google';
import { ArrowUpRight } from 'lucide-react';
import { getSortedEbooks } from '@/lib/ebooks';
import { courseStatusLabel, skoolCourses, SKOOL_URL, YOUTUBE_URL, INSTAGRAM_URL } from '@/lib/site';

// Design option B: clean, light, editorial. Prototype for choosing a direction.
const serif = Instrument_Serif({ weight: '400', style: ['normal', 'italic'], subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = { title: 'Option B · Editorial | LBM Training', robots: { index: false } };


function Join({ children = 'Join the community', dark = true }: { children?: React.ReactNode; dark?: boolean }) {
  return (
    <a
      href={SKOOL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex h-12 items-center gap-3 rounded-full pl-6 pr-2 text-sm font-medium transition-colors ${
        dark ? 'bg-[#141210] text-[#f3efe7] hover:bg-[#2a2622]' : 'bg-[#f3efe7] text-[#141210] hover:bg-white'
      }`}
    >
      {children}
      <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#e2552b] text-white transition-transform group-hover:rotate-45">
        <ArrowUpRight className="size-4" />
      </span>
    </a>
  );
}

export default async function EditorialHome() {
  const ebooks = await getSortedEbooks();
  const live = skoolCourses.filter((c) => c.status === 'live' || c.status === 'weekly');

  return (
    <div className={`${serif.variable} min-h-screen bg-[#f3efe7] text-[#141210] selection:bg-[#e2552b] selection:text-white`}>
      <style>{`.serif{font-family:var(--font-serif),Georgia,serif;font-weight:400;letter-spacing:-0.02em}`}</style>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f3efe7]/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <Link href="/design/editorial" className="flex items-center gap-3">
            <Image src="/images/lbm-figure.png" alt="" width={70} height={26} className="w-12 invert" />
            <span className="text-sm font-semibold tracking-[0.2em]">LBM TRAINING</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-black/60 md:flex">
            <a href="#community" className="hover:text-black">Community</a>
            <a href="#courses" className="hover:text-black">Courses</a>
            <a href="#programs" className="hover:text-black">E-books</a>
            <Link href="/coaching" className="hover:text-black">Coaching</Link>
            <Link href="/about" className="hover:text-black">About</Link>
          </nav>
          <Join>Join</Join>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-14 md:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-20">
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-black/50">The LittleBeastM community · on Skool</p>
            <h1 className="serif mt-8 text-[clamp(3.6rem,8.5vw,8rem)] leading-[0.92]">
              Strength is a <em className="text-[#e2552b]">practice.</em> Come train with us.
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-black/65">
              {skoolCourses.length} courses from ring muscle-ups to mobility, weekly hybrid programming and a community
              that keeps you honest. Coached by LittleBeastM.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Join />
              <a href="#courses" className="text-sm font-medium underline decoration-black/30 underline-offset-4 hover:decoration-black">
                Browse the classroom
              </a>
            </div>
          </div>
          <dl className="mt-16 grid grid-cols-3 border-t border-black/15 pt-6">
            {[
              ['90kg', 'weighted pull-ups'],
              ['110kg', 'dips for 3 reps'],
              ['10×', '90° push-ups, one set'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="serif text-4xl md:text-5xl">{v}</dt>
                <dd className="mt-1 text-sm text-black/55">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-black">
            <Image src="/images/lbm-hero.jpg" alt="LittleBeastM" fill priority sizes="(max-width:1024px) 100vw, 45vw" className="object-cover" />
          </div>
          <figcaption className="mt-3 flex justify-between text-xs uppercase tracking-[0.2em] text-black/50">
            <span>LittleBeastM</span>
            <span>Coach · Athlete · &ldquo;Sensei&rdquo;</span>
          </figcaption>
          <div className="absolute -left-6 top-10 hidden rotate-[-4deg] rounded-full bg-[#e2552b] px-5 py-2 text-sm font-medium text-white shadow-lg lg:block">
            {live.length} programs open now
          </div>
        </figure>
      </section>

      {/* Community */}
      <section id="community" className="bg-[#141210] py-24 text-[#f3efe7] md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="text-xs uppercase tracking-[0.25em] text-white/50">What membership gets you</p>
          <h2 className="serif mt-6 max-w-4xl text-5xl leading-[1] md:text-7xl">
            One place for <em className="text-[#ff7a4f]">everything</em> I teach, and the people who train it.
          </h2>
          <div className="mt-16 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-4">
            {[
              ['Classroom', `${skoolCourses.length} courses and programs, every exercise on video.`],
              ['Community', 'Share your sets, ask questions, get answers from LBM.'],
              ['Calendar', 'Community events and new drops, all in one calendar.'],
              ['Leaderboards', 'Show up, contribute, climb. Consistency gets rewarded.'],
            ].map(([t, b], i) => (
              <div key={t} className="bg-[#141210] p-8">
                <span className="text-xs text-white/40">0{i + 1}</span>
                <h3 className="serif mt-8 text-3xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses: table of contents */}
      <section id="courses" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs uppercase tracking-[0.25em] text-black/50">The classroom</p>
            <h2 className="serif mt-6 text-6xl leading-[0.95] md:text-7xl">
              Contents<span className="text-[#e2552b]">.</span>
            </h2>
            <p className="mt-6 max-w-sm text-black/60">
              What is inside today and what is being built next. Members get every new course the day it drops.
            </p>
            <div className="mt-8">
              <Join />
            </div>
          </div>
          <ol className="border-t border-black/15">
            {skoolCourses.map((c, i) => (
              <li key={c.title} className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-b border-black/15 py-5">
                <span className="serif text-2xl text-black/35">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="serif text-2xl transition-colors group-hover:text-[#e2552b] md:text-3xl">{c.title}</h3>
                  <p className="mt-1 max-w-xl text-sm text-black/55">{c.description}</p>
                </div>
                <span
                  className={`whitespace-nowrap text-xs uppercase tracking-[0.15em] ${
                    c.status === 'live' || c.status === 'weekly' ? 'text-[#e2552b]' : 'text-black/40'
                  }`}
                >
                  {courseStatusLabel[c.status]}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quote */}
      <section className="border-y border-black/15 bg-[#ebe5da] py-24">
        <blockquote className="serif mx-auto max-w-5xl px-5 text-center text-4xl leading-tight md:text-6xl">
          &ldquo;If I can do it, with my help, <em className="text-[#e2552b]">you shall do it.</em>&rdquo;
        </blockquote>
        <p className="mt-6 text-center text-sm uppercase tracking-[0.2em] text-black/50">LittleBeastM</p>
      </section>

      {/* E-books */}
      {ebooks.length > 0 && (
        <section id="programs" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="serif text-5xl md:text-6xl">
              Or start with an <em>e-book</em>
            </h2>
            <Link href="/programs" className="text-sm font-medium underline underline-offset-4">All programs &amp; bundle</Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {ebooks.map((e) => (
              <Link key={e.id} href={`/ebook/${e.slug}`} className="group">
                <div className="relative aspect-[3/4] overflow-hidden bg-black/5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.4)]">
                  <Image src={e.coverImage} alt={e.title} fill sizes="25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="font-medium">{e.title}</h3>
                  <span className="serif text-xl">${(e.price / 100).toFixed(0)}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-5 pb-24 md:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[4px] bg-[#e2552b] p-10 text-white md:grid-cols-[1.5fr_1fr] md:p-16">
          <h2 className="serif text-5xl leading-[0.95] md:text-7xl">
            Stop training <em>alone.</em>
          </h2>
          <div>
            <p className="text-white/85">Every LBM program, weekly updates and a crew that keeps you consistent.</p>
            <div className="mt-6">
              <Join dark>Join on Skool</Join>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-black/55 md:px-8">
          <span>&copy; {new Date().getFullYear()} Little Beast M Training</span>
          <div className="flex gap-6">
            <a href={YOUTUBE_URL} className="hover:text-black">YouTube</a>
            <a href={INSTAGRAM_URL} className="hover:text-black">Instagram</a>
            <a href={SKOOL_URL} className="hover:text-black">Skool</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
