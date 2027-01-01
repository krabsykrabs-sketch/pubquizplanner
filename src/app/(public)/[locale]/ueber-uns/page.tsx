import type { Metadata } from 'next';
import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import Card from '@/components/ds/Card';
import { query } from '@/lib/db';
import { questionsIndexPath } from '@/config/slugs';
import { BASE_URL, JsonLd, breadcrumbSchema } from '@/lib/structured-data';
import { UEBER_UNS } from '@/content/pages/ueber-uns';
import { B, INTL_TAG, linkCls, pageLocale, staticPageMetadata } from '@/content/pages/shared';

// "So entstehen unsere Quizfragen": who runs the site and how every question
// is made and checked — the trust signal (E-E-A-T) Google looks for, and the
// visible form of the human-approval promise. Copy per locale lives in
// src/content/pages/ueber-uns.tsx; each locale's page is its own canonical.
// Every number is read live from the database; the rules mirror
// scripts/quality-review/AUTHORING.md — keep the two in sync.
export const dynamic = 'force-dynamic';

const PATH = '/ueber-uns';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = pageLocale((await params).locale);
  const c = UEBER_UNS[locale];
  return staticPageMetadata(locale, PATH, c.metaTitle, c.metaDescription);
}

interface Stats {
  approved: number;
  rejected: number;
  reviewed: number;
  easy: number;
  medium: number;
  hard: number;
}

async function getStats(): Promise<Stats | null> {
  try {
    const rows = await query<{
      approved: string;
      rejected: string;
      reviewed: string;
      easy: string;
      medium: string;
      hard: string;
    }>(
      `SELECT count(*) FILTER (WHERE status = 'approved') AS approved,
              count(*) FILTER (WHERE status = 'rejected') AS rejected,
              count(*) FILTER (WHERE status IN ('approved', 'rejected', 'mc_candidate')) AS reviewed,
              count(*) FILTER (WHERE status = 'approved' AND difficulty = 1) AS easy,
              count(*) FILTER (WHERE status = 'approved' AND difficulty = 2) AS medium,
              count(*) FILTER (WHERE status = 'approved' AND difficulty = 3) AS hard
       FROM questions`
    );
    const r = rows[0];
    if (!r) return null;
    const n = (v: string) => parseInt(v) || 0;
    return {
      approved: n(r.approved),
      rejected: n(r.rejected),
      reviewed: n(r.reviewed),
      easy: n(r.easy),
      medium: n(r.medium),
      hard: n(r.hard),
    };
  } catch {
    return null; // page still renders, just without the numbers
  }
}

const pct = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 100) : 0);

const h2Cls = 'font-display text-xl font-bold text-[var(--text-strong)]';
const bodyCls = 'text-sm leading-relaxed text-[var(--text-muted)]';

export default async function UeberUnsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = pageLocale((await params).locale);
  setRequestLocale(locale);
  const c = UEBER_UNS[locale];
  const tag = INTL_TAG[locale];
  const fmt = (n: number) => n.toLocaleString(tag);
  const fmtPct = (n: number) =>
    new Intl.NumberFormat(tag, { style: 'percent', maximumFractionDigits: 0 }).format(n / 100);

  const stats = await getStats();
  const rejectRate = stats ? pct(stats.rejected, stats.reviewed) : 0;
  const pageUrl = `${BASE_URL}/${locale}${PATH}`;

  const aboutPage = {
    '@type': 'AboutPage',
    name: c.title,
    url: pageUrl,
    inLanguage: locale,
    isPartOf: { '@id': `${BASE_URL}/#website` },
  };
  const breadcrumb = breadcrumbSchema([
    { name: c.breadcrumbHome, url: `${BASE_URL}/${locale}` },
    { name: c.title, url: pageUrl },
  ]);

  return (
    <main className="mx-auto max-w-container-narrow px-6 py-16">
      <JsonLd data={[aboutPage, breadcrumb]} />
      <h1 className="mb-4 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--text-strong)] md:text-4xl">
        {c.title}
      </h1>
      <p className="mb-8 text-lg leading-relaxed text-[var(--text-body)]">{c.intro}</p>

      {stats && stats.reviewed > 0 && (
        <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {(
            [
              [fmt(stats.reviewed), c.statLabels.reviewed],
              [fmt(stats.approved), c.statLabels.approved],
              [fmtPct(rejectRate), c.statLabels.rejected],
            ] as const
          ).map(([value, label]) => (
            <Card key={label} padding="md" className="text-center">
              <p className="m-0 font-mono text-2xl font-semibold text-[var(--text-strong)]">{value}</p>
              <p className="m-0 text-sm text-[var(--text-muted)]">{label}</p>
            </Card>
          ))}
        </div>
      )}

      <div className="space-y-8">
        <Card padding="lg" className="space-y-3">
          <h2 className={h2Cls}>{c.sourcesHeading}</h2>
          <ul className={`${bodyCls} list-disc space-y-2 pl-5`}>
            {c.sources.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </Card>

        <Card padding="lg" className="space-y-3">
          <h2 className={h2Cls}>{c.rulesHeading}</h2>
          <ul className={`${bodyCls} list-disc space-y-2 pl-5`}>
            {c.rules.map((r) => (
              <li key={r.lead}>
                <B>{r.lead}</B> {r.text}
              </li>
            ))}
          </ul>
        </Card>

        <Card padding="lg" className="space-y-3">
          <h2 className={h2Cls}>{c.reviewHeading}</h2>
          <p className={bodyCls}>
            {c.reviewBody}
            {stats && stats.reviewed > 0 && (
              <>
                {' '}
                {c.reviewStats({
                  reviewed: fmt(stats.reviewed),
                  rejected: fmt(stats.rejected),
                  oneIn: rejectRate > 0 ? String(Math.round(100 / rejectRate)) : '–',
                })}
              </>
            )}
          </p>
          {stats && stats.approved > 0 && (
            <p className={bodyCls}>
              {c.difficulty({
                easy: fmtPct(pct(stats.easy, stats.approved)),
                medium: fmtPct(pct(stats.medium, stats.approved)),
                hard: fmtPct(pct(stats.hard, stats.approved)),
              })}
            </p>
          )}
        </Card>

        <Card padding="lg" className="space-y-3">
          <h2 className={h2Cls}>{c.errorsHeading}</h2>
          <p className={bodyCls}>{c.errorsBody}</p>
        </Card>

        <Card padding="lg" className="space-y-3">
          <h2 className={h2Cls}>{c.whoHeading}</h2>
          <p className={bodyCls}>{c.whoBody}</p>
          <p className={bodyCls}>{c.licenceBody}</p>
          <p className={bodyCls}>
            <Link href={questionsIndexPath(locale)} className={linkCls}>
              {c.allQuestions}
            </Link>{' '}
            ·{' '}
            <Link href={`/${locale}/generator`} data-gen-src="about" className={linkCls}>
              {c.createQuiz}
            </Link>
          </p>
        </Card>
      </div>
    </main>
  );
}
