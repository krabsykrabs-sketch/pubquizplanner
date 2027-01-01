'use client';

import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import Button from '@/components/ds/Button';
import Dialog from '@/components/ds/Dialog';
import Input from '@/components/ds/Input';
import Select from '@/components/ds/Select';
import type { Category, PublicQuestion } from '@/types/quiz';

/** Same ceiling as /api/questions. */
export const MAX_QUESTIONS_PER_ROUND = 20;

interface Props {
  locale: string;
  /** The round's category; <= 0 = mixed, then the dialog offers a category choice. */
  categoryId: number;
  title: string;
  categories: Category[];
  /** What the round holds now: starts out ticked. */
  current: PublicQuestion[];
  /** Question id -> number of the other round that already uses it. */
  usedIn: Map<number, number>;
  onApply: (questions: PublicQuestion[]) => void;
  onClose: () => void;
}

// "Pick your own": all questions of the round's category with their answers.
// Visitors used to swap one question after the other to get here.
export default function QuestionPicker({
  locale,
  categoryId,
  title,
  categories,
  current,
  usedIn,
  onApply,
  onClose,
}: Props) {
  const t = useTranslations('generator');
  const mixed = categoryId <= 0;
  const [browsing, setBrowsing] = useState(mixed ? (categories[0]?.id ?? 0) : categoryId);
  const [questions, setQuestions] = useState<PublicQuestion[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [search, setSearch] = useState('');
  // Insertion order = order in the round: kept questions first, new ones after.
  const [picked, setPicked] = useState<Map<number, PublicQuestion>>(
    () => new Map(current.map((q) => [q.id, q]))
  );

  useEffect(() => {
    const abort = new AbortController();
    setQuestions(null);
    setFailed(false);
    fetch(`/api/questions/browse?categoryId=${browsing}&locale=${locale}`, { signal: abort.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`browse: ${res.status}`);
        return res.json();
      })
      .then((all: PublicQuestion[]) => {
        // The round's present questions first, so the ticks are in view.
        const inRound = new Set(current.map((q) => q.id));
        setQuestions([
          ...all.filter((q) => inRound.has(q.id)),
          ...all.filter((q) => !inRound.has(q.id)),
        ]);
      })
      .catch(() => {
        if (!abort.signal.aborted) setFailed(true);
      });
    return () => abort.abort();
  }, [browsing, locale, attempt]); // eslint-disable-line react-hooks/exhaustive-deps

  const visible = useMemo(() => {
    const needle = search.trim().toLocaleLowerCase(locale);
    if (!needle || !questions) return questions;
    return questions.filter((q) =>
      `${q.text_de} ${q.answer_de}`.toLocaleLowerCase(locale).includes(needle)
    );
  }, [questions, search, locale]);

  const full = picked.size >= MAX_QUESTIONS_PER_ROUND;
  const toggle = (q: PublicQuestion) =>
    setPicked((prev) => {
      const next = new Map(prev);
      if (!next.delete(q.id)) next.set(q.id, q);
      return next;
    });

  return (
    <Dialog open onClose={onClose} width={720}>
      <div className="flex max-h-[85vh] flex-col">
        <div className="space-y-3 border-b border-[var(--border-subtle)] p-4 sm:p-5">
          <h2 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[var(--text-strong)]">
            {title}
          </h2>
          {mixed && (
            <Select
              value={browsing}
              onChange={(e) => setBrowsing(parseInt(e.target.value))}
              aria-label={t('category')}
              className="w-full"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name_de}
                </option>
              ))}
            </Select>
          )}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-faint)]"
              aria-hidden
            />
            <Input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('pickSearch')}
              aria-label={t('pickSearch')}
              className="!pl-9"
            />
          </div>
        </div>

        <div className="min-h-[200px] flex-1 overflow-y-auto overscroll-contain px-2 py-2 sm:px-3">
          {failed ? (
            <div role="alert" className="py-10 text-center">
              <p className="mb-4 text-[var(--text-body)]">{t('loadError')}</p>
              <Button size="sm" onClick={() => setAttempt((n) => n + 1)}>
                {t('retry')}
              </Button>
            </div>
          ) : !visible ? (
            <p className="animate-pulse py-10 text-center text-[var(--text-muted)]">{t('loading')}</p>
          ) : visible.length === 0 ? (
            <p className="py-10 text-center text-[var(--text-muted)]">{t('pickNone')}</p>
          ) : (
            <ul className="m-0 list-none p-0">
              {visible.map((q) => {
                const on = picked.has(q.id);
                const otherRound = usedIn.get(q.id);
                const disabled = otherRound !== undefined || (full && !on);
                return (
                  <li key={q.id}>
                    <label
                      className={`flex items-start gap-3 rounded-ds px-3 py-2.5 ${
                        disabled
                          ? 'cursor-not-allowed opacity-50'
                          : 'cursor-pointer hover:bg-[var(--surface-inset)]'
                      } ${on ? 'bg-[var(--accent-soft)]' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        disabled={disabled}
                        onChange={() => toggle(q)}
                        className="mt-1 h-[18px] w-[18px] flex-none accent-[var(--amber-500)]"
                      />
                      <span className="min-w-0">
                        <span className="block text-[0.95rem] leading-snug text-[var(--text-strong)]">
                          {q.text_de}
                        </span>
                        <span className="block text-sm text-[var(--accent-text)]">→ {q.answer_de}</span>
                        {otherRound !== undefined && (
                          <span className="block text-xs text-[var(--text-muted)]">
                            {t('pickUsed', { round: otherRound })}
                          </span>
                        )}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--surface-raised)] p-4">
          <p className="m-0 text-sm text-[var(--text-muted)]" aria-live="polite">
            {t('pickSelected', { count: picked.size, max: MAX_QUESTIONS_PER_ROUND })}
            {picked.size > 0 && (
                <button
                  type="button"
                  onClick={() => setPicked(new Map())}
                  className="ml-3 font-semibold text-[var(--link)] hover:text-[var(--link-hover)]"
                >
                  {t('pickClear')}
                </button>
            )}
          </p>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={onClose}>
              {t('cancel')}
            </Button>
            <Button onClick={() => onApply([...picked.values()])} disabled={picked.size === 0}>
              {t('pickApply')}
            </Button>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
