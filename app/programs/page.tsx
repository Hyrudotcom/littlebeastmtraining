import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import EbookCard from '@/components/EbookCard';
import BundleCard from '@/components/BundleCard';
import PageHero from '@/components/PageHero';
import JoinButton from '@/components/JoinButton';

export const metadata: Metadata = {
  title: 'E-book Programs | Little Beast M Training',
};

const ebookOrder = ['the-lbm-blueprint', 'elite-weighted-dips', 'handstand-press-program', 'lbm-nutrition'];

export default async function ProgramsPage() {
  const ebooks = await prisma.ebook.findMany();
  const sorted = ebooks.sort((a, b) => {
    const ai = ebookOrder.indexOf(a.slug);
    const bi = ebookOrder.indexOf(b.slug);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });

  return (
    <>
      <PageHero
        eyebrow="E-book programs"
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

        <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="font-display text-4xl">Want every program?</h2>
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
