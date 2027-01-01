import { ArrowRight, Zap } from 'lucide-react';
import Button from '@/components/ds/Button';
import FestiveLights from '@/components/FestiveLights';
import { FESTIVE_SLUG, NEW_YEAR_SLUG, seasonalPromoSlugs } from '@/lib/festive';
import { seasonalStrings } from '@/lib/seasonal-strings';
import { categoryIcon, categoryVisual } from '@/lib/category-visuals';
import { categoryPath } from '@/config/slugs';

// Seasonal call-out for the seasonal category on the home page, the
// questions hub (full) and every other category page (compact), in every
// locale that has copy for it (src/lib/seasonal-strings.ts). Links go to the
// localized category URL (/de/fragen/weihnachten, /nl/vragen/kerst, ...).
//
// Shows only while it's relevant (Christmas, New Year's Eve, year in review;
// dates in seasonalPromoSlugs) AND once the category is actually
// live in this locale, i.e. listed among the caller's active categories (>=
// MIN_QUESTIONS_PER_CATEGORY approved, and for non-German locales translated,
// questions). Before that it renders nothing, so it never links to a 404.
// When two promotions overlap, 'full' puts the second one below as a strip and
// 'compact' shows only the first.

// Christmas: pine with fairy lights. New Year's Eve: night sky with sparks.
const SPARKS: Record<string, string[]> = {
  [FESTIVE_SLUG]: [
    'radial-gradient(circle at 6% 18%, var(--yellow) 0 3px, transparent 4px)',
    'radial-gradient(circle at 38% 88%, #fff 0 2px, transparent 3px)',
    'radial-gradient(circle at 58% 12%, #fff 0 2px, transparent 3px)',
    'radial-gradient(circle at 72% 78%, var(--yellow) 0 3px, transparent 4px)',
    'radial-gradient(circle at 96% 30%, var(--amber-500) 0 3px, transparent 4px)',
  ],
  [NEW_YEAR_SLUG]: [
    'radial-gradient(circle at 6% 18%, var(--yellow) 0 3px, transparent 4px)',
    'radial-gradient(circle at 22% 80%, #FF8FB8 0 2px, transparent 3px)',
    'radial-gradient(circle at 38% 88%, #fff 0 2px, transparent 3px)',
    'radial-gradient(circle at 58% 12%, #7FD6B4 0 2px, transparent 3px)',
    'radial-gradient(circle at 72% 78%, var(--yellow) 0 3px, transparent 4px)',
    'radial-gradient(circle at 96% 30%, var(--amber-500) 0 3px, transparent 4px)',
    'radial-gradient(70% 140% at 85% 0%, rgba(255,207,74,0.18), transparent 60%)',
  ],
};

interface Props {
  locale: string;
  categories: { slug: string; count?: number; question_count?: number }[];
  className?: string;
  /** The category page this renders on: never promote a page on itself. */
  currentSlug?: string;
  /** 'compact': slim one-row strip for category pages, where the question
   *  list is what visitors came for and must stay near the top. */
  variant?: 'full' | 'compact';
}

export default function SeasonalTeaser({
  currentSlug,
  variant = 'full',
  className = '',
  ...props
}: Props) {
  const slugs = seasonalPromoSlugs().filter(
    (slug) =>
      slug !== currentSlug &&
      seasonalStrings(props.locale, slug) &&
      props.categories.some((c) => c.slug === slug)
  );
  if (slugs.length === 0) return null;
  if (variant === 'compact' || slugs.length === 1) {
    return <Promo {...props} slug={slugs[0]} variant={variant} className={className} />;
  }
  return (
    <div className={`space-y-4 ${className}`}>
      {slugs.map((slug, i) => (
        <Promo key={slug} {...props} slug={slug} variant={i === 0 ? 'full' : 'compact'} className="" />
      ))}
    </div>
  );
}

function Promo({
  locale,
  categories,
  className,
  variant,
  slug,
}: Required<Pick<Props, 'locale' | 'categories' | 'className' | 'variant'>> & { slug: string }) {
  const now = new Date();
  const copy = seasonalStrings(locale, slug);
  if (!copy) return null;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return null;
  const count = cat.count ?? cat.question_count;
  const href = categoryPath(copy.locale, slug);
  // In January the quiz still belongs to the year that just ended.
  const title = copy.title(now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear());
  const xmas = slug === FESTIVE_SLUG;
  const bg = xmas ? 'bg-[var(--pine)]' : 'bg-[var(--night-800)]';
  // Illustration if the category has one, else its Lucide glyph.
  const art = categoryVisual(slug)?.iconArt;
  const Glyph = categoryIcon(slug);
  const artEl = (img: string, glyph: string) =>
    art ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={art} alt="" className={`${img} shrink-0 -rotate-3 object-contain`} />
    ) : (
      <span
        aria-hidden
        className={`${img} inline-flex shrink-0 -rotate-3 items-center justify-center rounded-ds-lg bg-[var(--accent-soft)] text-[var(--yellow)]`}
      >
        <Glyph className={glyph} />
      </span>
    );

  if (variant === 'compact') {
    return (
      <a
        href={href}
        data-theme="dark"
        className={`group flex items-center gap-3 rounded-ds-lg border-2 border-[var(--warm-900)] ${bg} px-4 py-3 no-underline shadow-hard-sm transition-transform hover:-translate-y-px ${className}`}
        style={{ ['--edge-shadow' as string]: 'var(--warm-900)' }}
      >
        {artEl('h-11 w-11', 'h-6 w-6')}
        <span className="min-w-0 flex-1 text-sm leading-snug text-[var(--text-body)]">
          <strong className="font-display text-base font-extrabold text-white">
            {title}
          </strong>
          <span className="block sm:inline">
            <span className="hidden sm:inline"> · </span>
            {copy.compactLine(count)}
          </span>
        </span>
        <ArrowRight
          className="h-5 w-5 shrink-0 text-[var(--yellow)] transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </a>
    );
  }

  return (
    <section
      data-theme="dark"
      className={`relative overflow-hidden rounded-ds-xl border-2 border-[var(--warm-900)] ${bg} px-6 pb-6 shadow-hard md:px-8 md:pb-8 ${xmas ? 'pt-11 md:pt-12' : 'pt-6 md:pt-8'} ${className}`}
      style={{ ['--edge-shadow' as string]: 'var(--warm-900)' }}
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: (SPARKS[slug] ?? SPARKS[NEW_YEAR_SLUG]).join(', '),
        }}
      />
      {xmas && <FestiveLights onDark />}
      <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4 md:items-center md:gap-5">
          {artEl('h-16 w-16 md:-my-3 md:h-[124px] md:w-[124px]', 'h-8 w-8 md:h-14 md:w-14')}
          <div>
            <h2 className="mb-1 font-display text-2xl font-extrabold tracking-[-0.02em] text-white">
              {title}
            </h2>
            <p className="m-0 max-w-xl text-[var(--text-body)]">{copy.body(count)}</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
          <Button
            size="lg"
            href={`/${copy.locale}/generator?quick=1&cat=${slug}`}
            data-gen-src="seasonal_teaser"
            iconLeft={<Zap className="h-5 w-5" aria-hidden />}
          >
            {copy.quickCta}
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="!bg-[#FFFDF7] !text-[var(--warm-900)]"
            href={href}
            iconRight={<ArrowRight className="h-5 w-5" aria-hidden />}
          >
            {copy.browseCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
