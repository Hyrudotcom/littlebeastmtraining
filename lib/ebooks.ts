import { prisma } from '@/lib/prisma';

const ebookOrder = ['the-lbm-blueprint', 'elite-weighted-dips', 'handstand-press-program', 'lbm-nutrition'];

export async function getSortedEbooks() {
  const ebooks = await prisma.ebook.findMany();
  return ebooks.sort((a, b) => {
    const ai = ebookOrder.indexOf(a.slug);
    const bi = ebookOrder.indexOf(b.slug);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });
}
