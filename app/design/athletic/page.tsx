import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Big_Shoulders, JetBrains_Mono } from 'next/font/google';
import { ArrowRight } from 'lucide-react';
import { getSortedEbooks } from '@/lib/ebooks';
import { courseStatusLabel, skoolCourses, SKOOL_URL, YOUTUBE_URL, INSTAGRAM_URL } from '@/lib/site';

// Design option C: raw, athletic, scoreboard energy. Prototype for choosing a direction.
const display = Big_Shoulders({ weight: ['800', '900'], subsets: ['latin'], variable: '--font-sb' });
const mono = JetBrains_Mono({ weight: ['400', '600'], subsets: ['latin'], variable: '--font-jb' });

export const metadata: Metadata = { title: 'Option C · Athletic | LBM Training', robots: { index: false } };

function Join({ children = 'Join the team', big = false }: { children?: React.ReactNode; big?: boolean }) {
  return (
    <a
      href={SKOOL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`mono group inline-flex items-center gap-3 bg-[#c8ff2e] font-semibold uppercase text-black transition-all hover:bg-white ${
        big ? 'h-16 px-8 text-base' : 'h-11 px-5 text-xs'
      } [clip-path:polygon(0_0,100%_0,calc(100%-14px)_100%,0_100%)] pr-8`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

export default async function AthleticHome() {
  const ebooks = await getSortedEbooks();

  return (
    <div className={`${display.variable} ${mono.variable} min-h-screen bg-[#0b0b0b] text-white selection:bg-[#c8ff2e] selection:text-black`}>
      <style>{`.d{font-family:var(--font-sb),Impact,sans-serif;font-weight:900;text-transform:uppercase;line-height:.85;letter-spacing:-.01em}.mono{font-family:var(--font-jb),monospace}`}</style>

      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-40 mix-blend-normal">
        <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between border-b border-white/10 bg-[#0b0b0b]/80 px-5 backdrop-blur md:px-8">
          <Link href="/design/athletic" className="d text-3xl">
            LBM<span className="text-[#c8ff2e]">/</span>
          </Link>
          <nav className="mono hidden gap-8 text-xs uppercase text-white/60 md:flex">
            <a href="#classroom" className="hover:text-[#c8ff2e]">[01] Classroom</a>
            <a href="#coach" className="hover:text-[#c8ff2e]">[02] Coach</a>
            <a href="#programs" className="hover:text-[#c8ff2e]">[03] E-books</a>
            <Link href="/coaching" className="hover:text-[#c8ff2e]">[04] Coaching</Link>
          </nav>
          <Join>Join</Join>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-16">
        <Image src="/images/lbm-hero.jpg" alt="LittleBeastM" fill priority sizes="100vw" className="object-cover object-[50%_20%] opacity-55 contrast-125" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-[90rem] px-5 pb-10 md:px-8">
          <p className="mono text-xs uppercase text-[#c8ff2e]">● Enrolment open · LBM community on Skool</p>
          <h1 className="d mt-4 text-[clamp(5rem,17vw,17rem)]">
            No weak
            <br />
            <span className="text-[#c8ff2e]">links.</span>
          </h1>
          <div className="mt-8 flex flex-col justify-between gap-8 border-t border-white/20 pt-8 md:flex-row md:items-end">
            <p className="max-w-md text-lg text-white/75">
              Calisthenics, rings, handstands, mobility and hybrid strength. {skoolCourses.length} courses and a
              team that trains with you.
            </p>
            <Join big>Join the team</Join>
          </div>
        </div>
      </section>

      {/* Scoreboard */}
      <section className="border-y border-white/10 bg-[#111]">
        <div className="mx-auto grid max-w-[90rem] grid-cols-2 md:grid-cols-4">
          {[
            ['90', 'KG', 'Weighted pull-up'],
            ['110', 'KG×3', 'Weighted dips'],
            ['10', 'REPS', '90° push-ups · HW record'],
            [String(skoolCourses.length), 'COURSES', 'In the classroom'],
          ].map(([v, u, l], i) => (
            <div key={l} className={`px-5 py-8 md:px-8 ${i ? 'border-l border-white/10' : ''}`}>
              <p className="mono text-[0.7rem] uppercase text-white/40">{l}</p>
              <p className="d mt-2 text-7xl md:text-8xl">
                {v}
                <span className="ml-2 text-2xl text-[#c8ff2e] md:text-3xl">{u}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Classroom */}
      <section id="classroom" className="mx-auto max-w-[90rem] px-5 py-24 md:px-8 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mono text-xs uppercase text-[#c8ff2e]">[01] The classroom</p>
            <h2 className="d mt-4 text-7xl md:text-9xl">Pick your <span className="text-[#c8ff2e]">mission.</span></h2>
          </div>
          <p className="max-w-sm text-white/60">Every course starts at 0%. Members track progress inside Skool, one session at a time.</p>
        </div>
        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skoolCourses.map((c, i) => {
            const open = c.status === 'live' || c.status === 'weekly';
            return (
              <article
                key={c.title}
                className={`group relative flex flex-col border p-6 transition-colors ${
                  open ? 'border-white/15 bg-[#121212] hover:border-[#c8ff2e]' : 'border-dashed border-white/10 bg-transparent'
                }`}
              >
                <div className="mono flex justify-between text-[0.7rem] uppercase">
                  <span className="text-white/40">#{String(i + 1).padStart(2, '0')} · {c.tag}</span>
                  <span className={open ? 'text-[#c8ff2e]' : 'text-white/35'}>{courseStatusLabel[c.status]}</span>
                </div>
                <h3 className={`d mt-6 text-4xl ${open ? '' : 'text-white/45'}`}>{c.title}</h3>
                <p className={`mt-3 text-sm ${open ? 'text-white/60' : 'text-white/35'}`}>{c.description}</p>
                <div className="mt-auto pt-6">
                  <div className="h-1.5 bg-white/10">
                    <div className="h-full w-0 bg-[#c8ff2e] transition-all duration-700 group-hover:w-1/3" />
                  </div>
                  <p className="mono mt-2 text-[0.7rem] text-white/40">0% · your progress</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-12">
          <Join big>Start at 0%. Join now</Join>
        </div>
      </section>

      {/* Coach */}
      <section id="coach" className="relative overflow-hidden bg-[#c8ff2e] text-black">
        <div className="mx-auto grid max-w-[90rem] items-center gap-10 px-5 py-24 md:grid-cols-2 md:px-8">
          <div>
            <p className="mono text-xs uppercase">[02] Your coach</p>
            <h2 className="d mt-4 text-7xl md:text-9xl">The Sensei.</h2>
            <p className="mt-6 max-w-lg text-lg text-black/75">
              First international and youngest Bar-Barian at 17. Co-author of Bodyweight Evolution. Now training
              hybrid: calisthenics, weightlifting, handbalancing, conditioning and mobility.
            </p>
            <Link href="/about" className="mono mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase underline underline-offset-4">
              Full story <ArrowRight className="size-4" />
            </Link>
          </div>
          <p className="d text-right text-[clamp(4rem,10vw,9rem)] text-black/90">
            &ldquo;If I can do it, you shall do it.&rdquo;
          </p>
        </div>
      </section>

      {/* E-books */}
      {ebooks.length > 0 && (
        <section id="programs" className="mx-auto max-w-[90rem] px-5 py-24 md:px-8 md:py-32">
          <p className="mono text-xs uppercase text-[#c8ff2e]">[03] Standalone e-books</p>
          <h2 className="d mt-4 text-6xl md:text-8xl">Own the program.</h2>
          <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {ebooks.map((e) => (
              <Link key={e.id} href={`/ebook/${e.slug}`} className="group border border-white/10 bg-[#121212] p-3 hover:border-[#c8ff2e]">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image src={e.coverImage} alt={e.title} fill sizes="25vw" className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0" />
                </div>
                <div className="mono mt-3 flex justify-between text-xs uppercase">
                  <span className="truncate pr-2">{e.title}</span>
                  <span className="text-[#c8ff2e]">${(e.price / 100).toFixed(0)}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-[90rem] px-5 py-24 text-center md:px-8">
          <h2 className="d text-[clamp(4rem,13vw,12rem)]">
            Train <span className="text-[#c8ff2e]">together.</span>
          </h2>
          <div className="mt-10 flex justify-center">
            <Join big>Join the LBM community</Join>
          </div>
        </div>
      </section>

      <footer className="mono border-t border-white/10 text-xs uppercase text-white/45">
        <div className="mx-auto flex max-w-[90rem] flex-wrap justify-between gap-4 px-5 py-8 md:px-8">
          <span>&copy; {new Date().getFullYear()} Little Beast M Training</span>
          <div className="flex gap-6">
            <a href={YOUTUBE_URL} className="hover:text-[#c8ff2e]">YouTube</a>
            <a href={INSTAGRAM_URL} className="hover:text-[#c8ff2e]">Instagram</a>
            <a href={SKOOL_URL} className="hover:text-[#c8ff2e]">Skool</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
