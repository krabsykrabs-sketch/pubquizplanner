import { isLocale, type Locale } from '@/config/locales';
import { FESTIVE_SLUG, NEW_YEAR_SLUG, YEAR_REVIEW_SLUG } from '@/lib/festive';

// Copy for the seasonal promotions: Christmas (hero badge, SeasonalTeaser on
// the home page, the questions hub and every category page), New Year's Eve and
// the year in review (both SeasonalTeaser only). It lives here rather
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
  /** Hero badge on the home page (Christmas only). */
  badge?: string;
  /** Teaser heading; `{year}` is replaced by the current year. */
  title: string;
  /** One-line text of the compact strip on category pages. */
  compactLine: Forms;
  /** Body text of the full teaser (home page, questions hub). */
  body: Forms;
  /** Button: one click to a quiz of only this category's questions. */
  quickCta: string;
  /** Button: open the category page. */
  browseCta: string;
}

// The compact strip's line is the same for every promotion.
const COMPACT_LINE: Record<Locale, Forms> = {
  de: {
    none: 'Fragen mit Antworten, als PDF oder fertige Präsentation',
    one: '{n} Frage mit Antwort, als PDF oder fertige Präsentation',
    other: '{n} Fragen mit Antworten, als PDF oder fertige Präsentation',
  },
  nl: {
    none: 'Vragen met antwoorden, als pdf of kant-en-klare presentatie',
    one: '{n} vraag met antwoord, als pdf of kant-en-klare presentatie',
    other: '{n} vragen met antwoorden, als pdf of kant-en-klare presentatie',
  },
  pl: {
    none: 'Pytania z odpowiedziami, jako PDF lub gotowa prezentacja',
    one: '{n} pytanie z odpowiedzią, jako PDF lub gotowa prezentacja',
    few: '{n} pytania z odpowiedziami, jako PDF lub gotowa prezentacja',
    many: '{n} pytań z odpowiedziami, jako PDF lub gotowa prezentacja',
    other: '{n} pytań z odpowiedziami, jako PDF lub gotowa prezentacja',
  },
  sv: {
    none: 'Frågor med svar, som PDF eller färdig presentation',
    one: '{n} fråga med svar, som PDF eller färdig presentation',
    other: '{n} frågor med svar, som PDF eller färdig presentation',
  },
  fr: {
    none: "Questions avec réponses, en PDF ou en présentation prête à l'emploi",
    one: "{n} question avec réponse, en PDF ou en présentation prête à l'emploi",
    other: "{n} questions avec réponses, en PDF ou en présentation prête à l'emploi",
  },
  es: {
    none: 'Preguntas con respuestas, en PDF o como presentación lista para usar',
    one: '{n} pregunta con respuesta, en PDF o como presentación lista para usar',
    other: '{n} preguntas con respuestas, en PDF o como presentación lista para usar',
  },
  pt: {
    none: 'Perguntas com respostas, em PDF ou apresentação pronta a usar',
    one: '{n} pergunta com resposta, em PDF ou apresentação pronta a usar',
    other: '{n} perguntas com respostas, em PDF ou apresentação pronta a usar',
  },
};

const CHRISTMAS: Partial<Record<Locale, SeasonalCopy>> = {
  de: {
    badge: 'Neu: Weihnachtsquiz',
    title: 'Weihnachtsquiz {year}',
    compactLine: COMPACT_LINE.de,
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
    compactLine: COMPACT_LINE.nl,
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
    compactLine: COMPACT_LINE.pl,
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
    compactLine: COMPACT_LINE.sv,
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
    compactLine: COMPACT_LINE.fr,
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
    compactLine: COMPACT_LINE.es,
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
    compactLine: COMPACT_LINE.pt,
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

// 27 Dec – 1 Jan: the New Year's Eve party, games night with the family.
const NEW_YEAR: Partial<Record<Locale, SeasonalCopy>> = {
  de: {
    title: 'Silvesterquiz {year}',
    compactLine: COMPACT_LINE.de,
    body: {
      none: 'Silvester-Quizfragen mit Antworten — für die Silvesterparty mit Freunden oder den Spieleabend mit der Familie, bis der Countdown beginnt. Kostenlos als PDF oder fertige Präsentation.',
      one: '{n} Silvester-Quizfrage mit Antwort — für die Silvesterparty mit Freunden oder den Spieleabend mit der Familie, bis der Countdown beginnt. Kostenlos als PDF oder fertige Präsentation.',
      other:
        '{n} Silvester-Quizfragen mit Antworten — für die Silvesterparty mit Freunden oder den Spieleabend mit der Familie, bis der Countdown beginnt. Kostenlos als PDF oder fertige Präsentation.',
    },
    quickCta: 'Sofort-Silvesterquiz',
    browseCta: 'Fragen ansehen',
  },
  nl: {
    title: 'Oudejaarsquiz {year}',
    compactLine: COMPACT_LINE.nl,
    body: {
      none: 'Quizvragen voor oudejaarsavond met antwoorden — voor het oudejaarsfeest met vrienden of een spelletjesavond met familie, tot het aftellen begint. Gratis als pdf of kant-en-klare presentatie.',
      one: '{n} quizvraag voor oudejaarsavond met antwoord — voor het oudejaarsfeest met vrienden of een spelletjesavond met familie, tot het aftellen begint. Gratis als pdf of kant-en-klare presentatie.',
      other:
        '{n} quizvragen voor oudejaarsavond met antwoorden — voor het oudejaarsfeest met vrienden of een spelletjesavond met familie, tot het aftellen begint. Gratis als pdf of kant-en-klare presentatie.',
    },
    quickCta: 'Direct een oudejaarsquiz',
    browseCta: 'Vragen bekijken',
  },
  pl: {
    title: 'Quiz sylwestrowy {year}',
    compactLine: COMPACT_LINE.pl,
    body: {
      none: 'Sylwestrowe pytania quizowe z odpowiedziami — na imprezę sylwestrową ze znajomymi albo wieczór gier w rodzinnym gronie, zanim zacznie się odliczanie. Za darmo jako PDF lub gotowa prezentacja.',
      one: '{n} sylwestrowe pytanie quizowe z odpowiedzią — na imprezę sylwestrową ze znajomymi albo wieczór gier w rodzinnym gronie, zanim zacznie się odliczanie. Za darmo jako PDF lub gotowa prezentacja.',
      few: '{n} sylwestrowe pytania quizowe z odpowiedziami — na imprezę sylwestrową ze znajomymi albo wieczór gier w rodzinnym gronie, zanim zacznie się odliczanie. Za darmo jako PDF lub gotowa prezentacja.',
      many: '{n} sylwestrowych pytań quizowych z odpowiedziami — na imprezę sylwestrową ze znajomymi albo wieczór gier w rodzinnym gronie, zanim zacznie się odliczanie. Za darmo jako PDF lub gotowa prezentacja.',
      other:
        '{n} sylwestrowych pytań quizowych z odpowiedziami — na imprezę sylwestrową ze znajomymi albo wieczór gier w rodzinnym gronie, zanim zacznie się odliczanie. Za darmo jako PDF lub gotowa prezentacja.',
    },
    quickCta: 'Quiz sylwestrowy od ręki',
    browseCta: 'Zobacz pytania',
  },
  sv: {
    title: 'Nyårsquiz {year}',
    compactLine: COMPACT_LINE.sv,
    body: {
      none: 'Nyårsquizfrågor med svar — till nyårsfesten med vännerna eller spelkvällen med familjen, tills nedräkningen börjar. Gratis som PDF eller färdig presentation.',
      one: '{n} nyårsquizfråga med svar — till nyårsfesten med vännerna eller spelkvällen med familjen, tills nedräkningen börjar. Gratis som PDF eller färdig presentation.',
      other:
        '{n} nyårsquizfrågor med svar — till nyårsfesten med vännerna eller spelkvällen med familjen, tills nedräkningen börjar. Gratis som PDF eller färdig presentation.',
    },
    quickCta: 'Nyårsquiz direkt',
    browseCta: 'Visa frågorna',
  },
  fr: {
    title: 'Quiz du Nouvel An {year}',
    compactLine: COMPACT_LINE.fr,
    body: {
      none: "Des questions de quiz sur le Nouvel An avec réponses — pour le réveillon entre amis ou une soirée jeux en famille, en attendant le compte à rebours. À télécharger gratuitement en PDF ou en présentation prête à l'emploi.",
      one: "{n} question de quiz sur le Nouvel An avec réponse — pour le réveillon entre amis ou une soirée jeux en famille, en attendant le compte à rebours. À télécharger gratuitement en PDF ou en présentation prête à l'emploi.",
      other:
        "{n} questions de quiz sur le Nouvel An avec réponses — pour le réveillon entre amis ou une soirée jeux en famille, en attendant le compte à rebours. À télécharger gratuitement en PDF ou en présentation prête à l'emploi.",
    },
    quickCta: 'Quiz du Nouvel An instantané',
    browseCta: 'Voir les questions',
  },
  es: {
    title: 'Quiz de Nochevieja {year}',
    compactLine: COMPACT_LINE.es,
    body: {
      none: 'Preguntas de quiz de Nochevieja con respuestas, para la fiesta de fin de año con amigos o una noche de juegos en familia hasta las campanadas. Gratis en PDF o como presentación lista para usar.',
      one: '{n} pregunta de quiz de Nochevieja con respuesta, para la fiesta de fin de año con amigos o una noche de juegos en familia hasta las campanadas. Gratis en PDF o como presentación lista para usar.',
      other:
        '{n} preguntas de quiz de Nochevieja con respuestas, para la fiesta de fin de año con amigos o una noche de juegos en familia hasta las campanadas. Gratis en PDF o como presentación lista para usar.',
    },
    quickCta: 'Quiz de Nochevieja al instante',
    browseCta: 'Ver preguntas',
  },
  pt: {
    title: 'Quiz de passagem de ano {year}',
    compactLine: COMPACT_LINE.pt,
    body: {
      none: 'Perguntas de quiz para a passagem de ano com respostas — ideais para a festa de fim de ano com amigos ou um serão de jogos em família, até às badaladas da meia-noite. Grátis em PDF ou como apresentação pronta a usar.',
      one: '{n} pergunta de quiz para a passagem de ano com resposta — ideal para a festa de fim de ano com amigos ou um serão de jogos em família, até às badaladas da meia-noite. Grátis em PDF ou como apresentação pronta a usar.',
      other:
        '{n} perguntas de quiz para a passagem de ano com respostas — ideais para a festa de fim de ano com amigos ou um serão de jogos em família, até às badaladas da meia-noite. Grátis em PDF ou como apresentação pronta a usar.',
    },
    quickCta: 'Quiz de passagem de ano imediato',
    browseCta: 'Ver perguntas',
  },
};

// 20 Dec – 15 Jan: the year in review.
const YEAR_REVIEW: Partial<Record<Locale, SeasonalCopy>> = {
  de: {
    title: 'Jahresrückblick-Quiz {year}',
    compactLine: COMPACT_LINE.de,
    body: {
      none: 'Quizfragen mit Antworten zu den Ereignissen des Jahres — für den Jahresausklang mit Freunden, Familie oder Kollegen. Kostenlos als PDF oder fertige Präsentation.',
      one: '{n} Quizfrage mit Antwort zu den Ereignissen des Jahres — für den Jahresausklang mit Freunden, Familie oder Kollegen. Kostenlos als PDF oder fertige Präsentation.',
      other: '{n} Quizfragen mit Antworten zu den Ereignissen des Jahres — für den Jahresausklang mit Freunden, Familie oder Kollegen. Kostenlos als PDF oder fertige Präsentation.',
    },
    quickCta: 'Sofort-Jahresrückblick',
    browseCta: 'Fragen ansehen',
  },
  nl: {
    title: 'Jaaroverzichtquiz {year}',
    compactLine: COMPACT_LINE.nl,
    body: {
      none: "Quizvragen met antwoorden over de gebeurtenissen van het jaar — voor de jaarwisseling met vrienden, familie of collega's. Gratis als pdf of kant-en-klare presentatie.",
      one: "{n} quizvraag met antwoord over de gebeurtenissen van het jaar — voor de jaarwisseling met vrienden, familie of collega's. Gratis als pdf of kant-en-klare presentatie.",
      other: "{n} quizvragen met antwoorden over de gebeurtenissen van het jaar — voor de jaarwisseling met vrienden, familie of collega's. Gratis als pdf of kant-en-klare presentatie.",
    },
    quickCta: 'Direct een jaaroverzichtquiz',
    browseCta: 'Vragen bekijken',
  },
  pl: {
    title: 'Quiz: podsumowanie roku {year}',
    compactLine: COMPACT_LINE.pl,
    body: {
      none: 'Pytania quizowe z odpowiedziami o wydarzeniach minionego roku — na przełom roku ze znajomymi, rodziną albo współpracownikami. Za darmo jako PDF lub gotowa prezentacja.',
      one: '{n} pytanie quizowe z odpowiedzią o wydarzeniach minionego roku — na przełom roku ze znajomymi, rodziną albo współpracownikami. Za darmo jako PDF lub gotowa prezentacja.',
      few: '{n} pytania quizowe z odpowiedziami o wydarzeniach minionego roku — na przełom roku ze znajomymi, rodziną albo współpracownikami. Za darmo jako PDF lub gotowa prezentacja.',
      many: '{n} pytań quizowych z odpowiedziami o wydarzeniach minionego roku — na przełom roku ze znajomymi, rodziną albo współpracownikami. Za darmo jako PDF lub gotowa prezentacja.',
      other: '{n} pytań quizowych z odpowiedziami o wydarzeniach minionego roku — na przełom roku ze znajomymi, rodziną albo współpracownikami. Za darmo jako PDF lub gotowa prezentacja.',
    },
    quickCta: 'Quiz o minionym roku od ręki',
    browseCta: 'Zobacz pytania',
  },
  sv: {
    title: 'Årskrönikequiz {year}',
    compactLine: COMPACT_LINE.sv,
    body: {
      none: 'Quizfrågor med svar om årets händelser — till årsskiftet med vänner, familj eller kollegor. Gratis som PDF eller färdig presentation.',
      one: '{n} quizfråga med svar om årets händelser — till årsskiftet med vänner, familj eller kollegor. Gratis som PDF eller färdig presentation.',
      other: '{n} quizfrågor med svar om årets händelser — till årsskiftet med vänner, familj eller kollegor. Gratis som PDF eller färdig presentation.',
    },
    quickCta: 'Årskrönikequiz direkt',
    browseCta: 'Visa frågorna',
  },
  fr: {
    title: 'Quiz rétrospective {year}',
    compactLine: COMPACT_LINE.fr,
    body: {
      none: "Des questions de quiz avec réponses sur les événements de l'année — pour finir l'année entre amis, en famille ou entre collègues. À télécharger gratuitement en PDF ou en présentation prête à l'emploi.",
      one: "{n} question de quiz avec réponse sur les événements de l'année — pour finir l'année entre amis, en famille ou entre collègues. À télécharger gratuitement en PDF ou en présentation prête à l'emploi.",
      other: "{n} questions de quiz avec réponses sur les événements de l'année — pour finir l'année entre amis, en famille ou entre collègues. À télécharger gratuitement en PDF ou en présentation prête à l'emploi.",
    },
    quickCta: 'Quiz rétrospective instantané',
    browseCta: 'Voir les questions',
  },
  es: {
    title: 'Quiz resumen del año {year}',
    compactLine: COMPACT_LINE.es,
    body: {
      none: 'Preguntas de quiz con respuestas sobre los acontecimientos del año, para despedirlo con amigos, familia o compañeros de trabajo. Gratis en PDF o como presentación lista para usar.',
      one: '{n} pregunta de quiz con respuesta sobre los acontecimientos del año, para despedirlo con amigos, familia o compañeros de trabajo. Gratis en PDF o como presentación lista para usar.',
      other: '{n} preguntas de quiz con respuestas sobre los acontecimientos del año, para despedirlo con amigos, familia o compañeros de trabajo. Gratis en PDF o como presentación lista para usar.',
    },
    quickCta: 'Quiz del año al instante',
    browseCta: 'Ver preguntas',
  },
  pt: {
    title: 'Quiz retrospetiva {year}',
    compactLine: COMPACT_LINE.pt,
    body: {
      none: 'Perguntas de quiz com respostas sobre os acontecimentos do ano — para fechar o ano com amigos, família ou colegas. Grátis em PDF ou como apresentação pronta a usar.',
      one: '{n} pergunta de quiz com resposta sobre os acontecimentos do ano — para fechar o ano com amigos, família ou colegas. Grátis em PDF ou como apresentação pronta a usar.',
      other: '{n} perguntas de quiz com respostas sobre os acontecimentos do ano — para fechar o ano com amigos, família ou colegas. Grátis em PDF ou como apresentação pronta a usar.',
    },
    quickCta: 'Quiz do ano imediato',
    browseCta: 'Ver perguntas',
  },
};

const COPY: Record<string, Partial<Record<Locale, SeasonalCopy>>> = {
  [FESTIVE_SLUG]: CHRISTMAS,
  [NEW_YEAR_SLUG]: NEW_YEAR,
  [YEAR_REVIEW_SLUG]: YEAR_REVIEW,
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
  badge?: string;
  title: (year: number) => string;
  compactLine: (count?: number) => string;
  body: (count?: number) => string;
  quickCta: string;
  browseCta: string;
}

/** Promotion copy for a seasonal category (default: Christmas) in a locale,
 *  or null if it has none. */
export function seasonalStrings(
  locale: string,
  slug: string = FESTIVE_SLUG
): SeasonalStrings | null {
  if (!isLocale(locale)) return null;
  const c = COPY[slug]?.[locale];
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
