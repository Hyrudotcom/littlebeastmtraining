import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const alt = 'LittleBeastM training programs';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: 'Programs',
    title: 'Structured paths. [Real progress.]',
    subtitle: 'Ring muscle-ups, mobility, hanging, breathwork, hybrid training and e-books.',
    portrait: false,
  });
}
