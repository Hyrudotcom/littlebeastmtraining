import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const alt = 'LittleBeastM knowledge base';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: 'Knowledge base',
    title: 'Understand [why.]',
    subtitle: 'Technique breakdowns, progressions and tips from LittleBeastM.',
    portrait: false,
  });
}
