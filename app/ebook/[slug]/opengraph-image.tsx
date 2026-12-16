import { renderOg, ogSize, ogContentType } from '@/lib/og';
import { prisma } from '@/lib/prisma';

export const alt = 'LittleBeastM e-book';
export const size = ogSize;
export const contentType = ogContentType;

export async function generateStaticParams() {
  const ebooks = await prisma.ebook.findMany({ select: { slug: true } });
  return ebooks.map((e) => ({ slug: e.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ebook = await prisma.ebook.findUnique({ where: { slug }, select: { title: true, price: true } });
  const price = ebook ? `$${(ebook.price / 100).toFixed(2).replace('.00', '')}` : '';
  return renderOg({
    eyebrow: 'E-book program',
    title: ebook ? `${ebook.title} [${price}]` : 'LBM [e-books]',
    subtitle: 'Instant PDF download. Or get every program in the LBM community on Skool.',
  });
}
