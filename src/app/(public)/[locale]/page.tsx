import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { query } from '@/lib/db';
import {
  SOURCE_LOCALE,
  OG_LOCALE,
  localeAlternates,
  MIN_QUESTIONS_PER_CATEGORY as MIN_QUESTIONS,
  type Locale,
} from '@/config/locales';
import LandingHero from '@/components/landing/LandingHero';
import AudienceStrip from '@/components/landing/AudienceStrip';
import CategorySection from '@/components/landing/CategorySection';
import SampleQuestions from '@/components/landing/SampleQuestions';
import HowItWorks from '@/components/landing/HowItWorks';
import DemoQuiz from '@/components/landing/DemoQuiz';
import CtaBand from '@/components/landing/CtaBand';
import SeasonalTeaser from '@/components/SeasonalTeaser';
import { isDemoStorageReady } from '@/lib/demo-deck';
import { FESTIVE_SLUG, isFestiveSeason } from '@/lib/festive';
import { overCount } from '@/lib/question-count';
import { inSourceLocale } from '@/lib/question-visibility';
import type { CategoryChip, SampleQuestion } from '@/components/landing/types';
import { socialImageMeta } from '@/lib/og';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const social = socialImageMeta(locale, t('title'));
  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `/${locale}`,
      languages: localeAlternates(''),
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `/${locale}`,
      siteName: 'PubQuizPlanner',
      locale: OG_LOCALE[locale as Locale] ?? OG_LOCALE[SOURCE_LOCALE],
      type: 'website',
      images: social.images,
    },
    twitter: social.twitter,
  };
}

async function getLandingData(locale: string) {
  const translated = locale !== SOURCE_LOCALE;

  const [categories, sampleQuestions] = await Promise.all([
    translated
      ? query<CategoryChip>(
          `SELECT c.slug, ct.name AS name_de, c.icon, COUNT(q.id)::int AS question_count
           FROM categories c
           JOIN category_translations ct ON ct.category_id = c.id AND ct.locale = $2
           JOIN questions q ON q.category_id = c.id AND q.status = 'approved'
           JOIN question_translations t ON t.question_id = q.id
             AND t.locale = $2 AND t.status IN ('machine', 'reviewed')
           GROUP BY c.id, ct.name
           HAVING COUNT(q.id) >= $1
           ORDER BY c.sort_order`,
          [MIN_QUESTIONS, locale]
        )
      : query<CategoryChip>(
          `SELECT c.slug, c.name_de, c.icon, COUNT(q.id)::int AS question_count
           FROM categories c
           JOIN questions q ON q.category_id = c.id AND q.status = 'approved'
             AND ${inSourceLocale()}
           GROUP BY c.id
           HAVING COUNT(q.id) >= $1
           ORDER BY c.sort_order`,
          [MIN_QUESTIONS]
        ),
    translated
      ? query<SampleQuestion>(
          `SELECT t.text AS text_de, t.answer AS answer_de, t.fun_fact AS fun_fact_de,
                  ct.name AS category_name_de, c.icon AS category_icon, c.slug AS category_slug
           FROM questions q
           JOIN question_translations t ON t.question_id = q.id
             AND t.locale = $1 AND t.status IN ('machine', 'reviewed')
           JOIN categories c ON c.id = q.category_id
           JOIN category_translations ct ON ct.category_id = c.id AND ct.locale = $1
           WHERE q.status = 'approved' AND t.fun_fact IS NOT NULL
           ORDER BY q.is_highlight DESC, RANDOM()
           LIMIT 3`,
          [locale]
        )
      : query<SampleQuestion>(
          `SELECT q.text_de, q.answer_de, q.fun_fact_de,
                  c.name_de as category_name_de, c.icon as category_icon, c.slug AS category_slug
           FROM questions q
           JOIN categories c ON c.id = q.category_id
           WHERE q.status = 'approved' AND q.fun_fact_de IS NOT NULL AND ${inSourceLocale()}
           ORDER BY q.is_highlight DESC, RANDOM()
           LIMIT 3`
        ),
  ]);

  // Same definition as the /fragen index: questions in visible categories.
  const totalCount = categories.reduce((sum, c) => sum + c.question_count, 0);
  const displayCount = overCount(totalCount);

  return { displayCount, categories, sampleQuestions };
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  let displayCount = 1250;
  let categories: CategoryChip[] = [];
  let sampleQuestions: SampleQuestion[] = [];

  try {
    const data = await getLandingData(locale);
    // Keep the 1250 fallback only for a failed DB call; a real total of 0–50
    // must not be inflated.
    displayCount = data.displayCount;
    categories = data.categories;
    sampleQuestions = data.sampleQuestions;
  } catch {
    // Fallback to hardcoded values if DB is unavailable
  }

  // Only surface the demo once its storage exists (migration applied) — keeps
  // the homepage unbroken before then. Never throws.
  const demoReady = await isDemoStorageReady().catch(() => false);

  // Seasonal festive layer (see src/lib/festive.ts).
  const festive = isFestiveSeason();
  const xmasLive = categories.some((c) => c.slug === FESTIVE_SLUG);

  return (
    <main className="min-h-screen">
      <LandingHero
        locale={locale}
        displayCount={displayCount}
        festive={festive}
        xmasLive={xmasLive}
      />
      {/* Renders only in season, once the category is live in this locale */}
      <div className="mx-auto max-w-container px-5 pb-[60px] empty:hidden sm:px-6 nav:pb-[72px]">
        <SeasonalTeaser locale={locale} categories={categories} />
      </div>
      <AudienceStrip locale={locale} />
      <DemoQuiz locale={locale} demoReady={demoReady} />
      <CategorySection
        locale={locale}
        categories={categories}
        displayCount={displayCount}
        leadSlug={festive ? FESTIVE_SLUG : undefined}
      />
      <SampleQuestions locale={locale} questions={sampleQuestions} />
      <HowItWorks locale={locale} />
      <CtaBand locale={locale} festive={festive} />
    </main>
  );
}
