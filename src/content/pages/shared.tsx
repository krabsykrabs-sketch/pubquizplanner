// Shared building blocks for the static info pages (credits, impressum,
// datenschutz, ueber-uns). Their copy lives in one file per page in this folder,
// keyed by locale (`Record<Locale, …>`, so a missing locale is a compile
// error). German is the source; every other locale is a translation.
//
// Kept out of src/i18n/*.json on purpose: these are long-form texts with inline
// links and markup, not UI strings.
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  OG_LOCALE,
  SOURCE_LOCALE,
  isLocale,
  localeAlternates,
  type Locale,
} from '@/config/locales';
import { socialImageMeta } from '@/lib/og';

/** Operator details — identical in every language, never translate. */
export const OPERATOR = {
  name: 'Jan Ahrens',
  street: 'C/Gombau 14 3-2',
  city: 'Barcelona',
  email: 'krabsykrabs@gmail.com',
} as const;

/** Route param → Locale (layout already 404s unknown locales; this is a guard). */
export function pageLocale(locale: string): Locale {
  return isLocale(locale) ? locale : SOURCE_LOCALE;
}

/** BCP 47 tag for number formatting per locale. */
export const INTL_TAG: Record<Locale, string> = {
  de: 'de-DE',
  nl: 'nl-NL',
  pl: 'pl-PL',
  sv: 'sv-SE',
  fr: 'fr-FR',
  es: 'es-ES',
  pt: 'pt-PT',
};

/**
 * Metadata for a static page that exists, translated, in every locale.
 * `path` is the part after the locale segment ('/impressum'). The canonical is
 * self-referencing; hreflang comes from `localeAlternates`, which keeps the
 * GOOGLE_INDEXED_LOCALES rules (robots/noindex is inherited from the layout).
 */
export function staticPageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string
): Metadata {
  const url = `/${locale}${path}`;
  const social = socialImageMeta(locale, title);
  return {
    title,
    description,
    alternates: { canonical: url, languages: localeAlternates(path) },
    openGraph: {
      title,
      description,
      url,
      siteName: 'PubQuizPlanner',
      locale: OG_LOCALE[locale] ?? OG_LOCALE[SOURCE_LOCALE],
      type: 'website',
      images: social.images,
    },
    twitter: social.twitter,
  };
}

export const linkCls =
  'text-[var(--link)] underline transition-colors hover:text-[var(--link-hover)]';
export const ulCls = 'list-disc list-inside space-y-1';

/** External link (new tab). */
export function Ext({
  href,
  rel = 'noopener noreferrer',
  children,
}: {
  href: string;
  rel?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel={rel} className={linkCls}>
      {children}
    </a>
  );
}

/** Internal link. */
export function In({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={linkCls}>
      {children}
    </Link>
  );
}

/** Emphasis in the page's strong text colour. */
export function B({ children }: { children: ReactNode }) {
  return <strong className="text-[var(--text-strong)]">{children}</strong>;
}

const BACK_HOME: Record<Locale, string> = {
  de: 'Zurück zur Startseite',
  nl: 'Terug naar de homepage',
  pl: 'Powrót do strony głównej',
  sv: 'Tillbaka till startsidan',
  fr: 'Retour à l’accueil',
  es: 'Volver a la página de inicio',
  pt: 'Voltar à página inicial',
};

export function BackHome({ locale }: { locale: Locale }) {
  return (
    <Link
      href={`/${locale}`}
      className="inline-flex items-center gap-[7px] text-sm font-semibold text-[var(--link)] no-underline transition-colors hover:text-[var(--link-hover)]"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden />
      {BACK_HOME[locale]}
    </Link>
  );
}

// "Only the German version is legally binding" — shown above translated legal
// texts (impressum, datenschutz). `germanHref` is the /de/... page.
const BINDING_NOTE: Record<Exclude<Locale, 'de'>, (germanLink: (label: string) => ReactNode) => ReactNode> = {
  nl: (a) => (
    <>
      Dit is een vertaling, uitsluitend ter informatie. Alleen de {a('Duitse versie')} is
      juridisch bindend.
    </>
  ),
  pl: (a) => (
    <>
      To tłumaczenie ma charakter wyłącznie informacyjny. Moc prawną ma jedynie{' '}
      {a('wersja niemiecka')}.
    </>
  ),
  sv: (a) => (
    <>
      Detta är en översättning i informationssyfte. Endast den {a('tyska versionen')} är
      juridiskt bindande.
    </>
  ),
  fr: (a) => (
    <>
      Ceci est une traduction fournie à titre purement informatif. Seule la{' '}
      {a('version allemande')} fait foi.
    </>
  ),
  es: (a) => (
    <>
      Esta traducción tiene carácter meramente informativo. Solo la {a('versión en alemán')} es
      jurídicamente vinculante.
    </>
  ),
  pt: (a) => (
    <>
      Esta tradução tem caráter meramente informativo. Apenas a {a('versão alemã')} é
      juridicamente vinculativa.
    </>
  ),
};

export function GermanBindingNote({ locale, germanHref }: { locale: Locale; germanHref: string }) {
  if (locale === SOURCE_LOCALE) return null;
  return (
    <p
      className="mb-8 rounded-ds-lg border border-[var(--border-subtle)] bg-[var(--bg-sunken)] p-4 text-sm leading-relaxed text-[var(--text-body)]"
    >
      {BINDING_NOTE[locale as Exclude<Locale, 'de'>]((label) => (
        <Link href={germanHref} hrefLang={SOURCE_LOCALE} className={linkCls}>
          {label}
        </Link>
      ))}
    </p>
  );
}
