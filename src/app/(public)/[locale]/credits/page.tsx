import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Card from '@/components/ds/Card';
import { CREDITS } from '@/content/pages/credits';
import { BackHome, Ext, pageLocale, staticPageMetadata } from '@/content/pages/shared';

// Copy lives in src/content/pages/credits.tsx. Each locale's page is its own
// canonical (the content is translated).
const PATH = '/credits';

const CC_BY_SA = 'https://creativecommons.org/licenses/by-sa/4.0/';
const CC_BY_SA_NAME = 'Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)';

// Third-party sources of part of the question database. Licence names are the
// sources' own (English) wording and stay untranslated.
const SOURCES = [
  { name: 'Open Trivia Database', href: 'https://opentdb.com/', label: 'opentdb.com' },
  {
    name: 'OpenTriviaQA',
    href: 'https://github.com/uberspot/OpenTriviaQA',
    label: 'github.com/uberspot/OpenTriviaQA',
  },
] as const;

const h2Cls = 'font-display text-xl font-bold text-[var(--text-strong)]';
const mutedCls = 'text-sm leading-relaxed text-[var(--text-muted)]';
const bodyCls = 'text-sm leading-relaxed text-[var(--text-body)]';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = pageLocale((await params).locale);
  const c = CREDITS[locale];
  return staticPageMetadata(locale, PATH, c.metaTitle, c.metaDescription);
}

export default async function CreditsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = pageLocale((await params).locale);
  setRequestLocale(locale);
  const c = CREDITS[locale];

  return (
    <main className="mx-auto max-w-container-narrow px-6 py-16">
      <h1 className="mb-8 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--text-strong)]">
        {c.title}
      </h1>

      <div className="space-y-8">
        {/* Licence of our own question content (decided 2026-11-15). */}
        <Card padding="lg" className="space-y-3">
          <h2 className={h2Cls}>{c.licenceHeading}</h2>
          <p className={mutedCls}>{c.licenceBody}</p>
          <p className={mutedCls}>
            {c.attributionIntro}{' '}
            <span className="font-mono text-[var(--text-strong)]">{c.attributionLine}</span>
          </p>
          <p className={mutedCls}>{c.notCovered}</p>
        </Card>

        <p className={bodyCls}>{c.howMade}</p>

        <p className={bodyCls}>{c.sourcesIntro}</p>

        {SOURCES.map((s) => (
          <Card key={s.name} padding="lg" className="space-y-3">
            <h2 className={h2Cls}>{s.name}</h2>
            <p className={mutedCls}>
              <Ext href={s.href}>{s.label}</Ext> — {c.licensedUnder}{' '}
              <Ext href={CC_BY_SA}>{CC_BY_SA_NAME}</Ext>
            </p>
          </Card>
        ))}

        <Card padding="lg" className="space-y-3">
          <h2 className={h2Cls}>Wikidata</h2>
          <p className={mutedCls}>
            <Ext href="https://www.wikidata.org/">wikidata.org</Ext> — {c.cc0.before}{' '}
            <span className="text-[var(--text-strong)]">Creative Commons CC0</span>
            {c.cc0.after && ` ${c.cc0.after}`}
          </p>
        </Card>

        <p className={bodyCls}>{c.translatedNote}</p>

        {/* AI disclosure — required by e.g. Deutscher Bildungsserver; also
            states the human-approval promise that is part of the brand. */}
        <Card padding="lg" className="space-y-3">
          <h2 className={h2Cls}>{c.aiHeading}</h2>
          <p className={mutedCls}>{c.aiBody}</p>
        </Card>

        {/* License summary */}
        <div className="rounded-ds-lg border border-[var(--border-subtle)] bg-[var(--bg-sunken)] p-5 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
          <p className="mb-2 font-bold text-[var(--text-strong)]">{c.summaryHeading}</p>
          <p className="mb-2">{c.summaryGrant}</p>
          <p className="mb-2">{c.summaryConditions}</p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <strong className="text-[var(--text-strong)]">{c.attributionTerm}</strong> — {c.attributionText}
            </li>
            <li>
              <strong className="text-[var(--text-strong)]">{c.shareAlikeTerm}</strong> — {c.shareAlikeText}
            </li>
          </ul>
          <p className="mt-3">
            {c.fullText}{' '}
            <Ext href={`${CC_BY_SA}legalcode`}>creativecommons.org/licenses/by-sa/4.0/legalcode</Ext>
          </p>
        </div>

        <BackHome locale={locale} />
      </div>
    </main>
  );
}
