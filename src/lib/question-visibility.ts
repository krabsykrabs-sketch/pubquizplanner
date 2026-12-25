import { SOURCE_LOCALE } from '@/config/locales';

// questions.locales is a per-question allow-list (text[]; NULL = every
// locale, see scripts/migrate-add-locales.ts). Other locales honour it through
// the translation step: translate-questions.mjs never serves an excluded
// question as 'machine'/'reviewed'. The source locale reads questions.* directly,
// so its public queries add this predicate — otherwise a Dutch-only question
// ({nl}) would show up on German pages, counts and generated quizzes.
// Admin queries deliberately don't use it: review must see everything.

/** The only `questions` columns public pages and APIs may read. Never SELECT q.*
 *  there: the rows go to the browser, and the table also holds internal data
 *  (review comments, fact-check notes, usage counters). Matches PublicQuestion. */
export const PUBLIC_QUESTION_META = 'q.id, q.category_id, q.question_type';
/** German text comes straight from the source columns ... */
export const PUBLIC_QUESTION_DE = `${PUBLIC_QUESTION_META}, q.text_de, q.answer_de, q.fun_fact_de`;
/** ... other locales alias the translation `t` onto the same names. */
export const PUBLIC_QUESTION_TRANSLATED = `${PUBLIC_QUESTION_META}, t.text AS text_de, t.answer AS answer_de, t.fun_fact AS fun_fact_de`;

/** SQL predicate: question `alias` may appear on the source-locale site. */
export function inSourceLocale(alias = 'q'): string {
  return `(${alias}.locales IS NULL OR '${SOURCE_LOCALE}' = ANY(${alias}.locales))`;
}
