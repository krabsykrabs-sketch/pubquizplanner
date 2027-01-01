'use client';

import {
  ArrowLeft,
  Calendar,
  ClipboardList,
  FileText,
  Loader2,
  MapPin,
  Play,
  Presentation,
} from 'lucide-react';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Button from '@/components/ds/Button';
import Card from '@/components/ds/Card';
import Input from '@/components/ds/Input';
import { categoryIcon } from '@/lib/category-visuals';
import { getSessionId } from '@/lib/session-id';
import { trackGenerator } from '@/lib/generator-track';
import type { DownloadFormat } from '@/lib/generator-events';
import { getQuizMode, DEFAULT_QUIZ_MODE } from '@/lib/quiz-modes';
import {
  formatQuizDate,
  getOutputStrings,
  labelColon,
  pluralNoun,
} from '@/lib/output-strings';
import type { RoundQuestions } from '@/lib/saved-quiz';
import type { QuizConfig } from '@/types/quiz';
import ModeSelector from './ModeSelector';
import PurposePoll from './PurposePoll';
import TimerSelector from './TimerSelector';

interface Props {
  config: QuizConfig;
  onChange: (config: QuizConfig) => void;
  roundsData: RoundQuestions[];
  onBack: () => void;
}

export default function StepDownload({ config, onChange, roundsData, onBack }: Props) {
  const t = useTranslations('generator');
  // Same locale as the generated files, so the summary matches their wording.
  const locale = config.locale;
  const s = getOutputStrings(locale);
  const [generatingPres, setGeneratingPres] = useState(false);
  const [generatingPdf, setGeneratingPdf] = useState(false);
  const [generatingCheat, setGeneratingCheat] = useState(false);
  const [opening, setOpening] = useState(false);
  const [failed, setFailed] = useState(false);

  // Builds one file on the server. Throws on failure, after reporting it.
  const build = async (endpoint: string, format: DownloadFormat): Promise<Blob> => {
    let status = 0; // 0 = network error
    trackGenerator('download_click', { format });
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-quiz-session': getSessionId() ?? '',
          ...(format === 'present' ? { 'x-quiz-output': 'present' } : {}),
        },
        body: JSON.stringify({
          config: { ...config, title: config.title || t('quizTitleDefault') },
          rounds: roundsData.map((r, i) => ({
            config: config.rounds[i],
            questions: r.questions,
          })),
        }),
      });
      if (!res.ok) {
        // Never use the server's error page as if it were the file.
        status = res.status;
        throw new Error(`${endpoint}: ${res.status}`);
      }
      return await res.blob();
    } catch (err) {
      trackGenerator('download_error', { format, status });
      throw err;
    }
  };

  const download = async (
    endpoint: string,
    fileSuffix: string,
    setGenerating: (v: boolean) => void,
    format: DownloadFormat
  ) => {
    setGenerating(true);
    setFailed(false);
    try {
      const url = URL.createObjectURL(await build(endpoint, format));
      const a = document.createElement('a');
      a.href = url;
      // Strip characters that are invalid in file names on common OSes.
      const titlePart = (config.title || t('quizTitleDefault'))
        .replace(/[\\/:*?"<>|]+/g, '')
        .trim()
        .replace(/\s+/g, '_');
      a.download = titlePart ? `${titlePart}_${fileSuffix}` : fileSuffix;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      setFailed(true);
    }
    setGenerating(false);
  };

  // Show the slides right here in the browser. The tab has to open inside the
  // click itself — after the fetch, pop-up blockers would stop it.
  const handlePresent = async () => {
    const tab = window.open('', '_blank');
    if (tab) {
      tab.document.title = t('loading');
      tab.document.body.textContent = t('loading');
    }
    setOpening(true);
    setFailed(false);
    try {
      // Not revoked: the tab needs the address when it is reloaded.
      const url = URL.createObjectURL(await build('/api/generate-presentation', 'present'));
      // Without a new tab, show it in this one (Back returns to the saved quiz).
      (tab ?? window).location.href = url;
    } catch (err) {
      console.error(err);
      tab?.close();
      setFailed(true);
    }
    setOpening(false);
  };

  const handleDownloadPresentation = () =>
    download(
      '/api/generate-presentation',
      `${s.fileNames.presentation}.html`,
      setGeneratingPres,
      'slides'
    );
  const handleDownloadAnswerSheet = () =>
    download(
      '/api/generate-answer-sheet',
      `${s.fileNames.answerSheet}.pdf`,
      setGeneratingPdf,
      'answer_sheet'
    );
  const handleDownloadCheatSheet = () =>
    download(
      '/api/generate-cheat-sheet',
      `${s.fileNames.cheatSheet}.pdf`,
      setGeneratingCheat,
      'cheat_sheet'
    );

  const totalQuestions = roundsData.reduce(
    (sum, r) => sum + r.questions.length,
    0
  );

  // Which outputs the chosen mode offers (e.g. fast mode hides the answer sheet).
  const outputs = getQuizMode(config.mode ?? DEFAULT_QUIZ_MODE).outputs;

  const labelCls = 'mb-1 block text-sm font-medium text-[var(--text-muted)]';

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h2 className="font-display text-[1.75rem] font-extrabold tracking-[-0.02em] text-[var(--text-strong)]">
        {t('step2')}
      </h2>

      <div className="grid items-start gap-6 nav:grid-cols-[minmax(0,1fr)_384px]">
      {/* What people came for goes first: beside the details on wide screens,
          above them on phones. */}
      <Card padding="lg" elevation="raised" className="space-y-3 nav:sticky nav:top-[94px] nav:col-start-2 nav:row-start-1">
        <h3 className="font-display text-[1.15rem] font-bold text-[var(--text-strong)]">
          {t('quizReady')}
        </h3>
        {failed && (
          <p role="alert" className="m-0 text-sm font-medium text-[var(--danger)]">
            {t('downloadError')}
          </p>
        )}
        {outputs.presentation && (
          <>
            <Button
              size="lg"
              fullWidth
              onClick={handlePresent}
              disabled={opening}
              iconLeft={
                opening ? (
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                ) : (
                  <Play className="h-5 w-5" aria-hidden />
                )
              }
            >
              {opening ? t('generating') : t('presentNow')}
            </Button>
            <p className="m-0 pb-2 text-center text-xs text-[var(--text-muted)]">{t('presentHint')}</p>
          </>
        )}
        {outputs.presentation && (
          <Button
            fullWidth
            variant="secondary"
            onClick={handleDownloadPresentation}
            disabled={generatingPres}
            iconLeft={
              generatingPres ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
              ) : (
                <Presentation className="h-5 w-5" aria-hidden />
              )
            }
          >
            {generatingPres ? t('generating') : t('downloadPresentation')}
          </Button>
        )}
        {outputs.answerSheet && (
          <Button
            fullWidth
            variant="secondary"
            onClick={handleDownloadAnswerSheet}
            disabled={generatingPdf}
            iconLeft={
              generatingPdf ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
              ) : (
                <FileText className="h-5 w-5" aria-hidden />
              )
            }
          >
            {generatingPdf ? t('generating') : t('downloadAnswerSheet')}
          </Button>
        )}
        {outputs.cheatSheet && (
          <Button
            fullWidth
            variant="secondary"
            onClick={handleDownloadCheatSheet}
            disabled={generatingCheat}
            iconLeft={
              generatingCheat ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
              ) : (
                <ClipboardList className="h-5 w-5" aria-hidden />
              )
            }
          >
            {generatingCheat ? t('generating') : t('downloadCheatSheet')}
          </Button>
        )}
      </Card>

      <div className="space-y-6 nav:col-start-1 nav:row-start-1">
      {/* Event details — optional, they end up in the files */}
      <Card padding="lg" className="space-y-4">
        <h3 className="font-display text-[1.15rem] font-bold text-[var(--text-strong)]">
          {t('eventDetails')}
        </h3>
        <div>
          <label className={labelCls}>{t('quizTitle')}</label>
          <Input
            type="text"
            value={config.title}
            onChange={(e) => onChange({ ...config, title: e.target.value })}
            placeholder={t('quizTitleDefault')}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>{t('date')}</label>
            <Input
              type="date"
              value={config.date}
              onChange={(e) => onChange({ ...config, date: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>{t('venue')}</label>
            <Input
              type="text"
              value={config.venue}
              onChange={(e) => onChange({ ...config, venue: e.target.value })}
            />
          </div>
        </div>
        <ModeSelector
          value={config.mode ?? DEFAULT_QUIZ_MODE}
          onChange={(mode) => onChange({ ...config, mode })}
        />
        <TimerSelector
          seconds={config.timerSeconds ?? 0}
          sound={config.timerSound ?? true}
          onChangeSeconds={(timerSeconds) => onChange({ ...config, timerSeconds })}
          onChangeSound={(timerSound) => onChange({ ...config, timerSound })}
        />
      </Card>

      {/* Summary */}
      <Card padding="lg" elevation="raised" className="space-y-3">
        <h3 className="font-display text-lg font-bold text-[var(--text-strong)]">
          {config.title || t('quizTitleDefault')}
        </h3>
        {config.date && (
          <p className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <Calendar className="h-4 w-4" aria-hidden />
            <span>{formatQuizDate(config.date, locale)}</span>
          </p>
        )}
        {config.venue && (
          <p className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <MapPin className="h-4 w-4" aria-hidden />
            {config.venue}
          </p>
        )}
        <p className="text-sm text-[var(--text-muted)]">
          <span className="font-mono">{config.rounds.length}</span>{' '}
          {pluralNoun(locale, config.rounds.length, 'round')} ·{' '}
          <span className="font-mono">{totalQuestions}</span>{' '}
          {pluralNoun(locale, totalQuestions, 'question')}
        </p>
        <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
          {config.rounds.map((round, i) => {
            const RoundIcon = categoryIcon(round.categorySlug);
            return (
              <p key={i} className="flex items-center gap-2 text-sm">
                <RoundIcon className="h-4 w-4 flex-none text-[var(--accent-text)]" aria-hidden />
                <span className="text-[var(--text-muted)]">
                  {s.round} <span className="font-mono">{i + 1}</span>
                  {labelColon(locale)}
                </span>{' '}
                <span className="text-[var(--text-strong)]">{round.categoryName}</span>
                <span className="font-mono text-xs text-[var(--text-faint)]">
                  ({roundsData[i]?.questions.length || 0}{' '}
                  {pluralNoun(locale, roundsData[i]?.questions.length || 0, 'question')})
                </span>
              </p>
            );
          })}
        </div>
      </Card>

      <PurposePoll />

      <Button
        variant="ghost"
        fullWidth
        onClick={onBack}
        iconLeft={<ArrowLeft className="h-4 w-4" aria-hidden />}
      >
        {t('back')}
      </Button>
      </div>
      </div>
    </div>
  );
}
