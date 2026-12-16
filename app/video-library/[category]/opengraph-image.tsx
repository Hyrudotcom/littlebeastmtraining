import { renderOg, ogSize, ogContentType } from '@/lib/og';
import { videoCategories } from '@/lib/videos';

export const alt = 'LittleBeastM training videos';
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return Object.keys(videoCategories).map((category) => ({ category }));
}

export default async function Image({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const info = videoCategories[category];
  return renderOg({
    eyebrow: 'Free video library',
    title: `[${info?.title ?? 'Training'}] videos.`,
    subtitle: info ? `${info.description}.` : undefined,
  });
}
