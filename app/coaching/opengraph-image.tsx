import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const alt = 'Online 1-on-1 coaching with LittleBeastM';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: '1-on-1 coaching',
    title: 'Coached by [LittleBeastM.]',
    subtitle: 'A 3-month program in 3 phases, built around your goals, level and schedule.',
    portrait: false,
  });
}
