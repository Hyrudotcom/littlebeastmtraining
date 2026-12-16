import type { Metadata } from 'next';
import { SITE_NAME } from '@/lib/site';

interface PageMetaInput {
  /** Short page title; the layout template appends " | LBM Training". */
  title: string;
  description: string;
  /** Path of the page, e.g. "/membership". Used for the canonical URL. */
  path: string;
}

/** Title, description, canonical URL and share-card text for a public page. */
export function pageMeta({ title, description, path }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
    },
  };
}

/** For utility pages (checkout, downloads, admin) that should stay out of search. */
export const noIndex: Metadata = { robots: { index: false, follow: false } };
