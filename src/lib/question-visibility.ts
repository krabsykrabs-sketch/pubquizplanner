import { SOURCE_LOCALE } from '@/config/locales';

// questions.locales is a per-question allow-list (text[]; NULL = every
// locale, see scripts/migrate-add-locales.ts). Other locales honour it through
// the translation step: translate-questions.mjs never serves an excluded
// question as 'machine'/'reviewed'. The source locale reads questions.* directly,
// so its public queries add this predicate — otherwise a Dutch-only question
// ({nl}) would show up on German pages, counts and generated quizzes.
// Admin queries deliberately don't use it: review must see everything.

/** SQL predicate: question `alias` may appear on the source-locale site. */
export function inSourceLocale(alias = 'q'): string {
  return `(${alias}.locales IS NULL OR '${SOURCE_LOCALE}' = ANY(${alias}.locales))`;
}
