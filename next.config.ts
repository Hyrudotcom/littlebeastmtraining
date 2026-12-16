import type { NextConfig } from "next";

// Old video-library URLs now live in the workout library.
const videoLibraryRedirects: [string, string][] = [
  ['calisthenics', 'calisthenics'],
  ['weighted-dips', 'weighted'],
  ['handstands', 'handstands'],
  ['ring-training', 'skills'],
  ['mobility', 'mobility'],
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/video-library', destination: '/workouts', permanent: true },
      { source: '/video-library/tutorials', destination: '/knowledge', permanent: true },
      ...videoLibraryRedirects.map(([from, style]) => ({
        source: `/video-library/${from}`,
        destination: `/workouts?style=${style}`,
        permanent: true,
      })),
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'xsn5iscg5xc7r5w2.public.blob.vercel-storage.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
