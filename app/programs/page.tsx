import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
import { getSortedEbooks } from '@/lib/ebooks';
import EbookCard from '@/components/EbookCard';
import BundleCard from '@/components/BundleCard';
import PageHero from '@/components/PageHero';
import JoinButton from '@/components/JoinButton';
import SectionHead from '@/components/SectionHead';
import { SKOOL_URL, courseStatusLabel, skoolCourses } from '@/lib/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = pageMeta({
  title: 'Training Programs',
  description:
    'LittleBeastM training programs: Ring Muscle-up Mastery, mobility, thoracic spine, hanging, breathwork, hybrid training and more in the LBM community, plus standalone e-books with instant PDF download.',
  path: '/programs',
});

const open = skoolCourses.filter((c) => c.status === 'live' || c.status === 'weekly' || c.status === 'building');
const upcoming = skoolCourses.filter((c) => !open.includes(c));

/** Extra structure facts the classroom states for a course. */
const structure: Record<string, string> = {
  'Ring Muscle-up Mastery': '4 phases of 3–5 weeks',
};

export default async function ProgramsPage() {
  const ebooks = await getSortedEbooks();

  return (
    <>
      <PageHero
        index="Programs"
        eyebrow="Training programs"
        title={
          <>
            Structured paths. <span className="text-primary">Real progress.</span>
          </>
        }
        intro="Step-by-step programs for skills, strength and mobility. Every course below is included in the LBM community, or buy a single e-book and keep it."
      />

      {/* ---------- 01 In the membership ---------- */}
      <section className="mx-auto max-w-7xl px-5 pt-16 md:px-8 md:pt-24">
        <SectionHead
          index="01"
          label="Included in the membership"
          title="Train every program."
          aside={`${open.length} programs in the classroom today, ${upcoming.length} more on the way. One membership unlocks all of them.`}
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {open.map((c) => (
            <li key={c.title}>
              <a href={SKOOL_URL} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="bg-grid relative flex aspect-[4/3] flex-col justify-between overflow-hidden border border-white/15 bg-card p-6 transition-colors group-hover:border-primary">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary">{c.tag}</p>
                  <h3 className="font-display text-3xl transition-colors group-hover:text-primary">{c.title}</h3>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <p className="text-sm font-semibold">{structure[c.title] ?? courseStatusLabel[c.status]}</p>
                  <span className="flex shrink-0 items-center gap-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors group-hover:text-primary">
                    Members <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 border-t border-white/15 pt-6">
          <p className="folio">
            <b>Next</b> Coming to the classroom
          </p>
          <ul className="mt-6 grid border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {upcoming.map((c) => (
              <li key={c.title} className="border-b border-r border-white/15 p-5">
                <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-foreground/45">
                  <span className="size-2 border border-foreground/45" />
                  {courseStatusLabel[c.status]}
                </p>
                <p className={cn('mt-3 font-semibold text-foreground/80')}>{c.title}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <JoinButton size="lg">Unlock every program</JoinButton>
        </div>
      </section>

      {/* ---------- 02 E-books ---------- */}
      {ebooks.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <SectionHead
            index="02"
            label="E-books"
            title="Own a single program."
            aside="Standalone PDF programs you keep forever. The download link arrives by email right after checkout."
          />
          <div className="mt-14 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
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
        </section>
      )}
    </>
  );
}
