'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { Dices, RotateCcw } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import type { Category, QuizConfig } from '@/types/quiz';
import Button from '@/components/ds/Button';
import { DEFAULT_QUIZ_MODE } from '@/lib/quiz-modes';
import StepBuild, { makeRound } from '@/components/quiz-builder/StepBuild';
import StepDownload from '@/components/quiz-builder/StepDownload';
import { trackGenerator } from '@/lib/generator-track';
import { takeGeneratorSource } from '@/lib/generator-source';
import { clearQuiz, loadQuiz, saveQuiz, type RoundQuestions } from '@/lib/saved-quiz';

const DEFAULT_ROUNDS = 5;
// "Überrasch mich": a small, snappy quiz from randomly picked real
// categories — same screen as the normal flow, just different defaults.
const QUICK_ROUNDS = 3;
const QUICK_QUESTIONS_PER_ROUND = 5;

function makeConfig(locale: string): QuizConfig {
  return {
    title: '',
    date: '',
    venue: '',
    locale,
    numberOfRounds: DEFAULT_ROUNDS,
    mode: DEFAULT_QUIZ_MODE,
    timerSeconds: 0,
    timerSound: true,
    rounds: Array.from({ length: DEFAULT_ROUNDS }, (_, i) => makeRound(i + 1)),
  };
}

function GeneratorFlow() {
  const t = useTranslations('generator');
  const locale = useLocale();
  const params = useSearchParams();
  const quick = params.get('quick') === '1';
  // Optional topic, e.g. ?cat=weihnachten: every round comes from that one
  // category (questions never repeat across rounds). With quick=1 it always
  // starts a new quiz; without, a quiz the visitor has worked on comes first.
  // Kept in state because the address bar is cleaned up below.
  const [topic] = useState(() => params.get('cat'));
  const [step, setStep] = useState(1);
  // False until we know what to show: a saved quiz, a quick quiz or a new one.
  const [ready, setReady] = useState(false);
  const [restored, setRestored] = useState(false);
  // Bumped by "start a new quiz" to remount StepBuild with fresh questions.
  const [quizKey, setQuizKey] = useState(0);
  const [config, setConfig] = useState<QuizConfig>(() => makeConfig(locale));
  const [roundsData, setRoundsData] = useState<RoundQuestions[]>([]);
  // Changed by the visitor? Decides whether a topic link may replace it.
  const [edited, setEdited] = useState(false);

  // Funnel instrumentation (see lib/generator-events.ts): reaching step 2,
  // copying text, and leaving (last step + seconds on the page). 'exit' can
  // fire more than once (tab hidden, page closed, in-app navigation); the
  // dashboard takes the latest step and the longest duration per visit.
  const startedAt = useRef(Date.now());
  const stepRef = useRef(step);
  const copiedSteps = useRef(new Set<number>());
  const openLogged = useRef(false);
  useEffect(() => {
    if (openLogged.current) return;
    openLogged.current = true;
    trackGenerator('open', { src: takeGeneratorSource() });
  }, []);
  useEffect(() => {
    if (step === 2 && stepRef.current !== 2) trackGenerator('to_download');
    stepRef.current = step;
  }, [step]);
  useEffect(() => {
    const sendExit = () =>
      trackGenerator('exit', {
        step: stepRef.current,
        seconds: Math.round((Date.now() - startedAt.current) / 1000),
      });
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') sendExit();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', sendExit);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', sendExit);
      sendExit(); // in-app navigation away from the generator
    };
  }, []);
  const onCopy = () => {
    if (copiedSteps.current.has(step)) return;
    copiedSteps.current.add(step);
    trackGenerator('copy', { step });
  };

  // Short quiz: three rounds of the topic, or three random categories without
  // one. Falls back to the default rounds if the categories can't be loaded.
  const startShortQuiz = async (slug: string | null) => {
    try {
      const res = await fetch(`/api/questions/categories?locale=${locale}`);
      const cats: Category[] = await res.json();
      const themed = slug ? cats.find((c) => c.slug === slug) : undefined;
      const picked = themed
        ? Array.from({ length: QUICK_ROUNDS }, () => themed)
        : [...cats].sort(() => Math.random() - 0.5).slice(0, QUICK_ROUNDS);
      if (picked.length === 0) throw new Error('no categories');
      setConfig({
        ...makeConfig(locale),
        numberOfRounds: picked.length,
        rounds: picked.map((cat, i) => ({
          roundNumber: i + 1,
          categoryId: cat.id,
          categorySlug: cat.slug,
          categoryName: cat.name_de,
          categoryIcon: cat.icon || '',
          questionsPerRound: QUICK_QUESTIONS_PER_ROUND,
        })),
      });
    } catch {
      setConfig(makeConfig(locale));
    }
    setReady(true);
  };

  useEffect(() => {
    // Drop ?quick / ?cat: the links decide how a visit starts, but reloading
    // this page should bring back the quiz already on screen.
    const cleanUrl = () => window.history.replaceState(null, '', window.location.pathname);
    if (!quick) {
      const saved = loadQuiz(locale);
      const sameTopic = saved?.config.rounds.every((r) => r.categorySlug === topic);
      if (saved && (!topic || saved.edited || sameTopic)) {
        setConfig(saved.config);
        setRoundsData(saved.rounds);
        setEdited(saved.edited);
        setRestored(true);
        setReady(true);
        if (topic) cleanUrl();
        return;
      }
      if (!topic) {
        setReady(true);
        return;
      }
    }
    startShortQuiz(topic).then(cleanUrl);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (ready) saveQuiz(config, roundsData, edited);
  }, [ready, config, roundsData, edited]);

  const startNew = () => {
    clearQuiz();
    setRoundsData([]);
    setRestored(false);
    setEdited(false);
    setStep(1);
    setQuizKey((k) => k + 1);
    if (topic) {
      setReady(false);
      startShortQuiz(topic);
    } else {
      setConfig(makeConfig(locale));
    }
  };

  const stepLabels = [t('step1'), t('step2')];
  const hasQuiz = roundsData.length > 0 && roundsData.some((r) => r.questions.length > 0);

  return (
    <main className="min-h-screen bg-[var(--bg-page)] px-4 py-8 nav:py-12" onCopy={onCopy}>
      {/* Header */}
      <div className="mx-auto mb-8 max-w-3xl">
        <h1 className="mb-6 text-center font-display text-[1.75rem] font-extrabold tracking-[-0.02em] text-[var(--text-strong)]">
          {t('title')}
        </h1>

        {/* Clickable step indicator */}
        <div className="flex items-center justify-center gap-2">
          {stepLabels.map((label, i) => {
            const target = i + 1;
            const clickable = target === 1 || hasQuiz;
            return (
              <div key={i} className="flex items-center gap-2">
                <button
                  onClick={() => clickable && setStep(target)}
                  disabled={!clickable}
                  className={`flex items-center gap-2 ${clickable ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full font-mono text-sm font-semibold transition-colors ${
                      step === target
                        ? 'bg-[var(--accent)] text-[var(--text-on-accent)]'
                        : clickable
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                        : 'border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-faint)]'
                    }`}
                  >
                    {target}
                  </span>
                  <span
                    className={`hidden text-sm font-medium sm:inline ${
                      step === target
                        ? 'text-[var(--text-strong)]'
                        : clickable
                        ? 'text-[var(--text-muted)] hover:text-[var(--text-strong)]'
                        : 'text-[var(--text-faint)]'
                    }`}
                  >
                    {label}
                  </span>
                </button>
                {i < stepLabels.length - 1 && (
                  <div className="h-px w-8 bg-[var(--border-strong)]" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Steps */}
      {ready && restored && (
        <div className="mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-between gap-3 rounded-ds-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-3">
          <p className="m-0 text-sm text-[var(--text-body)]">{t('restored')}</p>
          <Button
            size="sm"
            variant="secondary"
            onClick={startNew}
            iconLeft={<RotateCcw className="h-4 w-4" aria-hidden />}
          >
            {t('startNew')}
          </Button>
        </div>
      )}
      {!ready && (
        <div className="py-20 text-center">
          <Dices className="mx-auto mb-4 h-10 w-10 animate-pulse text-[var(--accent)]" aria-hidden />
          <p className="text-[var(--text-muted)]">{t('loading')}</p>
        </div>
      )}
      {ready && step === 1 && (
        <StepBuild
          key={quizKey}
          config={config}
          onChange={setConfig}
          roundsData={roundsData}
          setRoundsData={setRoundsData}
          onEdit={() => setEdited(true)}
          onNext={() => setStep(2)}
        />
      )}
      {ready && step === 2 && (
        <StepDownload
          config={config}
          onChange={(c) => {
            setEdited(true);
            setConfig(c);
          }}
          roundsData={roundsData}
          onBack={() => setStep(1)}
        />
      )}
    </main>
  );
}

export default function GeneratorPage() {
  return (
    <Suspense>
      <GeneratorFlow />
    </Suspense>
  );
}
