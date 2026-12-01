import { isLocale, type Locale } from '@/config/locales';

// How a category name reads INSIDE a sentence, per locale. Display names
// (categories.name_de / category_translations.name) are capitalised labels for
// chips and tiles ("Años 90", "Musique", "Lata 90."); dropped verbatim into copy
// they read badly ("Preguntas de quiz de Años 90"). Templates in the message
// catalogs therefore take:
//
//   {topic}    – the in-sentence phrase INCLUDING its preposition, so each
//                language can pick the natural one per category
//                (fr "de culture générale" / "sur la musique",
//                 pl "z historii" / "o muzyce", es "de los años 90").
//   {compound} – German only: the first part of a "…-Quizfragen" compound
//                ("Musik", "Weihnachts", "90er-Jahre"), or "none" when the
//                category has no natural compound and the template should
//                fall back to "Quizfragen {topic}" (ICU select).
//   {name}     – the plain display name, for title-style uses.
//
// Slugs are the canonical German category slugs from the DB. A slug missing
// from a locale's map falls back to a neutral "category X" phrase, so new
// categories never break a page — they just read a bit more formally.

export interface CategoryPhrase {
  topic: string;
  /** de only: compound prefix for "{compound}-Quizfragen". */
  compound?: string;
}

const CATEGORY_PHRASES: Record<Locale, Record<string, CategoryPhrase>> = {
  de: {
    allgemeinwissen: { topic: 'zum Allgemeinwissen', compound: 'Allgemeinwissen' },
    sport: { topic: 'zum Sport', compound: 'Sport' },
    geschichte: { topic: 'zur Geschichte', compound: 'Geschichts' },
    geographie: { topic: 'zur Geographie', compound: 'Geographie' },
    'film-tv': { topic: 'zu Film & TV', compound: 'Film- & TV' },
    musik: { topic: 'zur Musik', compound: 'Musik' },
    wissenschaft: { topic: 'zu Wissenschaft & Natur' },
    'essen-trinken': { topic: 'zu Essen & Trinken' },
    literatur: { topic: 'zur Literatur', compound: 'Literatur' },
    'kunst-kultur': { topic: 'zu Kunst & Kultur', compound: 'Kunst- & Kultur' },
    technik: { topic: 'zur Technik', compound: 'Technik' },
    popkultur: { topic: 'zur Popkultur', compound: 'Popkultur' },
    sprache: { topic: 'zu Sprache & Wörtern' },
    'logik-mathe': { topic: 'zu Logik & Mathe', compound: 'Logik- & Mathe' },
    weihnachten: { topic: 'zu Weihnachten', compound: 'Weihnachts' },
    '90er': { topic: 'zu den 90ern', compound: '90er-Jahre' },
    silvester: { topic: 'zu Silvester', compound: 'Silvester' },
    // No natural compound: "Quizfragen zum Jahresrückblick 2026".
    'jahresrueckblick-2026': { topic: 'zum Jahresrückblick 2026' },
  },
  nl: {
    allgemeinwissen: { topic: 'over algemene kennis' },
    sport: { topic: 'over sport' },
    geschichte: { topic: 'over geschiedenis' },
    geographie: { topic: 'over geografie' },
    'film-tv': { topic: 'over film & tv' },
    musik: { topic: 'over muziek' },
    wissenschaft: { topic: 'over wetenschap & natuur' },
    'essen-trinken': { topic: 'over eten & drinken' },
    literatur: { topic: 'over literatuur' },
    'kunst-kultur': { topic: 'over kunst & cultuur' },
    technik: { topic: 'over techniek' },
    popkultur: { topic: 'over popcultuur' },
    sprache: { topic: 'over taal' },
    'logik-mathe': { topic: 'over logica & wiskunde' },
    weihnachten: { topic: 'over kerst' },
    '90er': { topic: 'over de jaren 90' },
    silvester: { topic: 'over oud en nieuw' },
    'jahresrueckblick-2026': { topic: 'over het jaar 2026' },
  },
  pl: {
    allgemeinwissen: { topic: 'z wiedzy ogólnej' },
    sport: { topic: 'o sporcie' },
    geschichte: { topic: 'z historii' },
    geographie: { topic: 'z geografii' },
    'film-tv': { topic: 'o filmie i telewizji' },
    musik: { topic: 'o muzyce' },
    wissenschaft: { topic: 'o nauce i przyrodzie' },
    'essen-trinken': { topic: 'o jedzeniu i napojach' },
    literatur: { topic: 'z literatury' },
    'kunst-kultur': { topic: 'o sztuce i kulturze' },
    technik: { topic: 'o technice' },
    popkultur: { topic: 'o popkulturze' },
    sprache: { topic: 'o języku' },
    'logik-mathe': { topic: 'z logiki i matematyki' },
    weihnachten: { topic: 'o Bożym Narodzeniu' },
    '90er': { topic: 'o latach 90.' },
    silvester: { topic: 'na sylwestra' },
    'jahresrueckblick-2026': { topic: 'o roku 2026' },
  },
  sv: {
    allgemeinwissen: { topic: 'i allmänbildning' },
    sport: { topic: 'om sport' },
    geschichte: { topic: 'om historia' },
    geographie: { topic: 'om geografi' },
    'film-tv': { topic: 'om film & tv' },
    musik: { topic: 'om musik' },
    wissenschaft: { topic: 'om vetenskap & natur' },
    'essen-trinken': { topic: 'om mat & dryck' },
    literatur: { topic: 'om litteratur' },
    'kunst-kultur': { topic: 'om konst & kultur' },
    technik: { topic: 'om teknik' },
    popkultur: { topic: 'om popkultur' },
    sprache: { topic: 'om språk' },
    'logik-mathe': { topic: 'om logik & matematik' },
    weihnachten: { topic: 'om jul' },
    '90er': { topic: 'om 90-talet' },
    silvester: { topic: 'om nyår' },
    'jahresrueckblick-2026': { topic: 'om året 2026' },
  },
  fr: {
    allgemeinwissen: { topic: 'de culture générale' },
    sport: { topic: 'sur le sport' },
    geschichte: { topic: "d'histoire" },
    geographie: { topic: 'de géographie' },
    'film-tv': { topic: 'sur le cinéma et la télé' },
    musik: { topic: 'sur la musique' },
    wissenschaft: { topic: 'sur les sciences et la nature' },
    'essen-trinken': { topic: 'sur la cuisine et les boissons' },
    literatur: { topic: 'de littérature' },
    'kunst-kultur': { topic: "sur l'art et la culture" },
    technik: { topic: 'sur la technologie' },
    popkultur: { topic: 'sur la culture pop' },
    sprache: { topic: 'sur la langue et les mots' },
    'logik-mathe': { topic: 'de logique et de maths' },
    weihnachten: { topic: 'sur Noël' },
    '90er': { topic: 'sur les années 90' },
    silvester: { topic: 'sur le Nouvel An' },
    'jahresrueckblick-2026': { topic: "sur l'année 2026" },
  },
  es: {
    allgemeinwissen: { topic: 'de cultura general' },
    sport: { topic: 'de deportes' },
    geschichte: { topic: 'de historia' },
    geographie: { topic: 'de geografía' },
    'film-tv': { topic: 'de cine y televisión' },
    musik: { topic: 'de música' },
    wissenschaft: { topic: 'de ciencia y naturaleza' },
    'essen-trinken': { topic: 'de comida y bebida' },
    literatur: { topic: 'de literatura' },
    'kunst-kultur': { topic: 'de arte y cultura' },
    technik: { topic: 'de tecnología' },
    popkultur: { topic: 'de cultura pop' },
    sprache: { topic: 'de lengua' },
    'logik-mathe': { topic: 'de lógica y matemáticas' },
    weihnachten: { topic: 'de Navidad' },
    '90er': { topic: 'de los años 90' },
    silvester: { topic: 'de Nochevieja' },
    'jahresrueckblick-2026': { topic: 'sobre el año 2026' },
  },
  pt: {
    allgemeinwissen: { topic: 'de cultura geral' },
    sport: { topic: 'de desporto' },
    geschichte: { topic: 'de história' },
    geographie: { topic: 'de geografia' },
    'film-tv': { topic: 'de cinema e televisão' },
    musik: { topic: 'de música' },
    wissenschaft: { topic: 'de ciência e natureza' },
    'essen-trinken': { topic: 'de comida e bebida' },
    literatur: { topic: 'de literatura' },
    'kunst-kultur': { topic: 'de arte e cultura' },
    technik: { topic: 'de tecnologia' },
    popkultur: { topic: 'de cultura pop' },
    sprache: { topic: 'sobre a língua' },
    'logik-mathe': { topic: 'de lógica e matemática' },
    weihnachten: { topic: 'de Natal' },
    '90er': { topic: 'dos anos 90' },
    silvester: { topic: 'para a passagem de ano' },
    'jahresrueckblick-2026': { topic: 'sobre o ano de 2026' },
  },
};

// SEO overrides used ONLY in <title>/meta description — not the on-page H1,
// breadcrumb or nav. They match how people actually search (Bing/Google Search
// Console terms): "mathematik" and "film und fernsehen" rather than the display
// forms "Mathe" and "TV"; "90er quiz fragen" rather than "90er-Jahre".
const CATEGORY_SEO_PHRASES: Partial<Record<Locale, Record<string, CategoryPhrase>>> = {
  de: {
    'logik-mathe': { topic: 'zu Mathematik & Logik' },
    'film-tv': { topic: 'zu Film & Fernsehen' },
    '90er': { topic: 'zu den 90ern', compound: '90er' },
  },
  sv: {
    // "nyårsquiz" / "quiz till nyårsafton".
    silvester: { topic: 'till nyårsafton' },
  },
  fr: {
    // "quiz réveillon du Nouvel An".
    silvester: { topic: 'pour le réveillon du Nouvel An' },
  },
};

// Neutral phrase for a slug a locale has no entry for (e.g. a brand-new category).
const FALLBACK_TOPIC: Record<Locale, (name: string) => string> = {
  de: (n) => `zum Thema „${n}“`,
  nl: (n) => `uit de categorie ‘${n}’`,
  pl: (n) => `z kategorii „${n}”`,
  sv: (n) => `i kategorin ”${n}”`,
  fr: (n) => `de la catégorie « ${n} »`,
  es: (n) => `de la categoría «${n}»`,
  pt: (n) => `da categoria «${n}»`,
};

/** ICU params for the category templates: { name, topic, compound }. */
export function categoryPhraseParams(
  locale: string,
  slug: string,
  displayName: string,
  { seo = false }: { seo?: boolean } = {}
): { name: string; topic: string; compound: string } {
  const loc: Locale = isLocale(locale) ? locale : 'de';
  const phrase =
    (seo ? CATEGORY_SEO_PHRASES[loc]?.[slug] : undefined) ?? CATEGORY_PHRASES[loc][slug];
  return {
    name: displayName,
    topic: phrase?.topic ?? FALLBACK_TOPIC[loc](displayName),
    compound: phrase?.compound ?? 'none',
  };
}
