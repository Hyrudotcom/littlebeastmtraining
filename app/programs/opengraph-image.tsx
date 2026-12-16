import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const alt = 'LittleBeastM e-book training programs';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: 'E-books',
    title: 'Standalone [programs.]',
    subtitle: 'The LBM Blueprint, Elite Weighted Dips, Press to Handstand and LBM Nutrition. Instant PDF download.',
    portrait: false,
  });
}
