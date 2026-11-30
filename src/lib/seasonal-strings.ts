import { isLocale, type Locale } from '@/config/locales';

// Copy for the seasonal Christmas promotion (hero badge, SeasonalTeaser on the
// home page, the questions hub and every category page). It lives here rather
// than in the message files because it only appears for a few weeks a year
// and needs real plural forms (Polish: 32 pytania / 35 pytań).
//
// A locale without an entry gets no promotion: seasonalStrings() returns null
// and the callers render nothing.

/** Count-dependent text. `{n}` is replaced by the formatted count; `none` is
 *  used when the caller has no count. Keys are Intl.PluralRules categories,
 *  `other` is the fallback. */
type Forms = { none: string; other: string } & Partial<
  Record<'zero' | 'one' | 'two' | 'few' | 'many', string>
>;

interface SeasonalCopy {
  /** Hero badge on the home page. */
  badge: string;
  /** Teaser heading; `{year}` is replaced by the current year. */
  title: string;
  /** One-line text of the compact strip on category pages. */
  compactLine: Forms;
  /** Body text of the full teaser (home page, questions hub). */
  body: Forms;
  /** Button: one click to a quiz of only Christmas questions. */
  quickCta: string;
  /** Button: open the Christmas category page. */
  browseCta: string;
}

const COPY: Partial<Record<Locale, SeasonalCopy>> = {
  de: {
    badge: 'Neu: Weihnachtsquiz',
    title: 'Weihnachtsquiz {year}',
    compactLine: {
      none: 'Fragen mit Antworten, als PDF oder fertige Präsentation',
      one: '{n} Frage mit Antwort, als PDF oder fertige Präsentation',
      other: '{n} Fragen mit Antworten, als PDF oder fertige Präsentation',
    },
    body: {
      none: 'Weihnachts-Quizfragen mit Antworten — für die Weihnachtsfeier im Büro, in der Schule oder zu Hause. Kostenlos als PDF oder fertige Präsentation.',
      one: '{n} Weihnachts-Quizfrage mit Antwort — für die Weihnachtsfeier im Büro, in der Schule oder zu Hause. Kostenlos als PDF oder fertige Präsentation.',
      other:
        '{n} Weihnachts-Quizfragen mit Antworten — für die Weihnachtsfeier im Büro, in der Schule oder zu Hause. Kostenlos als PDF oder fertige Präsentation.',
    },
    quickCta: 'Sofort-Weihnachtsquiz',
    browseCta: 'Fragen ansehen',
  },
  nl: {
    badge: 'Nieuw: kerstquiz',
    title: 'Kerstquiz {year}',
    compactLine: {
      none: 'Vragen met antwoorden, als pdf of kant-en-klare presentatie',
      one: '{n} vraag met antwoord, als pdf of kant-en-klare presentatie',
      other: '{n} vragen met antwoorden, als pdf of kant-en-klare presentatie',
    },
    body: {
      none: 'Kerstquizvragen met antwoorden — voor de kerstborrel op het werk, op school of thuis. Gratis als pdf of kant-en-klare presentatie.',
      one: '{n} kerstquizvraag met antwoord — voor de kerstborrel op het werk, op school of thuis. Gratis als pdf of kant-en-klare presentatie.',
      other:
        '{n} kerstquizvragen met antwoorden — voor de kerstborrel op het werk, op school of thuis. Gratis als pdf of kant-en-klare presentatie.',
    },
    quickCta: 'Direct een kerstquiz',
    browseCta: 'Vragen bekijken',
  },
  pl: {
    badge: 'Nowość: świąteczny quiz',
    title: 'Świąteczny quiz {year}',
    compactLine: {
      none: 'Pytania z odpowiedziami, jako PDF lub gotowa prezentacja',
      one: '{n} pytanie z odpowiedzią, jako PDF lub gotowa prezentacja',
      few: '{n} pytania z odpowiedziami, jako PDF lub gotowa prezentacja',
      many: '{n} pytań z odpowiedziami, jako PDF lub gotowa prezentacja',
      other: '{n} pytań z odpowiedziami, jako PDF lub gotowa prezentacja',
    },
    body: {
      none: 'Świąteczne pytania quizowe z odpowiedziami — na wigilię firmową, lekcję w szkole albo wieczór w rodzinnym gronie. Za darmo jako PDF lub gotowa prezentacja.',
      one: '{n} świąteczne pytanie quizowe z odpowiedzią — na wigilię firmową, lekcję w szkole albo wieczór w rodzinnym gronie. Za darmo jako PDF lub gotowa prezentacja.',
      few: '{n} świąteczne pytania quizowe z odpowiedziami — na wigilię firmową, lekcję w szkole albo wieczór w rodzinnym gronie. Za darmo jako PDF lub gotowa prezentacja.',
      many: '{n} świątecznych pytań quizowych z odpowiedziami — na wigilię firmową, lekcję w szkole albo wieczór w rodzinnym gronie. Za darmo jako PDF lub gotowa prezentacja.',
      other:
        '{n} świątecznych pytań quizowych z odpowiedziami — na wigilię firmową, lekcję w szkole albo wieczór w rodzinnym gronie. Za darmo jako PDF lub gotowa prezentacja.',
    },
    quickCta: 'Świąteczny quiz od ręki',
    browseCta: 'Zobacz pytania',
  },
  sv: {
    badge: 'Nytt: julquiz',
    title: 'Julquiz {year}',
    compactLine: {
      none: 'Frågor med svar, som PDF eller färdig presentation',
      one: '{n} fråga med svar, som PDF eller färdig presentation',
      other: '{n} frågor med svar, som PDF eller färdig presentation',
    },
    body: {
      none: 'Julquizfrågor med svar — till julfesten på jobbet, i skolan eller hemma. Gratis som PDF eller färdig presentation.',
      one: '{n} julquizfråga med svar — till julfesten på jobbet, i skolan eller hemma. Gratis som PDF eller färdig presentation.',
      other:
        '{n} julquizfrågor med svar — till julfesten på jobbet, i skolan eller hemma. Gratis som PDF eller färdig presentation.',
    },
    quickCta: 'Julquiz direkt',
    browseCta: 'Visa frågorna',
  },
  fr: {
    badge: 'Nouveau : quiz de Noël',
    title: 'Quiz de Noël {year}',
    compactLine: {
      none: "Questions avec réponses, en PDF ou en présentation prête à l'emploi",
      one: "{n} question avec réponse, en PDF ou en présentation prête à l'emploi",
      other: "{n} questions avec réponses, en PDF ou en présentation prête à l'emploi",
    },
    body: {
      none: "Des questions de quiz sur Noël avec réponses — pour la fête de fin d'année au bureau, en classe ou en famille. À télécharger gratuitement en PDF ou en présentation prête à l'emploi.",
      one: "{n} question de quiz sur Noël avec réponse — pour la fête de fin d'année au bureau, en classe ou en famille. À télécharger gratuitement en PDF ou en présentation prête à l'emploi.",
      other:
        "{n} questions de quiz sur Noël avec réponses — pour la fête de fin d'année au bureau, en classe ou en famille. À télécharger gratuitement en PDF ou en présentation prête à l'emploi.",
    },
    quickCta: 'Quiz de Noël instantané',
    browseCta: 'Voir les questions',
  },
  es: {
    badge: 'Nuevo: quiz de Navidad',
    title: 'Quiz de Navidad {year}',
    compactLine: {
      none: 'Preguntas con respuestas, en PDF o como presentación lista para usar',
      one: '{n} pregunta con respuesta, en PDF o como presentación lista para usar',
      other: '{n} preguntas con respuestas, en PDF o como presentación lista para usar',
    },
    body: {
      none: 'Preguntas de quiz navideñas con respuestas, para la cena de empresa, la clase o la noche en familia. Gratis en PDF o como presentación lista para usar.',
      one: '{n} pregunta de quiz navideña con respuesta, para la cena de empresa, la clase o la noche en familia. Gratis en PDF o como presentación lista para usar.',
      other:
        '{n} preguntas de quiz navideñas con respuestas, para la cena de empresa, la clase o la noche en familia. Gratis en PDF o como presentación lista para usar.',
    },
    quickCta: 'Quiz de Navidad al instante',
    browseCta: 'Ver preguntas',
  },
  pt: {
    badge: 'Novo: quiz de Natal',
    title: 'Quiz de Natal {year}',
    compactLine: {
      none: 'Perguntas com respostas, em PDF ou apresentação pronta a usar',
      one: '{n} pergunta com resposta, em PDF ou apresentação pronta a usar',
      other: '{n} perguntas com respostas, em PDF ou apresentação pronta a usar',
    },
    body: {
      none: 'Perguntas de quiz sobre o Natal com respostas — para o jantar de Natal da empresa, a sala de aula ou o serão em família. Grátis em PDF ou como apresentação pronta a usar.',
      one: '{n} pergunta de quiz sobre o Natal com resposta — para o jantar de Natal da empresa, a sala de aula ou o serão em família. Grátis em PDF ou como apresentação pronta a usar.',
      other:
        '{n} perguntas de quiz sobre o Natal com respostas — para o jantar de Natal da empresa, a sala de aula ou o serão em família. Grátis em PDF ou como apresentação pronta a usar.',
    },
    quickCta: 'Quiz de Natal imediato',
    browseCta: 'Ver perguntas',
  },
};

// BCP 47 tags for Intl: 'pt' is European Portuguese on this site.
const INTL_TAG: Partial<Record<Locale, string>> = { pt: 'pt-PT' };

function pick(locale: Locale, forms: Forms, count?: number): string {
  if (!count) return forms.none;
  const tag = INTL_TAG[locale] ?? locale;
  const rule = new Intl.PluralRules(tag).select(count);
  const tpl = (rule !== 'other' && forms[rule]) || forms.other;
  return tpl.replace('{n}', new Intl.NumberFormat(tag).format(count));
}

export interface SeasonalStrings {
  locale: Locale;
  badge: string;
  title: (year: number) => string;
  compactLine: (count?: number) => string;
  body: (count?: number) => string;
  quickCta: string;
  browseCta: string;
}

/** The Christmas promotion copy for a locale, or null if it has none. */
export function seasonalStrings(locale: string): SeasonalStrings | null {
  if (!isLocale(locale)) return null;
  const c = COPY[locale];
  if (!c) return null;
  return {
    locale,
    badge: c.badge,
    title: (year) => c.title.replace('{year}', String(year)),
    compactLine: (count) => pick(locale, c.compactLine, count),
    body: (count) => pick(locale, c.body, count),
    quickCta: c.quickCta,
    browseCta: c.browseCta,
  };
}
