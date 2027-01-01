import { query } from './db';
import type { PublicQuestion } from '@/types/quiz';
import { SOURCE_LOCALE } from '@/config/locales';
import {
  inSourceLocale,
  PUBLIC_QUESTION_DE,
  PUBLIC_QUESTION_TRANSLATED,
} from './question-visibility';

// German serves the source columns directly. For other locales the translated
// content is aliased onto the *_de fields so all downstream code stays
// locale-agnostic.

// categoryId <= 0 means "Gemischt": draw from all categories.
export async function fetchQuestionsForRound(
  categoryId: number,
  count: number,
  excludeIds: number[],
  locale: string = SOURCE_LOCALE
): Promise<PublicQuestion[]> {
  const translated = locale !== SOURCE_LOCALE;
  const conditions: string[] = [`q.status = 'approved'`];
  const params: unknown[] = [count];
  let paramIndex = 2;

  let joinClause = '';
  let selectClause = PUBLIC_QUESTION_DE;
  if (!translated) {
    // Per-question allow-list; other locales filter via the translation join.
    conditions.push(inSourceLocale());
  }
  if (translated) {
    joinClause = `JOIN question_translations t
      ON t.question_id = q.id AND t.locale = $${paramIndex++} AND t.status IN ('machine', 'reviewed')`;
    params.push(locale);
    selectClause = PUBLIC_QUESTION_TRANSLATED;
  }

  if (categoryId > 0) {
    conditions.push(`q.category_id = $${paramIndex++}`);
    params.push(categoryId);
  }

  if (excludeIds.length > 0) {
    const placeholders = excludeIds.map(() => `$${paramIndex++}`).join(', ');
    conditions.push(`q.id NOT IN (${placeholders})`);
    params.push(...excludeIds);
  }

  const rows = await query<PublicQuestion>(
    `SELECT ${selectClause} FROM questions q
     ${joinClause}
     WHERE ${conditions.join(' AND ')}
     ORDER BY q.times_served / 5 ASC, RANDOM()
     LIMIT $1`,
    params
  );

  // Rotate the pool in coarse buckets of 5 serves: usage still spreads across
  // the whole inventory long-term, but within a bucket selection is uniformly
  // random — so a freshly imported batch (times_served = 0) blends in with
  // everything under 5 serves instead of flooding every new quiz until it
  // catches up (integer division; times_served is an int column).
  if (rows.length > 0) {
    await query(
      'UPDATE questions SET times_served = times_served + 1 WHERE id = ANY($1)',
      [rows.map((r) => r.id)]
    ).catch(() => {});
  }

  return rows;
}

/** Every question of a category a visitor can pick from — the same set, in the
 *  same order, as the public category page. Doesn't touch times_served. */
export async function fetchCategoryQuestions(
  categoryId: number,
  locale: string = SOURCE_LOCALE
): Promise<PublicQuestion[]> {
  if (locale === SOURCE_LOCALE) {
    return query<PublicQuestion>(
      `SELECT ${PUBLIC_QUESTION_DE} FROM questions q
       WHERE q.category_id = $1 AND q.status = 'approved' AND ${inSourceLocale()}
       ORDER BY q.id`,
      [categoryId]
    );
  }
  return query<PublicQuestion>(
    `SELECT ${PUBLIC_QUESTION_TRANSLATED} FROM questions q
     JOIN question_translations t
       ON t.question_id = q.id AND t.locale = $2 AND t.status IN ('machine', 'reviewed')
     WHERE q.category_id = $1 AND q.status = 'approved'
     ORDER BY q.id`,
    [categoryId, locale]
  );
}

// Quality signal (since 2026-11-21, see scripts/migrate-add-swap-tracking.mjs):
// shown_count = how often a question appeared in a generator preview,
// swap_count = how often a visitor swapped it out. Callers only count tracked
// (non-bot, non-admin) requests. Never throws.
export async function countShown(ids: number[]): Promise<void> {
  if (ids.length === 0) return;
  await query('UPDATE questions SET shown_count = shown_count + 1 WHERE id = ANY($1)', [ids]).catch(
    () => {}
  );
}

export async function countSwap(id: number): Promise<void> {
  await query('UPDATE questions SET swap_count = swap_count + 1 WHERE id = $1', [id]).catch(() => {});
}

export async function fetchSwapQuestion(
  categoryId: number,
  excludeIds: number[],
  locale?: string
): Promise<PublicQuestion | null> {
  const questions = await fetchQuestionsForRound(categoryId, 1, excludeIds, locale);
  return questions[0] || null;
}
