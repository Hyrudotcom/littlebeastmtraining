import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { SITE_URL } from '@/lib/site';
import { videoCategories } from '@/lib/videos';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' = 'monthly') => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  let ebooks: { slug: string; updatedAt: Date }[] = [];
  try {
    ebooks = await prisma.ebook.findMany({ select: { slug: true, updatedAt: true } });
  } catch {
    // Keep the static pages in the sitemap even if the database is unreachable.
  }

  return [
    page('/', 1, 'weekly'),
    page('/membership', 0.9, 'weekly'),
    page('/programs', 0.8),
    page('/coaching', 0.7),
    page('/video-library', 0.7, 'weekly'),
    page('/about', 0.6),
    ...Object.keys(videoCategories).map((c) => page(`/video-library/${c}`, 0.5)),
    ...ebooks.map((e) => ({
      url: `${SITE_URL}/ebook/${e.slug}`,
      lastModified: e.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
