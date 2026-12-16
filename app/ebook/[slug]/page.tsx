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
          <div className="absolute -inset-6 rounded-[2.5rem] bg-primary/20 blur-3xl" />
          <Image
            src={ebook.coverImage}
            alt={ebook.title}
            width={500}
            height={667}
            className="relative w-full rounded-3xl border border-white/10 shadow-2xl"
            priority
          />
        </div>

        <div className="md:pt-6">
          <span className="eyebrow">E-book program</span>
          <h1 className="font-display mt-5 text-5xl md:text-7xl">{ebook.title}</h1>
          <p className="mt-4 text-muted-foreground">
            By <span className="text-foreground">{ebook.author}</span>
          </p>
          <p className="font-display mt-8 text-6xl text-primary">${formattedPrice}</p>
          <p className="mt-8 whitespace-pre-line leading-relaxed text-muted-foreground">{ebook.description}</p>
          <div className="mt-10">
            <BuyButton slug={ebook.slug} />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Instant PDF download link by email after checkout.</p>
        </div>
      </div>

      <div className="mt-24">
        <h2 className="font-display text-4xl md:text-5xl">What&apos;s inside</h2>
        <div className="mt-8 rounded-3xl border border-white/10 bg-[#0c0c0c] p-8 md:p-10">
          <pre className="whitespace-pre-wrap font-sans leading-relaxed text-muted-foreground">{ebook.tableOfContents}</pre>
        </div>
      </div>

      <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-primary/30 bg-gradient-to-r from-primary/15 to-transparent p-8 md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="font-display text-4xl">Train with the community</h2>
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
