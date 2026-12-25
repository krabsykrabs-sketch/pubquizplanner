import type { QuizMode } from '@/lib/quiz-modes';

export interface Category {
  id: number;
  slug: string;
  // For non-German locales the serving queries alias the localized name
  // onto name_de, so components can stay locale-agnostic.
  name_de: string;
  icon: string | null;
  sort_order: number;
}

export interface Question {
  id: number;
  category_id: number;
  // For non-German locales the serving queries alias translated content
  // onto the *_de fields (historical naming), so components stay unchanged.
  text_de: string;
  answer_de: string;
  fun_fact_de: string | null;
  // null / 'standard' = normal open-answer question; 'estimation' = Schätzfrage
  // (numeric answer in answer_de, scored closest-wins by the host).
  question_type: string | null;
  // Locale allow-list: which languages this question may appear in.
  // null = all locales (default, translate freely); a non-null array restricts
  // it (e.g. ['de'] = German-only, never translated). See translate-questions.mjs.
  locales: string[] | null;
  difficulty: number;
  round_type: string;
  tags: string[];
  image_url: string | null;
  audio_url: string | null;
  is_current_event: boolean;
  current_event_week: string | null;
  verified: boolean;
  status: string;
  verification_note: string | null;
  // Free-text guidance the owner leaves during review on how the question
  // should change. Drives the "Mit KI überarbeiten" revision flow and is kept
  // as a note. Distinct from verification_note (auto fact-check output).
  review_comment: string | null;
  source: string | null;
  generation_batch_id: string | null;
  is_highlight: boolean;
  times_served: number;
  created_at: string;
  updated_at: string;
}

/** What public pages, the generator and the downloads get to see of a question
 *  (see PUBLIC_QUESTION_DE in lib/question-visibility.ts). */
export type PublicQuestion = Pick<
  Question,
  'id' | 'category_id' | 'question_type' | 'text_de' | 'answer_de' | 'fun_fact_de'
>;

export interface RoundConfig {
  roundNumber: number;
  categoryId: number;
  categorySlug: string;
  categoryName: string;
  categoryIcon: string;
  questionsPerRound: number;
}

export interface QuizConfig {
  title: string;
  date: string;
  venue: string;
  locale: string;
  numberOfRounds: number;
  // User-facing quiz mode. Drives slide sequencing and which outputs are
  // offered — see src/lib/quiz-modes.ts. Optional so decks built before this
  // field (or without an explicit mode) fall back to the default.
  mode?: QuizMode;
  // Per-question countdown for the presentation deck. 0 / undefined = off
  // (opt-in). Allowed values: 30 | 45 | 60 | 90 (seconds). The host controls
  // the timer during the show; it never auto-advances slides.
  timerSeconds?: number;
  // Whether the deck's countdown sound is on by default. The host can still
  // toggle mute live inside the deck. Undefined is treated as true.
  timerSound?: boolean;
  rounds: RoundConfig[];
}

export interface QuizQuestion extends PublicQuestion {
  roundNumber: number;
  questionNumber: number;
}

export interface AssembledQuiz {
  config: QuizConfig;
  rounds: {
    config: RoundConfig;
    questions: QuizQuestion[];
  }[];
}
