import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const alt = 'LittleBeastM workout library';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: 'Workout library',
    title: 'Pick a session. [Train.]',
    subtitle: 'Calisthenics, handstands, weighted, skills, hybrid strength and mobility. Free to train along.',
    portrait: false,
  });
}
