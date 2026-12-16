import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { getSortedEbooks } from '@/lib/ebooks';
import EbookCard from '@/components/EbookCard';
import BundleCard from '@/components/BundleCard';
import PageHero from '@/components/PageHero';
import JoinButton from '@/components/JoinButton';

export const metadata: Metadata = pageMeta({
  title: 'E-book Training Programs',
  description:
    'Standalone LittleBeastM e-books: The LBM Blueprint, Elite Weighted Dips, Press to Handstand and LBM Nutrition. Instant PDF download, or get all four in the bundle.',
  path: '/programs',
});

export default async function ProgramsPage() {
  const sorted = await getSortedEbooks();

  return (
    <>
      <PageHero
        index="E-books" eyebrow="Standalone programs"
        title={
          <>
            Real programs. <span className="text-primary">Real results.</span>
          </>
        }
        intro="Standalone PDF programs you own forever, delivered by email right after checkout."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        {sorted.length === 0 ? (
          <p className="text-center text-muted-foreground">No programs available right now. Check back soon!</p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
              {sorted.map((ebook) => (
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
          </>
        )}

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border border-white/15 p-6 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="font-display text-5xl">Want every program?</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              The Skool membership includes 18 courses and programs, weekly updates and the community.
            </p>
          </div>
          <JoinButton size="lg" />
        </div>
      </section>
    </>
  );
}
