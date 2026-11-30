import { SOURCE_LOCALE, isLocale, type Locale } from '@/config/locales';

// Localized strings for the generated files (HTML presentation, answer
// sheet PDF, quizmaster cheat sheet) and the download step that produces
// them. Unknown locales fall back to German.

/** Noun forms keyed by CLDR plural category (see Intl.PluralRules). */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

export interface OutputStrings {
  round: string;
  question: string;
  /** Noun after a question count ("10 Fragen", "2 pytania", "5 pytań"). */
  questionForms: PluralForms;
  /** Noun after a round count ("3 Runden", "1 manche"). */
  roundForms: PluralForms;
  goodLuck: string;
  keysHint: string;
  // Extra key hint appended to keysHint only when the countdown is enabled.
  timerKeyHint: string;
  halftime: string;
  halftimeSub: string;
  /** Title of the "all answers" section slide. */
  resolution: string;
  resolutionSub: string;
  /** Small kicker above the answer on each answer slide. */
  answerKicker: string;
  /** Prefix of the per-round answer divider ("Antworten Runde 2"). */
  answersRound: string;
  didYouKnow: string;
  finalTitle: string;
  finalSub: string;
  madeWith: string;
  /** Licence line for outputs that contain the questions (CC BY-SA 4.0). */
  questionsLicense: string;
  /** Caption under the "make your own quiz" QR code (slides + printouts). */
  qrCta: string;
  // Form labels on the answer sheet; the colon is added via withColon().
  teamName: string;
  points: string;
  totalScore: string;
  cheatSheetSubtitle: string;
  answer: string;
  funFact: string;
  page: string;
  // Estimation questions (Schätzfragen): full scoring hint + short line label.
  estimationHint: string;
  estimationLabel: string;
  /** ASCII-only download file names (without the quiz-title prefix). */
  fileNames: {
    presentation: string;
    answerSheet: string;
    cheatSheet: string;
    /** Suffix of the public category PDF: `<slug>-<categoryPdf>.pdf`. */
    categoryPdf: string;
  };
}

// French typography: a no-break space before ":" and a narrow no-break space
// before "!" / "?". Only the HTML-only strings (slides) use U+202F; anything
// that can end up in a PDF uses U+00A0, because jsPDF's built-in Helvetica
// (used for fr) has no U+202F and garbles the WHOLE string when it meets one.
const NBSP = ' ';
const NNBSP = ' ';

const STRINGS: Record<Locale, OutputStrings> = {
  de: {
    round: 'Runde',
    question: 'Frage',
    questionForms: { one: 'Frage', other: 'Fragen' },
    roundForms: { one: 'Runde', other: 'Runden' },
    goodLuck: 'Viel Spaß und gutes Gelingen!',
    keysHint:
      'Tasten: → / Leertaste weiter &nbsp;·&nbsp; ← zurück &nbsp;·&nbsp; F Vollbild',
    timerKeyHint: 'T Timer Start/Pause',
    halftime: 'Halbzeit!',
    halftimeSub: 'Zeit für eine kurze Pause',
    resolution: 'Auflösung',
    resolutionSub: "Jetzt wird's spannend!",
    answerKicker: 'Auflösung',
    answersRound: 'Antworten Runde',
    didYouKnow: 'Wusstest du?',
    finalTitle: "Das war's!",
    finalSub: 'Gebt eure Antwortbögen ab.',
    madeWith: 'Erstellt mit pubquizplanner.com',
    qrCta: 'Eigenes Quiz erstellen – kostenlos',
    questionsLicense: 'Fragen unter CC BY-SA 4.0',
    teamName: 'Teamname',
    points: 'Punkte',
    totalScore: 'Gesamtpunktzahl',
    cheatSheetSubtitle: 'Quizmaster-Spickzettel',
    answer: 'Antwort',
    funFact: 'Fun Fact',
    page: 'Seite',
    estimationHint: 'Schätzfrage – die nächste Schätzung gewinnt',
    estimationLabel: 'Schätzfrage',
    fileNames: {
      presentation: 'Praesentation',
      answerSheet: 'Antwortbogen',
      cheatSheet: 'Spickzettel',
      categoryPdf: 'quizfragen',
    },
  },
  nl: {
    round: 'Ronde',
    question: 'Vraag',
    questionForms: { one: 'vraag', other: 'vragen' },
    roundForms: { one: 'ronde', other: 'rondes' },
    goodLuck: 'Veel plezier en succes!',
    keysHint:
      'Toetsen: → / spatie verder &nbsp;·&nbsp; ← terug &nbsp;·&nbsp; F volledig scherm',
    timerKeyHint: 'T timer start/pauze',
    halftime: 'Rust!',
    halftimeSub: 'Tijd voor een korte pauze',
    resolution: 'De antwoorden',
    resolutionSub: 'Nu wordt het spannend!',
    answerKicker: 'Antwoord',
    answersRound: 'Antwoorden ronde',
    didYouKnow: 'Wist je dat…?',
    finalTitle: 'Dat was het!',
    finalSub: 'Lever jullie antwoordformulieren in.',
    madeWith: 'Gemaakt met pubquizplanner.com',
    qrCta: 'Maak je eigen quiz – gratis',
    questionsLicense: 'Vragen onder CC BY-SA 4.0',
    teamName: 'Teamnaam',
    points: 'Punten',
    totalScore: 'Totaalscore',
    cheatSheetSubtitle: 'Spiekbriefje voor de quizmaster',
    answer: 'Antwoord',
    funFact: 'Leuk weetje',
    page: 'Pagina',
    estimationHint: 'Schattingsvraag – wie er het dichtst bij zit, wint',
    estimationLabel: 'Schattingsvraag',
    fileNames: {
      presentation: 'Presentatie',
      answerSheet: 'Antwoordformulier',
      cheatSheet: 'Spiekbriefje',
      categoryPdf: 'quizvragen',
    },
  },
  pl: {
    round: 'Runda',
    question: 'Pytanie',
    questionForms: { one: 'pytanie', few: 'pytania', many: 'pytań', other: 'pytania' },
    roundForms: { one: 'runda', few: 'rundy', many: 'rund', other: 'rundy' },
    goodLuck: 'Dobrej zabawy i powodzenia!',
    keysHint:
      'Klawisze: → / spacja dalej &nbsp;·&nbsp; ← wstecz &nbsp;·&nbsp; F pełny ekran',
    timerKeyHint: 'T start/pauza timera',
    halftime: 'Połowa za nami!',
    halftimeSub: 'Czas na krótką przerwę',
    resolution: 'Odpowiedzi',
    resolutionSub: 'Teraz zrobi się ciekawie!',
    answerKicker: 'Odpowiedź',
    answersRound: 'Odpowiedzi – runda',
    didYouKnow: 'Czy wiesz, że…?',
    finalTitle: 'To już wszystko!',
    finalSub: 'Oddajcie swoje karty odpowiedzi.',
    madeWith: 'Utworzono w pubquizplanner.com',
    qrCta: 'Stwórz własny quiz – za darmo',
    questionsLicense: 'Pytania na licencji CC BY-SA 4.0',
    teamName: 'Nazwa drużyny',
    points: 'Punkty',
    totalScore: 'Suma punktów',
    cheatSheetSubtitle: 'Ściąga dla quizmastera',
    answer: 'Odpowiedź',
    funFact: 'Ciekawostka',
    page: 'Strona',
    estimationHint: 'Pytanie szacunkowe – wygrywa najbliższa odpowiedź',
    estimationLabel: 'Pytanie szacunkowe',
    fileNames: {
      presentation: 'Prezentacja',
      answerSheet: 'Karta_odpowiedzi',
      cheatSheet: 'Sciaga',
      categoryPdf: 'pytania-quizowe',
    },
  },
  fr: {
    round: 'Manche',
    question: 'Question',
    questionForms: { one: 'question', other: 'questions' },
    roundForms: { one: 'manche', other: 'manches' },
    goodLuck: `Amusez-vous bien et bonne chance${NNBSP}!`,
    keysHint:
      'Touches&nbsp;: → / espace suivant &nbsp;·&nbsp; ← retour &nbsp;·&nbsp; F plein écran',
    timerKeyHint: 'T démarrer/pause du minuteur',
    halftime: `Mi-temps${NNBSP}!`,
    halftimeSub: "C'est l'heure d'une petite pause",
    resolution: 'Les réponses',
    resolutionSub: `Le moment de vérité${NNBSP}!`,
    answerKicker: 'Réponse',
    answersRound: 'Réponses – manche',
    didYouKnow: `Le saviez-vous${NNBSP}?`,
    finalTitle: `C'est fini${NNBSP}!`,
    finalSub: 'Rendez vos feuilles de réponses.',
    madeWith: 'Créé avec pubquizplanner.com',
    qrCta: 'Crée ton propre quiz – gratuit',
    questionsLicense: 'Questions sous licence CC BY-SA 4.0',
    teamName: "Nom de l'équipe",
    points: 'Points',
    totalScore: 'Score total',
    cheatSheetSubtitle: "Antisèche pour l'animateur",
    answer: 'Réponse',
    funFact: 'Anecdote',
    page: 'Page',
    estimationHint: "Question d'estimation – l'estimation la plus proche l'emporte",
    estimationLabel: "Question d'estimation",
    fileNames: {
      presentation: 'Presentation',
      answerSheet: 'Feuille_de_reponses',
      cheatSheet: 'Antiseche',
      categoryPdf: 'questions-quiz',
    },
  },
  es: {
    round: 'Ronda',
    question: 'Pregunta',
    questionForms: { one: 'pregunta', other: 'preguntas' },
    roundForms: { one: 'ronda', other: 'rondas' },
    goodLuck: '¡Que os divirtáis y mucha suerte!',
    keysHint:
      'Teclas: → / espacio avanzar &nbsp;·&nbsp; ← atrás &nbsp;·&nbsp; F pantalla completa',
    timerKeyHint: 'T iniciar/pausar temporizador',
    halftime: '¡Descanso!',
    halftimeSub: 'Es hora de hacer una pausa',
    resolution: 'Las respuestas',
    resolutionSub: '¡Ahora viene lo bueno!',
    answerKicker: 'Respuesta',
    answersRound: 'Respuestas – ronda',
    didYouKnow: '¿Sabías que…?',
    finalTitle: '¡Y esto es todo!',
    finalSub: 'Entregad vuestras hojas de respuestas.',
    madeWith: 'Creado con pubquizplanner.com',
    qrCta: 'Crea tu propio quiz – gratis',
    questionsLicense: 'Preguntas bajo licencia CC BY-SA 4.0',
    teamName: 'Nombre del equipo',
    points: 'Puntos',
    totalScore: 'Puntuación total',
    cheatSheetSubtitle: 'Chuleta para el presentador',
    answer: 'Respuesta',
    funFact: 'Dato curioso',
    page: 'Página',
    estimationHint: 'Pregunta de estimación: gana la estimación más cercana',
    estimationLabel: 'Pregunta de estimación',
    fileNames: {
      presentation: 'Presentacion',
      answerSheet: 'Hoja_de_respuestas',
      cheatSheet: 'Chuleta',
      categoryPdf: 'preguntas-quiz',
    },
  },
  pt: {
    round: 'Ronda',
    question: 'Pergunta',
    questionForms: { one: 'pergunta', other: 'perguntas' },
    roundForms: { one: 'ronda', other: 'rondas' },
    goodLuck: 'Divirtam-se e boa sorte!',
    keysHint:
      'Teclas: → / espaço avançar &nbsp;·&nbsp; ← recuar &nbsp;·&nbsp; F ecrã inteiro',
    timerKeyHint: 'T iniciar/pausar temporizador',
    halftime: 'Intervalo!',
    halftimeSub: 'Está na hora de uma pausa',
    resolution: 'As respostas',
    resolutionSub: 'Agora fica interessante!',
    answerKicker: 'Resposta',
    answersRound: 'Respostas – ronda',
    didYouKnow: 'Sabias que…?',
    finalTitle: 'Chegámos ao fim!',
    finalSub: 'Entreguem as vossas folhas de respostas.',
    madeWith: 'Criado com pubquizplanner.com',
    qrCta: 'Cria o teu próprio quiz – grátis',
    questionsLicense: 'Perguntas sob licença CC BY-SA 4.0',
    teamName: 'Nome da equipa',
    points: 'Pontos',
    totalScore: 'Pontuação total',
    cheatSheetSubtitle: 'Cábula para o apresentador',
    answer: 'Resposta',
    funFact: 'Curiosidade',
    page: 'Página',
    estimationHint: 'Pergunta de estimativa – ganha a estimativa mais próxima',
    estimationLabel: 'Pergunta de estimativa',
    fileNames: {
      presentation: 'Apresentacao',
      answerSheet: 'Folha_de_respostas',
      cheatSheet: 'Cabula',
      categoryPdf: 'perguntas-quiz',
    },
  },
  sv: {
    round: 'Runda',
    question: 'Fråga',
    questionForms: { one: 'fråga', other: 'frågor' },
    roundForms: { one: 'runda', other: 'rundor' },
    goodLuck: 'Lycka till och ha så kul!',
    keysHint:
      'Tangenter: → / mellanslag nästa &nbsp;·&nbsp; ← tillbaka &nbsp;·&nbsp; F helskärm',
    timerKeyHint: 'T timer start/paus',
    halftime: 'Halvtid!',
    halftimeSub: 'Dags för en kort paus',
    resolution: 'Facit',
    resolutionSub: 'Nu blir det spännande!',
    answerKicker: 'Rätt svar',
    answersRound: 'Facit runda',
    didYouKnow: 'Visste du att…?',
    finalTitle: 'Det var allt!',
    finalSub: 'Lämna in era svarsblanketter.',
    madeWith: 'Skapat med pubquizplanner.com',
    qrCta: 'Skapa ditt eget quiz – gratis',
    questionsLicense: 'Frågor under CC BY-SA 4.0',
    teamName: 'Lagnamn',
    points: 'Poäng',
    totalScore: 'Totalpoäng',
    cheatSheetSubtitle: 'Fusklapp för quizmastern',
    answer: 'Svar',
    funFact: 'Kul fakta',
    page: 'Sida',
    estimationHint: 'Gissningsfråga – närmaste gissning vinner',
    estimationLabel: 'Gissningsfråga',
    fileNames: {
      presentation: 'Presentation',
      answerSheet: 'Svarsblankett',
      cheatSheet: 'Fusklapp',
      categoryPdf: 'quizfragor',
    },
  },
};

// BCP 47 tags for Intl (plural rules, dates). 'pt' is European Portuguese,
// which matters for plurals: pt-BR treats 0 as "one", pt-PT does not.
const INTL_LOCALE: Record<Locale, string> = {
  de: 'de-DE',
  nl: 'nl-NL',
  pl: 'pl-PL',
  sv: 'sv-SE',
  fr: 'fr-FR',
  es: 'es-ES',
  pt: 'pt-PT',
};

function resolveLocale(locale: string | undefined): Locale {
  return isLocale(locale) ? locale : SOURCE_LOCALE;
}

export function getOutputStrings(locale: string | undefined): OutputStrings {
  return STRINGS[resolveLocale(locale)];
}

/**
 * The noun that follows a count, in the right plural form for the locale
 * ("1 Frage" / "10 Fragen", pl "2 pytania" / "5 pytań"). Callers render the
 * number themselves so they can style it.
 */
export function pluralNoun(
  locale: string | undefined,
  count: number,
  kind: 'question' | 'round'
): string {
  const loc = resolveLocale(locale);
  const forms = kind === 'question' ? STRINGS[loc].questionForms : STRINGS[loc].roundForms;
  const category = new Intl.PluralRules(INTL_LOCALE[loc]).select(count);
  return forms[category] ?? forms.other;
}

/** "10 Fragen", "2 pytania" — count and noun joined by a no-break space. */
export function countLabel(
  locale: string | undefined,
  count: number,
  kind: 'question' | 'round'
): string {
  return `${count}${NBSP}${pluralNoun(locale, count, kind)}`;
}

/**
 * The colon that ends a label: ":" or, in French, no-break space + ":".
 * U+00A0 (not U+202F) so it is safe in every PDF font we use.
 */
export function labelColon(locale: string | undefined): string {
  return resolveLocale(locale) === 'fr' ? `${NBSP}:` : ':';
}

/** "Antwort:" / "Réponse :" (see labelColon). */
export function withColon(locale: string | undefined, label: string): string {
  return `${label}${labelColon(locale)}`;
}

/**
 * Formats the quiz date (an <input type="date"> value, "YYYY-MM-DD") in the
 * locale's long style, e.g. "12. Dezember 2026", "12 grudnia 2026". Anything
 * that isn't a valid ISO date is returned unchanged.
 */
export function formatQuizDate(date: string, locale: string | undefined): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date.trim());
  if (!m) return date;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (Number.isNaN(d.getTime()) || d.getUTCDate() !== Number(m[3])) return date;
  return new Intl.DateTimeFormat(INTL_LOCALE[resolveLocale(locale)], {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(d);
}
