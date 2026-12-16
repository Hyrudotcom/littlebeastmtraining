import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const alt = 'Join the LBM community on Skool';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: 'Membership',
    title: 'Every program. [One community.]',
    subtitle: 'Ring muscle-ups, HSPU, mobility, hanging, breathwork, hybrid and nutrition, with weekly updates and direct feedback.',
    portrait: false,
  });
}
