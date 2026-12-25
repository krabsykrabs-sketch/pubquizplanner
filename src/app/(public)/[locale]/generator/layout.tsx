import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  SOURCE_LOCALE,
  OG_LOCALE,
  localeAlternates,
  type Locale,
} from '@/config/locales';
import { socialImageMeta } from '@/lib/og';

// The generator page itself is a client component and cannot export metadata,
// so canonical/hreflang/title live in this pass-through layout. Without a
// canonical, Google files the locale variants under "duplicate without
// user-selected canonical" and skips them.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const tGen = await getTranslations({ locale, namespace: 'generator' });
  const social = socialImageMeta(locale, `${tGen('title')} | PubQuizPlanner`);
  return {
    title: `${tGen('title')} | PubQuizPlanner`,
    description: tGen('metaDescription'),
    alternates: {
      canonical: `/${locale}/generator`,
      languages: localeAlternates('/generator'),
    },
    openGraph: {
      title: `${tGen('title')} | PubQuizPlanner`,
      description: tGen('metaDescription'),
      url: `/${locale}/generator`,
      siteName: 'PubQuizPlanner',
      locale: OG_LOCALE[locale as Locale] ?? OG_LOCALE[SOURCE_LOCALE],
      type: 'website',
      images: social.images,
    },
    twitter: social.twitter,
  };
}

export default async function GeneratorLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return children;
}
