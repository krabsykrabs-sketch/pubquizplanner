import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';
import { SOURCE_LOCALE, isLocale, type Locale } from '@/config/locales';

import { OG_SIZE as size } from '@/lib/og';

function localeOf(params?: { locale?: string }): Locale {
  const l = params?.locale;
  return isLocale(l) ? l : SOURCE_LOCALE;
}

// Served at a stable URL (/<locale>/og-image) instead of the opengraph-image
// file convention: pages that set their own `openGraph` would otherwise drop
// the inherited image, and the convention's URL carries a build hash. Every
// page references it via `socialImageMeta()` in src/lib/og.ts.

// "Tageslicht" brand: cream paper, navy ink, orange accent, yellow marker.
const PAPER = '#FBF6EA';
const INK = '#1A2238';
const MUTED = '#4B5368';
const ORANGE = '#F26B2A';
const ORANGE_TEXT = '#B5430F';
const YELLOW = '#FFCF4A';

// The homepage headline, per locale (landing.heroTitle without its markup).
const TAGLINES: Partial<Record<Locale, string>> = {
  de: 'Dein Quiz für Klassenzimmer, Konferenzraum und Kneipe.',
  nl: 'Jouw quiz voor klaslokaal, kantoor en kroeg.',
  pl: 'Twój quiz do szkoły, biura i pubu.',
  sv: 'Ditt quiz för klassrummet, kontoret och puben.',
  fr: 'Ton quiz pour la classe, le bureau et le bar.',
  es: 'Tu quiz para el aula, la oficina y el bar.',
  pt: 'O teu quiz para a sala de aula, o escritório e o bar.',
};

function Mark({ size: s }: { size: number }) {
  return (
    <div
      style={{
        width: s,
        height: s,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: INK,
        borderRadius: s * 0.28,
        transform: 'rotate(-6deg)',
      }}
    >
      <svg width={s * 0.62} height={s * 0.62} viewBox="0 0 24 24">
        <path
          d="M20 6 9 17l-5-5"
          fill="none"
          stroke={YELLOW}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const locale = localeOf(await params);
  const tagline = TAGLINES[locale] ?? TAGLINES[SOURCE_LOCALE];
  const t = await getTranslations({ locale, namespace: 'meta' });
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px 78px',
          background: PAPER,
          position: 'relative',
        }}
      >
        {/* yellow sun, top right */}
        <div
          style={{
            position: 'absolute',
            top: -200,
            right: -170,
            width: 460,
            height: 460,
            borderRadius: 460,
            background: YELLOW,
            display: 'flex',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <Mark size={76} />
          <div
            style={{
              display: 'flex',
              fontSize: 52,
              fontWeight: 800,
              color: INK,
              letterSpacing: '-0.02em',
            }}
          >
            PubQuiz<span style={{ color: ORANGE_TEXT }}>Planner</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              maxWidth: 980,
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: '-0.03em',
              color: INK,
            }}
          >
            {tagline}
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: MUTED, marginTop: 30 }}>
            {t('ogFeatures')}
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: 14,
            background: ORANGE,
            display: 'flex',
          }}
        />
      </div>
    ),
    { ...size }
  );
}
