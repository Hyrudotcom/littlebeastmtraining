import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import BuyButton from './BuyButton';
import JoinButton from '@/components/JoinButton';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function EbookPage({ params }: Props) {
  const { slug } = await params;

  const ebook = await prisma.ebook.findUnique({
    where: { slug },
  });

  if (!ebook) {
    notFound();
  }

  const formattedPrice = (ebook.price / 100).toFixed(2);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-8 md:pt-40">
      <div className="grid items-start gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <div className="relative">
          <Image
            src={ebook.coverImage}
            alt={ebook.title}
            width={500}
            height={667}
            className="relative w-full border border-white/15"
            priority
          />
        </div>

        <div className="md:pt-6">
          <p className="folio"><b>E-book</b> Standalone program</p>
          <h1 className="font-display mt-5 text-5xl md:text-7xl">{ebook.title}</h1>
          <p className="mt-4 text-muted-foreground">
            By <span className="text-foreground">{ebook.author}</span>
          </p>
          <p className="font-display tabular mt-8 text-8xl text-primary">${formattedPrice.replace('.00', '')}</p>
          <p className="mt-8 whitespace-pre-line leading-relaxed text-muted-foreground">{ebook.description}</p>
          <div className="mt-10">
            <BuyButton slug={ebook.slug} />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Instant PDF download link by email after checkout.</p>
        </div>
      </div>

      <div className="mt-24">
        <h2 className="font-display text-5xl md:text-6xl">What&apos;s inside</h2>
        <div className="mt-8 border border-white/15 p-6 md:p-10">
          <pre className="whitespace-pre-wrap font-sans leading-relaxed text-muted-foreground">{ebook.tableOfContents}</pre>
        </div>
      </div>

      <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-primary p-6 md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="font-display text-5xl">Train with the community</h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Get every LBM program, weekly updates and direct feedback in the Skool membership.
          </p>
        </div>
        <JoinButton size="lg" />
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const ebooks = await prisma.ebook.findMany({
    select: { slug: true },
  });

  return ebooks.map((ebook) => ({
    slug: ebook.slug,
  }));
}
