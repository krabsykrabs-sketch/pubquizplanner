import type { Metadata } from 'next';

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * The share image for a page, served by src/app/(public)/[locale]/og-image.
 * Pass the result's `images` into `openGraph` and spread `twitter` into the
 * metadata: a page-level `openGraph` replaces the layout's, so every page that
 * sets one must name the image itself.
 */
export function socialImageMeta(locale: string, alt: string) {
  const images = [{ url: `/${locale}/og-image`, ...OG_SIZE, alt, type: 'image/png' }];
  const twitter: Metadata['twitter'] = { card: 'summary_large_image', images };
  return { images, twitter };
}
