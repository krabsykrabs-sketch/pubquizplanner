import { defineRouting } from 'next-intl/routing';
import { LOCALES, DEFAULT_LOCALE } from '@/config/locales';

export const routing = defineRouting({
  locales: [...LOCALES],
  defaultLocale: DEFAULT_LOCALE,
  // No NEXT_LOCALE cookie: the Impressum and Datenschutz promise a cookie-free
  // site. Locale comes from the URL; "/" falls back to Accept-Language.
  localeCookie: false,
});
