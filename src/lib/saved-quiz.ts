// The quiz someone is building, kept in their own browser (localStorage) so a
// reload, the back button or a closed tab doesn't throw their work away. It is
// never sent anywhere, holds only questions and quiz settings, and expires
// after a week. Described in section 4 of the Datenschutz page — keep in sync.
import type { QuizConfig, QuizQuestion } from '@/types/quiz';

export interface RoundQuestions {
  questions: QuizQuestion[];
  expanded: boolean;
}

interface SavedQuiz {
  v: 1;
  savedAt: number;
  config: QuizConfig;
  rounds: RoundQuestions[];
  /** Did the visitor change anything? Missing (saved before 2026-12-31) = yes. */
  edited?: boolean;
}

const KEY = 'pqp_quiz';
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

const isComplete = (config: QuizConfig, rounds: RoundQuestions[]) =>
  rounds.length > 0 &&
  rounds.length === config.rounds.length &&
  rounds.every((r) => r.questions.length > 0);

export function saveQuiz(config: QuizConfig, rounds: RoundQuestions[], edited: boolean): void {
  if (!isComplete(config, rounds)) return;
  try {
    const data: SavedQuiz = { v: 1, savedAt: Date.now(), config, rounds, edited };
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // storage blocked or full — the generator works without it
  }
}

/** The saved quiz in this language, or null (none, expired, unreadable). */
export function loadQuiz(
  locale: string
): (Pick<SavedQuiz, 'config' | 'rounds'> & { edited: boolean }) | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as SavedQuiz;
    if (data.v !== 1 || Date.now() - data.savedAt > MAX_AGE_MS) {
      clearQuiz();
      return null;
    }
    if (data.config.locale !== locale || !isComplete(data.config, data.rounds)) return null;
    return { config: data.config, rounds: data.rounds, edited: data.edited !== false };
  } catch {
    return null;
  }
}

export function clearQuiz(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // nothing to clear
  }
}
