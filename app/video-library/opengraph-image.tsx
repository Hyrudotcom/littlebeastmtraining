import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const alt = 'Free LittleBeastM training videos';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: 'Free video library',
    title: 'Watch. Learn. [Train.]',
    subtitle: 'Calisthenics, weighted dips, handstands, rings, mobility and tutorials, sorted by topic.',
    portrait: false,
  });
}
