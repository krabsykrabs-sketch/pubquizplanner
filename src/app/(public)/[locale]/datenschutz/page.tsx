import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { DATENSCHUTZ } from '@/content/pages/datenschutz';
import { BackHome, GermanBindingNote, OPERATOR, pageLocale, staticPageMetadata } from '@/content/pages/shared';

// Copy lives in src/content/pages/datenschutz.tsx. German is legally binding;
// other locales show a translation plus a note linking to the German page.
// Each locale's page is its own canonical (the content is translated).
const PATH = '/datenschutz';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = pageLocale((await params).locale);
  const c = DATENSCHUTZ[locale];
  return staticPageMetadata(locale, PATH, c.metaTitle, c.metaDescription);
}

export default async function DatenschutzPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = pageLocale((await params).locale);
  setRequestLocale(locale);
  const c = DATENSCHUTZ[locale];

  return (
    <main className="mx-auto max-w-container-narrow px-6 py-16">
      <h1 className="mb-8 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--text-strong)]">
        {c.title}
      </h1>

      <GermanBindingNote locale={locale} germanHref={`/de${PATH}`} />

      <div className="space-y-8 text-sm leading-relaxed text-[var(--text-body)]">
        <section>
          <h2 className="mb-3 font-display text-lg font-bold text-[var(--text-strong)]">{c.controllerHeading}</h2>
          <p>{OPERATOR.name}</p>
          <p>{OPERATOR.street}</p>
          <p>
            {OPERATOR.city}, {c.country}
          </p>
          <p className="mt-2">
            {c.emailLabel}: {OPERATOR.email}
          </p>
        </section>

        {c.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="mb-3 font-display text-lg font-bold text-[var(--text-strong)]">{s.heading}</h2>
            <div className="space-y-2">{s.content}</div>
          </section>
        ))}

        <BackHome locale={locale} />
      </div>
    </main>
  );
}
