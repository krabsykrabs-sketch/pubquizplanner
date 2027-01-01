'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { QUIZ_PURPOSES, QUIZ_PURPOSE_LABELS_DE } from '@/lib/quiz-purpose';
import { QR_SOURCES, QR_SOURCE_LABELS_DE, type QrSource } from '@/lib/qr-sources';

interface Analytics {
  totals: {
    pageviews: number;
    sessions: number;
    generated: number;
    downloads: {
      slides: number;
      answerSheet: number;
      cheatSheet: number;
      categoryPdf: number;
      /** Download hits without a visit id (direct URL hits, scrapers) — excluded above. */
      unverified?: number;
      /** Slides opened in the browser instead of downloaded. */
      present?: number;
    };
  };
  daily: { day: string; pageviews: number; sessions: number; generated: number; downloads: number }[];
  topPages: { path: string; views: number; sessions: number }[];
  entryPages: { path: string; entries: number }[];
  referrers: { referrer: string; count: number }[];
  countries: { country: string; views: number; sessions: number }[];
  devices: { device: string; views: number; sessions: number }[];
  locales: { locale: string; views: number; sessions: number }[];
  transitions: { from: string; to: string; count: number }[];
  funnel: {
    sessions: number;
    generatorSessions: number;
    generatedSessions: number;
    downloadSessions: number;
  };
  /** Question quality: swapped out / shown in the generator (cumulative). */
  questionSwaps?: {
    since: string;
    byCategory: { name: string; shown: number; swaps: number }[];
    byDifficulty: { difficulty: number; shown: number; swaps: number }[];
    top: {
      id: number;
      text: string;
      answer: string;
      category: string;
      difficulty: number;
      shown: number;
      swaps: number;
    }[];
  };
  /** Generator journey per visit (only since the instrumentation shipped). */
  generatorFunnel?: {
    since: string;
    base: number;
    customized: number;
    browsed: number;
    reachedDownload: number;
    clickedDownload: number;
    gotDownload: number;
    copied: number;
    downloadErrors: number;
    noDownloadWithExit: number;
    noDownloadUnder30s: number;
    noDownloadMedianSeconds: number | null;
    downloadMedianSeconds: number | null;
  };
  /** Which link led into the generator (first per visit). */
  generatorSources?: { src: string; visits: number; got: number; quickExits: number }[];
  /** Answers to the generator's "Wofür ist dein Quiz?" poll. */
  purposes?: { purpose: string; count: number }[];
  /** Scans of the "Eigenes Quiz erstellen" QR codes, by surface. */
  qrScans?: { src: string; count: number }[];
  reportedQuestions: {
    questionId: number;
    reports: number;
    lastReport: string;
    text: string | null;
    answer: string | null;
  }[];
}

const RANGES = [
  { days: 7, label: '7 Tage' },
  { days: 30, label: '30 Tage' },
  { days: 90, label: '90 Tage' },
  { days: 0, label: 'Gesamt' },
];

const GENERATOR_SOURCE_LABELS: Record<string, string> = {
  header: 'Button im Seitenkopf',
  home_quick: 'Startseite: Überrasch mich',
  home_build: 'Startseite: Quiz zusammenstellen',
  category_top: 'Fragenseite: Button oben',
  category_inline: 'Fragenseite: Link zwischen den Fragen',
  category_bottom: 'Fragenseite: Button unten',
  questions_index: 'Fragen-Übersicht',
  seasonal_teaser: 'Saison-Banner',
  about: 'Über uns',
  direct: 'Direkt / unbekannt',
};

function downloadFile(filename: string, content: string, mime: string) {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function csvCell(v: string | number): string {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function csvBlock(title: string, header: string[], rows: (string | number)[][]): string {
  return [`## ${title}`, ...[header, ...rows].map((r) => r.map(csvCell).join(','))].join('\n');
}

// One flat CSV with a block per dashboard section — made to be handed to a
// human or an LLM instead of screenshots.
function buildCsv(data: Analytics, rangeLabel: string): string {
  const d = data.totals.downloads;
  return [
    `# PubQuizPlanner Analytics · Zeitraum: ${rangeLabel} · exportiert: ${new Date().toISOString().slice(0, 10)}`,
    csvBlock('Totals', ['metric', 'value'], [
      ['sessions', data.totals.sessions],
      ['pageviews', data.totals.pageviews],
      ['quizzes_generated', data.totals.generated],
      ['slides_presented_in_browser', d.present ?? 0],
      ['downloads_slides', d.slides],
      ['downloads_answer_sheet', d.answerSheet],
      ['downloads_cheat_sheet', d.cheatSheet],
      ['downloads_category_pdf', d.categoryPdf ?? 0],
      ['downloads_unverified_no_session', d.unverified ?? 0],
    ]),
    csvBlock('Funnel (Sessions)', ['step', 'sessions'], [
      ['visit', data.funnel.sessions],
      ['generator_opened', data.funnel.generatorSessions],
      ['quiz_generated', data.funnel.generatedSessions],
      ['download', data.funnel.downloadSessions],
    ]),
    csvBlock('Täglich', ['day', 'pageviews', 'sessions', 'quizzes', 'downloads'],
      data.daily.map((r) => [r.day, r.pageviews, r.sessions, r.generated, r.downloads])),
    csvBlock('Wege in den Generator', ['source', 'visits', 'got_file_or_presented', 'left_under_30s'],
      (data.generatorSources ?? []).map((g) => [g.src, g.visits, g.got, g.quickExits])),
    csvBlock('Meistbesuchte Seiten', ['path', 'views', 'sessions'],
      data.topPages.map((p) => [p.path, p.views, p.sessions])),
    csvBlock('Einstiegsseiten', ['path', 'entries'],
      data.entryPages.map((p) => [p.path, p.entries])),
    csvBlock('Externe Referrer', ['referrer', 'count'],
      data.referrers.map((r) => [r.referrer, r.count])),
    csvBlock('Länder', ['country', 'views', 'sessions'],
      (data.countries ?? []).map((c) => [c.country, c.views, c.sessions])),
    csvBlock('Geräte', ['device', 'views', 'sessions'],
      (data.devices ?? []).map((d) => [d.device, d.views, d.sessions])),
    csvBlock('Sprachen', ['locale', 'views', 'sessions'],
      (data.locales ?? []).map((l) => [l.locale, l.views, l.sessions])),
    csvBlock('Seitenfluss', ['from', 'to', 'count'],
      data.transitions.map((t) => [t.from, t.to, t.count])),
    csvBlock('Generator im Detail (Besuche)', ['metric', 'value'],
      data.generatorFunnel
        ? [
            ['since', data.generatorFunnel.since],
            ['preview_loaded', data.generatorFunnel.base],
            ['customized', data.generatorFunnel.customized],
            ['browsed_rounds', data.generatorFunnel.browsed],
            ['reached_download_step', data.generatorFunnel.reachedDownload],
            ['clicked_download', data.generatorFunnel.clickedDownload],
            ['got_download', data.generatorFunnel.gotDownload],
            ['copied_text', data.generatorFunnel.copied],
            ['download_errors', data.generatorFunnel.downloadErrors],
            ['no_download_left_under_30s', data.generatorFunnel.noDownloadUnder30s],
            ['no_download_median_seconds', data.generatorFunnel.noDownloadMedianSeconds ?? ''],
            ['download_median_seconds', data.generatorFunnel.downloadMedianSeconds ?? ''],
          ]
        : []
    ),
    csvBlock('Tausch-Quote je Kategorie (kumuliert)', ['category', 'shown', 'swapped', 'rate_pct'],
      (data.questionSwaps?.byCategory ?? []).map((c) => [
        c.name, c.shown, c.swaps, c.shown ? ((c.swaps / c.shown) * 100).toFixed(1) : '0',
      ])
    ),
    csvBlock('Am häufigsten getauschte Fragen', ['question_id', 'category', 'difficulty', 'shown', 'swapped', 'rate_pct', 'text', 'answer'],
      (data.questionSwaps?.top ?? []).map((q) => [
        q.id, q.category, q.difficulty, q.shown, q.swaps, ((q.swaps / q.shown) * 100).toFixed(1), q.text, q.answer,
      ])
    ),
    csvBlock('Einsatzzweck (Umfrage)', ['purpose', 'answers'],
      (data.purposes ?? []).map((p) => [p.purpose, p.count])
    ),
    csvBlock('QR-Scans', ['source', 'scans'],
      (data.qrScans ?? []).map((q) => [q.src, q.count])
    ),
    csvBlock('Gemeldete Fragen', ['question_id', 'reports', 'last_report', 'text', 'answer'],
      (data.reportedQuestions ?? []).map((r) => [
        r.questionId, r.reports, r.lastReport, r.text ?? '', r.answer ?? '',
      ])),
  ].join('\n\n');
}

export default function AnalyticsPage() {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (d: number) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/analytics?days=${d}`);
      setData(await res.json());
    } catch {
      // keep last data
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load(days);
  }, [days, load]);

  const totalDownloads = data
    ? data.totals.downloads.slides +
      data.totals.downloads.answerSheet +
      data.totals.downloads.cheatSheet +
      (data.totals.downloads.categoryPdf ?? 0)
    : 0;

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">📈 Analytics</h1>
        <div className="flex items-center gap-2">
          {RANGES.map((r) => (
            <button
              key={r.days}
              onClick={() => setDays(r.days)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                days === r.days
                  ? 'bg-[var(--gold)] text-[var(--background)]'
                  : 'bg-[var(--dark-card)] text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}
            >
              {r.label}
            </button>
          ))}
          <span className="mx-1 h-5 w-px bg-[var(--dark-border)]" aria-hidden />
          {(['CSV', 'JSON'] as const).map((fmt) => (
            <button
              key={fmt}
              disabled={!data}
              onClick={() => {
                if (!data) return;
                const rangeLabel = RANGES.find((r) => r.days === days)?.label ?? `${days} Tage`;
                const stamp = new Date().toISOString().slice(0, 10);
                const base = `pubquizplanner_analytics_${rangeLabel.replace(' ', '')}_${stamp}`;
                if (fmt === 'CSV') {
                  downloadFile(`${base}.csv`, buildCsv(data, rangeLabel), 'text/csv;charset=utf-8');
                } else {
                  downloadFile(
                    `${base}.json`,
                    JSON.stringify({ range: rangeLabel, exportedAt: stamp, ...data }, null, 2),
                    'application/json'
                  );
                }
              }}
              className="px-3 py-1.5 rounded-lg text-sm font-medium bg-[var(--dark-card)] text-[var(--muted)] hover:text-[var(--foreground)] disabled:opacity-40 transition-colors"
              title={`Alle Dashboard-Daten als ${fmt} herunterladen`}
            >
              ⬇ {fmt}
            </button>
          ))}
        </div>
      </div>

      {loading && !data ? (
        <p className="text-[var(--muted)]">Laden…</p>
      ) : data ? (
        <>
          {/* KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Kpi label="Besucher (Sessions)" value={data.totals.sessions} />
            <Kpi label="Seitenaufrufe" value={data.totals.pageviews} />
            <Kpi label="Quizze erstellt" value={data.totals.generated} />
            <Kpi label="Downloads" value={totalDownloads} />
            <Kpi
              label="Conversion"
              value={
                data.funnel.sessions > 0
                  ? `${((data.funnel.downloadSessions / data.funnel.sessions) * 100).toFixed(1)}%`
                  : '–'
              }
            />
          </div>

          {/* Time series */}
          <Section title="Verlauf (täglich)">
            {data.daily.length > 1 ? (
              <DailyChart daily={data.daily} />
            ) : (
              <p className="text-sm text-[var(--muted)]">Noch nicht genug Daten für einen Verlauf.</p>
            )}
          </Section>

          {/* Funnel */}
          <Section title="Funnel (Sessions)">
            <FunnelBar label="Besuch" value={data.funnel.sessions} max={data.funnel.sessions} />
            <FunnelBar label="Generator geöffnet" value={data.funnel.generatorSessions} max={data.funnel.sessions} />
            <FunnelBar label="Vorschau geladen" value={data.funnel.generatedSessions} max={data.funnel.sessions} />
            <FunnelBar label="Download" value={data.funnel.downloadSessions} max={data.funnel.sessions} />
          </Section>

          {/* Generator journey (instrumented since GENERATOR_TRACKING_SINCE) */}
          {data.generatorFunnel && (
            <Section title={`Generator im Detail (Besuche seit ${data.generatorFunnel.since})`}>
              {data.generatorFunnel.base === 0 ? (
                <p className="text-sm text-[var(--muted)]">Noch keine Generator-Besuche seit Messbeginn.</p>
              ) : (
                <>
                  {(
                    [
                      ['Vorschau geladen (Generator geöffnet)', data.generatorFunnel.base],
                      ['Quiz angepasst', data.generatorFunnel.customized],
                      ['Weitere Runden angesehen', data.generatorFunnel.browsed],
                      ['Schritt 2 (Download) erreicht', data.generatorFunnel.reachedDownload],
                      ['Download / Präsentieren geklickt', data.generatorFunnel.clickedDownload],
                      ['Download erhalten / präsentiert', data.generatorFunnel.gotDownload],
                    ] as [string, number][]
                  ).map(([label, value]) => (
                    <FunnelBar key={label} label={label} value={value} max={data.generatorFunnel!.base} />
                  ))}
                  <p className="text-xs text-[var(--muted)]">
                    Text kopiert: {data.generatorFunnel.copied} · Download-Fehler:{' '}
                    {data.generatorFunnel.downloadErrors} · Ohne Download nach &lt;30 s gegangen:{' '}
                    {data.generatorFunnel.noDownloadUnder30s} von {data.generatorFunnel.noDownloadWithExit} ·
                    Verweildauer (Median) ohne Download:{' '}
                    {data.generatorFunnel.noDownloadMedianSeconds ?? '–'} s, mit Download:{' '}
                    {data.generatorFunnel.downloadMedianSeconds ?? '–'} s
                  </p>
                </>
              )}
            </Section>
          )}

          {(data.generatorSources?.length ?? 0) > 0 && (
            <ListSection
              title="Wege in den Generator"
              rows={data.generatorSources!.map((g) => [
                GENERATOR_SOURCE_LABELS[g.src] ?? g.src,
                `${g.visits} Besuche`,
                `${g.got} genutzt · ${g.quickExits} weg nach <30 s`,
              ])}
              emptyText=""
              footnote="Erster angeklickter Link pro Besuch, erfasst seit 31.12.2026. Genutzt = heruntergeladen oder präsentiert."
            />
          )}

          {/* Question quality: swap rate */}
          {data.questionSwaps && (
            <Section title={`Fragen-Qualität: Tausch-Quote (seit ${data.questionSwaps.since}, kumuliert)`}>
              {data.questionSwaps.byCategory.length === 0 ? (
                <p className="text-sm text-[var(--muted)]">Noch keine Daten – gezählt wird ab dem ersten Generator-Besuch nach dem Start.</p>
              ) : (
                <>
                  {(() => {
                    const all = data.questionSwaps!.byCategory;
                    const shown = all.reduce((a, c) => a + c.shown, 0);
                    const swaps = all.reduce((a, c) => a + c.swaps, 0);
                    return (
                      <p className="text-sm">
                        Gesamt: {swaps} von {shown} gezeigten Fragen getauscht ({shown ? ((swaps / shown) * 100).toFixed(1) : '0'} %)
                      </p>
                    );
                  })()}
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-wide text-[var(--muted)]">Je Kategorie</p>
                      {data.questionSwaps.byCategory.map((c) => (
                        <p key={c.name} className="flex justify-between gap-3 text-sm">
                          <span>{c.name}</span>
                          <span className="font-mono">
                            {c.shown ? ((c.swaps / c.shown) * 100).toFixed(1) : '0'} %{' '}
                            <span className="text-[var(--muted)]">({c.swaps}/{c.shown})</span>
                          </span>
                        </p>
                      ))}
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-wide text-[var(--muted)]">Je Schwierigkeit</p>
                      {data.questionSwaps.byDifficulty.map((d) => (
                        <p key={d.difficulty} className="flex justify-between gap-3 text-sm">
                          <span>{['', 'Leicht', 'Mittel', 'Schwer'][d.difficulty] ?? d.difficulty}</span>
                          <span className="font-mono">
                            {d.shown ? ((d.swaps / d.shown) * 100).toFixed(1) : '0'} %{' '}
                            <span className="text-[var(--muted)]">({d.swaps}/{d.shown})</span>
                          </span>
                        </p>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wide text-[var(--muted)]">
                      Am häufigsten getauscht (mind. 10× gezeigt, 2× getauscht)
                    </p>
                    {data.questionSwaps.top.length === 0 ? (
                      <p className="text-sm text-[var(--muted)]">Noch keine Frage über der Schwelle.</p>
                    ) : (
                      data.questionSwaps.top.map((q) => (
                        <div key={q.id} className="rounded-lg border border-[var(--dark-border)] p-3 text-sm">
                          <p className="m-0">
                            <span className="font-mono text-[var(--gold)]">
                              {((q.swaps / q.shown) * 100).toFixed(0)} %
                            </span>{' '}
                            <span className="text-[var(--muted)]">
                              ({q.swaps}/{q.shown}) · #{q.id} · {q.category} · Stufe {q.difficulty}
                            </span>
                          </p>
                          <p className="m-0 mt-1">{q.text}</p>
                          <p className="m-0 text-[var(--muted)]">→ {q.answer}</p>
                        </div>
                      ))
                    )}
                  </div>
                </>
              )}
            </Section>
          )}

          {/* "Wofür ist dein Quiz?" poll */}
          <Section title="Einsatzzweck (Umfrage im Generator)">
            {(() => {
              const answers = data.purposes ?? [];
              const total = answers.reduce((sum, p) => sum + p.count, 0);
              if (total === 0) {
                return <p className="text-sm text-[var(--muted)]">Noch keine Antworten im Zeitraum.</p>;
              }
              return (
                <>
                  {QUIZ_PURPOSES.map((key) => (
                    <FunnelBar
                      key={key}
                      label={QUIZ_PURPOSE_LABELS_DE[key]}
                      value={answers.find((p) => p.purpose === key)?.count ?? 0}
                      max={total}
                    />
                  ))}
                  <p className="text-xs text-[var(--muted)]">
                    {total} Antworten · eine pro Besuch · Anteil an allen Antworten
                  </p>
                </>
              );
            })()}
          </Section>

          {/* QR codes on final slide / answer sheet / category PDF */}
          <Section title="QR-Scans (Eigenes Quiz erstellen)">
            {(() => {
              const scans = data.qrScans ?? [];
              const total = scans.reduce((sum, q) => sum + q.count, 0);
              if (total === 0) {
                return <p className="text-sm text-[var(--muted)]">Noch keine Scans im Zeitraum.</p>;
              }
              return (
                <>
                  {(Object.values(QR_SOURCES) as QrSource[]).map((key) => (
                    <FunnelBar
                      key={key}
                      label={QR_SOURCE_LABELS_DE[key]}
                      value={scans.find((q) => q.src === key)?.count ?? 0}
                      max={total}
                    />
                  ))}
                  <p className="text-xs text-[var(--muted)]">
                    {total} Scans · ohne Bots und eigene Besuche
                  </p>
                </>
              );
            })()}
          </Section>

          {/* Downloads by format */}
          <Section title="Downloads nach Format">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <Kpi label="▶️ Im Browser präsentiert" value={data.totals.downloads.present ?? 0} />
              <Kpi label="🖥️ Präsentation" value={data.totals.downloads.slides} />
              <Kpi label="📄 Antwortbogen" value={data.totals.downloads.answerSheet} />
              <Kpi label="🗒️ Spickzettel" value={data.totals.downloads.cheatSheet} />
              <Kpi label="📚 Kategorie-PDF" value={data.totals.downloads.categoryPdf ?? 0} />
            </div>
            {(data.totals.downloads.unverified ?? 0) > 0 && (
              <p className="text-xs text-[var(--muted)]">
                Gezählt werden nur Downloads aus einem Besuch auf der Seite. Zusätzlich{' '}
                {data.totals.downloads.unverified} Abrufe ohne Besuchs-ID (Direktaufrufe der
                PDF-Adresse, meist Bots) — nicht mitgezählt.
              </p>
            )}
          </Section>

          <div className="grid md:grid-cols-2 gap-8">
            <ListSection
              title="Meistbesuchte Seiten"
              rows={data.topPages.map((p) => [p.path, `${p.views} Aufrufe`, `${p.sessions} Sessions`])}
              emptyText="Noch keine Seitenaufrufe im Zeitraum."
            />
            <ListSection
              title="Einstiegsseiten"
              rows={data.entryPages.map((p) => [p.path, `${p.entries} Einstiege`])}
              emptyText="Noch keine Einstiege erfasst."
            />
            <ListSection
              title="Externe Referrer"
              rows={data.referrers.map((r) => [r.referrer, String(r.count)])}
              emptyText="Keine externen Referrer im Zeitraum."
            />
            <ListSection
              title="Länder"
              rows={(data.countries ?? []).map((c) => [
                countryLabel(c.country),
                `${c.views} Aufrufe`,
                `${c.sessions} Sessions`,
              ])}
              emptyText="Noch keine Länderdaten — werden seit dem letzten Update erfasst (Land aus IP via geojs.io, ohne IP-Speicherung; Fallback: Browser-Sprache)."
              footnote="Land über geojs.io aus der IP ermittelt (wird nicht gespeichert); Fallback: Browser-Sprache. Bis Ende 2026 sind GB und US zu hoch: Besuche mit nur einer Seite wurden nach der Browser-Sprache gezählt."
            />
            <ListSection
              title="Geräte"
              rows={(data.devices ?? []).map((d) => [
                deviceLabel(d.device),
                `${d.views} Aufrufe`,
                `${d.sessions} Sessions`,
              ])}
              emptyText="Noch keine Gerätedaten — werden seit dem letzten Update erfasst."
            />
            <ListSection
              title="Sprachen (URL)"
              rows={(data.locales ?? []).map((l) => [
                l.locale === '—' ? '— (ohne Präfix)' : l.locale.toUpperCase(),
                `${l.views} Aufrufe`,
                `${l.sessions} Sessions`,
              ])}
              emptyText="Noch keine Daten im Zeitraum."
            />
            <ListSection
              title="Seitenfluss (von → nach)"
              rows={data.transitions.map((t) => [`${t.from} → ${t.to}`, String(t.count)])}
              emptyText="Noch keine Übergänge erfasst."
            />
          </div>

          <ListSection
            title="⚑ Gemeldete Fragen"
            rows={(data.reportedQuestions ?? []).map((r) => [
              r.text ? `#${r.questionId} ${r.text} → ${r.answer ?? ''}` : `#${r.questionId} (Frage gelöscht)`,
              `${r.reports}× · zuletzt ${r.lastReport}`,
            ])}
            emptyText="Keine Meldungen im Zeitraum. 🎉"
          />
        </>
      ) : (
        <p className="text-[var(--muted)]">Keine Daten verfügbar.</p>
      )}
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="bg-[var(--dark-card)] border border-[var(--dark-border)] rounded-xl p-4">
      <p className="text-xs text-[var(--muted)] mb-1">{label}</p>
      <p className="text-2xl font-bold text-[var(--gold)]">{value}</p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-[var(--dark-card)] border border-[var(--dark-border)] rounded-xl p-5 space-y-3">
      <h2 className="text-sm font-bold text-[var(--muted)] uppercase tracking-wide">{title}</h2>
      {children}
    </section>
  );
}

function FunnelBar({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-40 shrink-0 text-[var(--muted)]">{label}</span>
      <div className="flex-1 h-6 bg-[var(--background)] rounded overflow-hidden">
        <div className="h-full bg-[var(--gold)] opacity-80" style={{ width: `${pct}%` }} />
      </div>
      <span className="w-28 shrink-0 text-right">
        {value} <span className="text-[var(--muted)]">({pct.toFixed(1)}%)</span>
      </span>
    </div>
  );
}

// ISO country code → flag emoji + German name (client-side, no data needed).
function countryLabel(code: string): string {
  const cc = code.toUpperCase();
  const flag =
    /^[A-Z]{2}$/.test(cc) &&
    String.fromCodePoint(
      0x1f1e6 + cc.charCodeAt(0) - 65,
      0x1f1e6 + cc.charCodeAt(1) - 65
    );
  let name = cc;
  try {
    name = new Intl.DisplayNames(['de'], { type: 'region' }).of(cc) ?? cc;
  } catch {
    // unknown code — show it raw
  }
  return flag ? `${flag} ${name}` : name;
}

function deviceLabel(device: string): string {
  switch (device) {
    case 'mobile':
      return '📱 Mobil';
    case 'desktop':
      return '🖥️ Computer';
    case 'tablet':
      return '📲 Tablet';
    default:
      return '❔ Unbekannt';
  }
}

const LIST_PREVIEW = 10;

// Section with a table capped at LIST_PREVIEW rows; the full list opens in a
// modal so the dashboard stays scannable.
function ListSection({
  title,
  rows,
  emptyText,
  footnote,
}: {
  title: string;
  rows: string[][];
  emptyText: string;
  footnote?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <Section title={title}>
      {rows.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">{emptyText}</p>
      ) : (
        <>
          <SimpleTable rows={rows.slice(0, LIST_PREVIEW)} />
          {footnote && <p className="text-xs text-[var(--muted)] opacity-70">{footnote}</p>}
          {rows.length > LIST_PREVIEW && (
            <button
              onClick={() => setOpen(true)}
              className="mt-1 text-sm text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors"
            >
              Alle {rows.length} anzeigen →
            </button>
          )}
        </>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[85vh] overflow-hidden flex flex-col bg-[var(--dark-card)] border border-[var(--dark-border)] rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--dark-border)]">
              <h2 className="text-sm font-bold text-[var(--muted)] uppercase tracking-wide">
                {title} · {rows.length}
              </h2>
              <button
                onClick={() => setOpen(false)}
                aria-label="Schließen"
                className="w-8 h-8 rounded-lg border border-[var(--dark-border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--gold)] transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="overflow-y-auto px-6 py-4">
              <SimpleTable rows={rows} />
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}

function SimpleTable({ rows }: { rows: string[][] }) {
  return (
    <table className="w-full text-sm">
      <tbody>
        {rows.map((cells, i) => (
          <tr key={i} className="border-b border-[var(--dark-border)] last:border-0">
            {cells.map((c, j) => (
              <td
                key={j}
                className={`py-1.5 ${j === 0 ? 'text-[var(--foreground)] break-all' : 'text-[var(--muted)] text-right whitespace-nowrap pl-3'}`}
              >
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

type SeriesKey = 'pageviews' | 'sessions' | 'generated' | 'downloads';

const SERIES: { key: SeriesKey; color: string; label: string }[] = [
  { key: 'pageviews', color: '#d4a843', label: 'Seitenaufrufe' },
  { key: 'sessions', color: '#4ade80', label: 'Sessions' },
  { key: 'generated', color: '#60a5fa', label: 'Quizze' },
  { key: 'downloads', color: '#f472b6', label: 'Downloads' },
];

const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

function formatDay(iso: string, withWeekday = false) {
  const d = new Date(`${iso}T00:00:00`);
  const short = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.`;
  return withWeekday ? `${WEEKDAYS[d.getDay()]} ${short}${d.getFullYear()}` : short;
}

function DailyChart({ daily }: { daily: Analytics['daily'] }) {
  const W = 900;
  const H = 220;
  const PAD_X = 34;
  const PAD_T = 14;
  const PAD_B = 26;
  const svgRef = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  // Trailing moving average over complete days. 7 is the default: traffic
  // has a strong weekday/weekend rhythm that a 3-day window still shows.
  const [win, setWin] = useState<0 | 3 | 7>(7);

  const max = Math.max(...daily.map((d) => d.pageviews), 1);
  const x = (i: number) => PAD_X + (i / Math.max(daily.length - 1, 1)) * (W - PAD_X * 2);
  const y = (v: number) => H - PAD_B - (v / max) * (H - PAD_T - PAD_B);
  // The last bucket is the still-running current day — connecting it to the
  // line makes every morning look like a crash, so the lines stop at
  // yesterday and today renders as detached dots.
  const todayIdx = daily.length - 1;
  const line = (key: SeriesKey) =>
    daily
      .slice(0, -1)
      .map((d, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(d[key]).toFixed(1)}`)
      .join(' ');
  // Average of the `win` complete days ending at i (today excluded); null
  // until a full window exists, so the curve never shows a partial average.
  const avgAt = (key: SeriesKey, i: number): number | null => {
    if (!win || i < win - 1 || i >= todayIdx) return null;
    let sum = 0;
    for (let j = i - win + 1; j <= i; j++) sum += daily[j][key];
    return sum / win;
  };
  const smoothLine = (key: SeriesKey) =>
    daily
      .map((_, i) => avgAt(key, i))
      .map((v, i) => (v === null ? null : [x(i), y(v)]))
      .filter((p): p is number[] => p !== null)
      .map(([px, py], k) => `${k === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`)
      .join(' ');

  // Nearest day under the cursor, in viewBox coordinates.
  const onMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const vx = ((e.clientX - rect.left) / rect.width) * W;
    const i = Math.round(((vx - PAD_X) / (W - PAD_X * 2)) * (daily.length - 1));
    setHover(Math.max(0, Math.min(daily.length - 1, i)));
  };

  // ~6 x-axis ticks, always including first and last day.
  const tickStep = Math.max(1, Math.ceil(daily.length / 6));
  const ticks = daily
    .map((_, i) => i)
    .filter((i) => i % tickStep === 0 || i === daily.length - 1);

  const gridValues = [max, Math.round(max / 2)];
  const h = hover !== null ? daily[hover] : null;
  // Tooltip on the other side of the crosshair when near the right edge.
  const tooltipLeftPct = hover !== null ? (x(hover) / W) * 100 : 0;
  const tooltipFlip = tooltipLeftPct > 62;

  return (
    <div className="relative">
      <div className="mb-2 flex items-center justify-end gap-1 text-xs">
        <span className="mr-1 text-[var(--muted)]">Glättung:</span>
        {([0, 3, 7] as const).map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setWin(w)}
            className={`rounded-md border px-2 py-0.5 ${
              win === w
                ? 'border-[var(--gold)] text-[var(--gold)]'
                : 'border-[var(--dark-border)] text-[var(--muted)] hover:text-[var(--foreground)]'
            }`}
          >
            {w === 0 ? 'Aus' : `${w} Tage Ø`}
          </button>
        ))}
      </div>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full cursor-crosshair"
        onMouseMove={onMove}
        onMouseLeave={() => setHover(null)}
      >
        {/* Grid + y labels */}
        <line x1={PAD_X} y1={H - PAD_B} x2={W - PAD_X} y2={H - PAD_B} stroke="var(--dark-border)" />
        {gridValues.map((v) => (
          <g key={v}>
            <line
              x1={PAD_X}
              y1={y(v)}
              x2={W - PAD_X}
              y2={y(v)}
              stroke="var(--dark-border)"
              strokeDasharray="3 5"
            />
            <text x={PAD_X - 6} y={y(v) + 3} fontSize="10" fill="var(--muted)" textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        {/* X ticks */}
        {ticks.map((i) => (
          <text
            key={i}
            x={x(i)}
            y={H - 8}
            fontSize="10"
            fill="var(--muted)"
            textAnchor={i === 0 ? 'start' : i === daily.length - 1 ? 'end' : 'middle'}
          >
            {formatDay(daily[i].day)}
          </text>
        ))}
        {/* Series (lines end yesterday; today = dots) */}
        {SERIES.map((s) => (
          <path
            key={s.key}
            d={line(s.key)}
            fill="none"
            stroke={s.color}
            strokeWidth={win ? 1.25 : 2}
            opacity={win ? 0.3 : 1}
          />
        ))}
        {/* Moving average on top of the faded daily values */}
        {win > 0 &&
          SERIES.map((s) => (
            <path
              key={`avg-${s.key}`}
              d={smoothLine(s.key)}
              fill="none"
              stroke={s.color}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          ))}
        {SERIES.map((s) => (
          <circle
            key={`today-${s.key}`}
            cx={x(todayIdx)}
            cy={y(daily[todayIdx][s.key])}
            r="3"
            fill={s.color}
            opacity="0.9"
          />
        ))}
        {/* Hover crosshair + points */}
        {hover !== null && (
          <g>
            <line
              x1={x(hover)}
              y1={PAD_T}
              x2={x(hover)}
              y2={H - PAD_B}
              stroke="var(--muted)"
              strokeWidth="1"
              strokeDasharray="2 3"
            />
            {SERIES.map((s) => (
              <circle
                key={s.key}
                cx={x(hover)}
                cy={y(daily[hover][s.key])}
                r="3.5"
                fill={s.color}
                stroke="var(--dark-card)"
                strokeWidth="1.5"
              />
            ))}
          </g>
        )}
      </svg>

      {/* Tooltip */}
      {h && (
        <div
          className="pointer-events-none absolute top-1 z-10 rounded-lg border border-[var(--dark-border)] bg-[var(--background)] px-3 py-2 text-xs shadow-xl"
          style={
            tooltipFlip
              ? { right: `${100 - tooltipLeftPct}%`, marginRight: 10 }
              : { left: `${tooltipLeftPct}%`, marginLeft: 10 }
          }
        >
          <p className="mb-1 font-bold text-[var(--foreground)]">{formatDay(h.day, true)}</p>
          {SERIES.map((s) => (
            <p key={s.key} className="flex items-center gap-2 text-[var(--muted)]">
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: s.color }} />
              {s.label}
              <span className="ml-auto pl-4 font-mono text-[var(--foreground)]">
                {h[s.key]}
                {(() => {
                  const a = hover !== null ? avgAt(s.key, hover) : null;
                  return a === null ? null : (
                    <span className="text-[var(--muted)]"> · Ø {a.toFixed(a < 20 ? 1 : 0)}</span>
                  );
                })()}
              </span>
            </p>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-4 mt-2 text-xs text-[var(--muted)]">
        {SERIES.map((s) => (
          <span key={s.key} className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-0.5" style={{ background: s.color }} />
            {s.label}
          </span>
        ))}
        <span className="opacity-70">· heutiger (laufender) Tag als Punkte</span>
      </div>
    </div>
  );
}
