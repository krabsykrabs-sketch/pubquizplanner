import '../../globals.css';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import TrackPageview from '@/components/TrackPageview';
import { isGoogleIndexed, isLocale } from '@/config/locales';
import { isFestiveSeason } from '@/lib/festive';
import { fontVariables } from '@/lib/fonts';
import { JsonLd, organizationSchema, websiteSchema } from '@/lib/structured-data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    metadataBase: new URL('https://pubquizplanner.com'),
    title: t('title'),
    description: t('description'),
    // Inherited by every page in this locale (none override `robots`).
    // Google-only noindex — see GOOGLE_INDEXED_LOCALES for why.
    ...(!isGoogleIndexed(locale) && {
      robots: { index: true, follow: true, googleBot: { index: false, follow: true } },
    }),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  // The locale comes from the [locale] segment, never from next-intl's request
  // header: localized question URLs (/nl/vragen/...) are rewritten by our own
  // middleware branch, which bypasses next-intl's middleware, so that header is
  // missing there and next-intl would silently fall back to German.
  setRequestLocale(locale);
  const messages = await getMessages({ locale });
  const festive = isFestiveSeason();

  return (
    <html lang={locale} className={fontVariables}>
      <body className="antialiased min-h-screen flex flex-col">
        {/* Site-wide entities — emitted on every public page */}
        <JsonLd data={[organizationSchema(), websiteSchema(locale)]} />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <TrackPageview />
          <SiteHeader locale={locale} festive={festive} />
          <div className="flex-1">{children}</div>
          <SiteFooter locale={locale} festive={festive} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
