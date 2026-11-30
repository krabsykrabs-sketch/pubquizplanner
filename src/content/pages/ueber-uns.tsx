// "So entstehen unsere Quizfragen" copy per locale. The rules mirror
// scripts/quality-review/AUTHORING.md — keep them in sync. The page describes
// the German source pipeline (questions written in German, tied to DACH); the
// translations say exactly that, they do not adapt the claims per market.
import type { ReactNode } from 'react';
import type { Locale } from '@/config/locales';
import { B, In } from './shared';

export interface UeberUnsCopy {
  title: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumbHome: string;
  intro: string;
  statLabels: { reviewed: string; approved: string; rejected: string };
  sourcesHeading: string;
  sources: ReactNode[];
  rulesHeading: string;
  rules: { lead: string; text: string }[];
  reviewHeading: string;
  reviewBody: string;
  /** All values arrive pre-formatted for the locale. */
  reviewStats: (s: { reviewed: string; rejected: string; oneIn: string }) => string;
  difficulty: (p: { easy: string; medium: string; hard: string }) => string;
  errorsHeading: string;
  errorsBody: ReactNode;
  whoHeading: string;
  whoBody: ReactNode;
  licenceBody: ReactNode;
  allQuestions: string;
  createQuiz: string;
}

export const UEBER_UNS: Record<Locale, UeberUnsCopy> = {
  de: {
    title: 'So entstehen unsere Quizfragen',
    metaTitle: 'So entstehen unsere Quizfragen | PubQuizPlanner',
    metaDescription:
      'Wer hinter PubQuizPlanner steht, woher die Quizfragen kommen und wie jede Frage vor der Veröffentlichung von Hand geprüft wird.',
    breadcrumbHome: 'Startseite',
    intro:
      'PubQuizPlanner ist ein unabhängiges Projekt von Jan Ahrens. Das Ziel: Quizfragen, die am Tisch für Diskussion sorgen – und bei denen die Antwort garantiert stimmt. Deshalb geht keine Frage online, die nicht vorher ein Mensch gelesen, geprüft und freigegeben hat.',
    statLabels: { reviewed: 'Fragen geprüft', approved: 'freigegeben', rejected: 'abgelehnt' },
    sourcesHeading: 'Woher die Fragen kommen',
    sources: [
      <>
        <B>Offene Fragensammlungen</B> wie die Open Trivia Database, OpenTriviaQA und Wikidata –
        übersetzt, umgeschrieben und an den deutschsprachigen Raum angepasst. Quellen und Lizenzen
        stehen unter <In href="/de/credits">Quellen & Lizenzen</In>.
      </>,
      <>
        <B>Neue Fragen</B>, gezielt für einzelne Kategorien und Anlässe geschrieben – zum Beispiel
        unsere Weihnachtsfragen.
      </>,
      <>
        <B>KI-Unterstützung:</B> Viele neue Fragen und ein Teil der Übersetzungen entstehen als
        Entwurf mit Unterstützung von KI. Die KI liefert Vorschläge – ob eine Frage veröffentlicht
        wird, entscheidet ein Mensch.
      </>,
    ],
    rulesHeading: 'Unsere Regeln für eine gute Frage',
    rules: [
      {
        lead: 'Genau eine richtige Antwort.',
        text: 'Wenn zwei Antworten vertretbar sind, wird die Frage umformuliert oder gestrichen.',
      },
      {
        lead: 'Fair lösbar.',
        text: 'Keine reinen Nachschlage-Details, die nur mit gezielter Recherche zu finden sind – aber auch nichts Schulbuch-Triviales.',
      },
      {
        lead: 'Die Pointe steckt in der Antwort.',
        text: 'Gute Fragen lassen Teams grübeln und enden mit „Ach, natürlich!“ statt mit einem unbekannten Namen.',
      },
      {
        lead: 'Kurz und vorlesbar.',
        text: 'Antworten aus wenigen Wörtern, Fragen in natürlichem Deutsch, die sich gut vorlesen lassen.',
      },
      {
        lead: 'Mit Bezug zu uns.',
        text: 'Viele Fragen haben einen Bezug zu Deutschland, Österreich oder der Schweiz – kein US-Insiderwissen.',
      },
    ],
    reviewHeading: 'Jede Frage wird von Hand freigegeben',
    reviewBody:
      'Neue Fragen landen zuerst in einer Prüfliste. Dort wird jede einzeln gelesen: Stimmt die Antwort? Ist sie eindeutig? Ist die Frage fair und unterhaltsam? Fakten, bei denen Zweifel bleiben, werden nachgeprüft – im Zweifel fliegt die Frage raus.',
    reviewStats: ({ reviewed, rejected, oneIn }) =>
      `Bisher wurden so ${reviewed} Fragen geprüft und ${rejected} davon abgelehnt – rund jede ${oneIn}. Frage schafft es also nicht in die Sammlung.`,
    difficulty: ({ easy, medium, hard }) =>
      `Jede freigegebene Frage hat einen Schwierigkeitsgrad: ${easy} leicht (die meisten wissen es), ${medium} mittel (mit Nachdenken lösbar) und ${hard} schwer (trennt die Spreu vom Weizen).`,
    errorsHeading: 'Fehler gefunden?',
    errorsBody: (
      <>
        Im <In href="/de/generator">Quiz-Generator</In> lässt sich jede Frage mit einem Klick
        melden. Gemeldete Fragen sehen wir uns an und korrigieren oder entfernen sie. Für alles
        andere: Kontakt über das <In href="/de/impressum">Impressum</In>.
      </>
    ),
    whoHeading: 'Wer dahintersteht',
    whoBody: (
      <>
        PubQuizPlanner wird von Jan Ahrens entwickelt und betrieben – unabhängig, ohne Verlag oder
        Werbepartner. Die Nutzung ist kostenlos, ohne Anmeldung und ohne Werbung. Welche Daten
        dabei anfallen, steht in der <In href="/de/datenschutz">Datenschutzerklärung</In>.
      </>
    ),
    licenceBody: (
      <>
        Unsere Quizfragen stehen unter der freien Lizenz CC BY-SA 4.0: Du darfst sie verwenden und
        weitergeben, solange du „pubquizplanner.com“ als Quelle angibst. Details unter{' '}
        <In href="/de/credits">Quellen & Lizenzen</In>.
      </>
    ),
    allQuestions: 'Alle Quizfragen ansehen',
    createQuiz: 'Eigenes Quiz erstellen',
  },

  nl: {
    title: 'Zo ontstaan onze quizvragen',
    metaTitle: 'Zo ontstaan onze quizvragen | PubQuizPlanner',
    metaDescription:
      'Wie er achter PubQuizPlanner zit, waar de quizvragen vandaan komen en hoe elke vraag vóór publicatie met de hand wordt gecontroleerd.',
    breadcrumbHome: 'Home',
    intro:
      'PubQuizPlanner is een onafhankelijk project van Jan Ahrens. Het doel: quizvragen die aan tafel voor discussie zorgen – en waarvan het antwoord gegarandeerd klopt. Daarom gaat er geen vraag online die niet eerst door een mens is gelezen, gecontroleerd en vrijgegeven.',
    statLabels: { reviewed: 'vragen gecontroleerd', approved: 'vrijgegeven', rejected: 'afgewezen' },
    sourcesHeading: 'Waar de vragen vandaan komen',
    sources: [
      <>
        <B>Open vragenverzamelingen</B> zoals de Open Trivia Database, OpenTriviaQA en Wikidata –
        vertaald, herschreven en aangepast aan het Duitse taalgebied. Bronnen en licenties vind je
        onder <In href="/nl/credits">Bronnen & licenties</In>.
      </>,
      <>
        <B>Nieuwe vragen</B>, speciaal geschreven voor afzonderlijke categorieën en gelegenheden –
        bijvoorbeeld onze kerstvragen.
      </>,
      <>
        <B>Hulp van AI:</B> veel nieuwe vragen en een deel van de vertalingen ontstaan als
        concept met hulp van AI. De AI doet voorstellen – of een vraag gepubliceerd wordt, beslist
        een mens.
      </>,
    ],
    rulesHeading: 'Onze regels voor een goede vraag',
    rules: [
      {
        lead: 'Precies één juist antwoord.',
        text: 'Als twee antwoorden te verdedigen zijn, wordt de vraag herschreven of geschrapt.',
      },
      {
        lead: 'Eerlijk op te lossen.',
        text: 'Geen pure opzoekdetails die je alleen met gericht speurwerk vindt – maar ook niets wat zo uit het schoolboek komt.',
      },
      {
        lead: 'De clou zit in het antwoord.',
        text: 'Goede vragen laten teams puzzelen en eindigen met ‘O ja, natuurlijk!’ in plaats van met een onbekende naam.',
      },
      {
        lead: 'Kort en goed voor te lezen.',
        text: 'Antwoorden van een paar woorden, vragen in natuurlijk Duits die prettig voor te lezen zijn.',
      },
      {
        lead: 'Dicht bij huis.',
        text: 'Veel vragen hebben een link met Duitsland, Oostenrijk of Zwitserland – geen Amerikaanse insiderkennis.',
      },
    ],
    reviewHeading: 'Elke vraag wordt met de hand vrijgegeven',
    reviewBody:
      'Nieuwe vragen komen eerst op een controlelijst. Daar wordt elke vraag afzonderlijk gelezen: klopt het antwoord? Is het eenduidig? Is de vraag eerlijk en leuk? Feiten waarover twijfel blijft, worden nagetrokken – bij twijfel vliegt de vraag eruit.',
    reviewStats: ({ reviewed, rejected, oneIn }) =>
      `Tot nu toe zijn zo ${reviewed} vragen gecontroleerd en daarvan ${rejected} afgewezen – ongeveer één op de ${oneIn} vragen haalt de verzameling dus niet.`,
    difficulty: ({ easy, medium, hard }) =>
      `Elke vrijgegeven vraag heeft een moeilijkheidsgraad: ${easy} makkelijk (de meesten weten het), ${medium} gemiddeld (op te lossen met wat nadenken) en ${hard} moeilijk (scheidt het kaf van het koren).`,
    errorsHeading: 'Een fout gevonden?',
    errorsBody: (
      <>
        In de <In href="/nl/generator">quizgenerator</In> kun je elke vraag met één klik melden.
        Gemelde vragen bekijken we en we corrigeren of verwijderen ze. Voor al het andere: neem
        contact op via het <In href="/nl/impressum">colofon</In>.
      </>
    ),
    whoHeading: 'Wie erachter zit',
    whoBody: (
      <>
        PubQuizPlanner wordt ontwikkeld en beheerd door Jan Ahrens – onafhankelijk, zonder
        uitgeverij of advertentiepartners. Het gebruik is gratis, zonder registratie en zonder
        advertenties. Welke gegevens daarbij worden verwerkt, staat in de{' '}
        <In href="/nl/datenschutz">privacyverklaring</In>.
      </>
    ),
    licenceBody: (
      <>
        Onze quizvragen vallen onder de vrije licentie CC BY-SA 4.0: je mag ze gebruiken en delen,
        zolang je ‘pubquizplanner.com’ als bron vermeldt. Meer details onder{' '}
        <In href="/nl/credits">Bronnen & licenties</In>.
      </>
    ),
    allQuestions: 'Alle quizvragen bekijken',
    createQuiz: 'Zelf een quiz maken',
  },

  pl: {
    title: 'Jak powstają nasze pytania quizowe',
    metaTitle: 'Jak powstają nasze pytania quizowe | PubQuizPlanner',
    metaDescription:
      'Kto stoi za PubQuizPlanner, skąd pochodzą pytania quizowe i jak każde pytanie jest ręcznie sprawdzane przed publikacją.',
    breadcrumbHome: 'Strona główna',
    intro:
      'PubQuizPlanner to niezależny projekt Jana Ahrensa. Cel: pytania quizowe, które wywołują przy stole dyskusję – i w których odpowiedź jest na pewno prawidłowa. Dlatego żadne pytanie nie trafia do sieci, zanim człowiek go nie przeczyta, nie sprawdzi i nie zatwierdzi.',
    statLabels: { reviewed: 'pytania sprawdzone', approved: 'zatwierdzone', rejected: 'odrzucone' },
    sourcesHeading: 'Skąd pochodzą pytania',
    sources: [
      <>
        <B>Otwarte zbiory pytań</B>, takie jak Open Trivia Database, OpenTriviaQA i Wikidata –
        przetłumaczone, przeredagowane i dopasowane do krajów niemieckojęzycznych. Źródła i
        licencje znajdziesz w zakładce <In href="/pl/credits">Źródła i licencje</In>.
      </>,
      <>
        <B>Nowe pytania</B>, pisane specjalnie z myślą o poszczególnych kategoriach i okazjach – na
        przykład nasze pytania świąteczne.
      </>,
      <>
        <B>Wsparcie AI:</B> wiele nowych pytań i część tłumaczeń powstaje jako szkic przy pomocy
        AI. AI podsuwa propozycje – o tym, czy pytanie zostanie opublikowane, decyduje człowiek.
      </>,
    ],
    rulesHeading: 'Nasze zasady dobrego pytania',
    rules: [
      {
        lead: 'Dokładnie jedna prawidłowa odpowiedź.',
        text: 'Jeśli da się obronić dwie odpowiedzi, pytanie jest przeformułowywane lub usuwane.',
      },
      {
        lead: 'Do rozwiązania w uczciwy sposób.',
        text: 'Żadnych szczegółów, które można znaleźć tylko po celowym researchu – ale też nic banalnego jak z podręcznika.',
      },
      {
        lead: 'Puenta tkwi w odpowiedzi.',
        text: 'Dobre pytania każą drużynom pogłówkować i kończą się okrzykiem „No przecież!”, a nie nieznanym nazwiskiem.',
      },
      {
        lead: 'Krótko i do przeczytania na głos.',
        text: 'Odpowiedzi z kilku słów, pytania w naturalnym języku niemieckim, które dobrze czyta się na głos.',
      },
      {
        lead: 'Blisko nas.',
        text: 'Wiele pytań dotyczy Niemiec, Austrii lub Szwajcarii – żadnej amerykańskiej wiedzy dla wtajemniczonych.',
      },
    ],
    reviewHeading: 'Każde pytanie jest zatwierdzane ręcznie',
    reviewBody:
      'Nowe pytania trafiają najpierw na listę do sprawdzenia. Tam każde jest czytane osobno: czy odpowiedź jest prawidłowa? Czy jest jednoznaczna? Czy pytanie jest uczciwe i ciekawe? Fakty budzące wątpliwości są weryfikowane – w razie wątpliwości pytanie wylatuje.',
    reviewStats: ({ reviewed, rejected, oneIn }) =>
      `Łączna liczba sprawdzonych w ten sposób pytań: ${reviewed}, z czego odrzucono ${rejected} – mniej więcej co ${oneIn}. pytanie nie trafia więc do zbioru.`,
    difficulty: ({ easy, medium, hard }) =>
      `Każde zatwierdzone pytanie ma poziom trudności: ${easy} łatwych (większość zna odpowiedź), ${medium} średnich (do rozwiązania po namyśle) i ${hard} trudnych (oddzielają ziarno od plew).`,
    errorsHeading: 'Znalazłeś błąd?',
    errorsBody: (
      <>
        W <In href="/pl/generator">generatorze quizów</In> każde pytanie możesz zgłosić jednym
        kliknięciem. Zgłoszone pytania sprawdzamy, a następnie poprawiamy lub usuwamy. W innych
        sprawach skontaktuj się z nami przez <In href="/pl/impressum">notę prawną</In>.
      </>
    ),
    whoHeading: 'Kto za tym stoi',
    whoBody: (
      <>
        PubQuizPlanner tworzy i prowadzi Jan Ahrens – niezależnie, bez wydawnictwa i partnerów
        reklamowych. Korzystanie jest bezpłatne, bez rejestracji i bez reklam. Jakie dane są przy
        tym przetwarzane, opisuje <In href="/pl/datenschutz">polityka prywatności</In>.
      </>
    ),
    licenceBody: (
      <>
        Nasze pytania quizowe są dostępne na wolnej licencji CC BY-SA 4.0: możesz je
        wykorzystywać i udostępniać dalej, o ile podasz „pubquizplanner.com” jako źródło.
        Szczegóły w zakładce <In href="/pl/credits">Źródła i licencje</In>.
      </>
    ),
    allQuestions: 'Zobacz wszystkie pytania quizowe',
    createQuiz: 'Stwórz własny quiz',
  },

  sv: {
    title: 'Så blir våra quizfrågor till',
    metaTitle: 'Så blir våra quizfrågor till | PubQuizPlanner',
    metaDescription:
      'Vem som står bakom PubQuizPlanner, var quizfrågorna kommer ifrån och hur varje fråga granskas för hand innan den publiceras.',
    breadcrumbHome: 'Startsida',
    intro:
      'PubQuizPlanner är ett oberoende projekt av Jan Ahrens. Målet: quizfrågor som sätter igång diskussionen vid bordet – och där svaret garanterat stämmer. Därför publiceras ingen fråga som inte först har lästs, granskats och godkänts av en människa.',
    statLabels: { reviewed: 'frågor granskade', approved: 'godkända', rejected: 'avvisade' },
    sourcesHeading: 'Var frågorna kommer ifrån',
    sources: [
      <>
        <B>Öppna frågesamlingar</B> som Open Trivia Database, OpenTriviaQA och Wikidata –
        översatta, omskrivna och anpassade till det tyskspråkiga området. Källor och licenser hittar
        du under <In href="/sv/credits">Källor & licenser</In>.
      </>,
      <>
        <B>Nya frågor</B>, skrivna särskilt för enskilda kategorier och tillfällen – till exempel
        våra julfrågor.
      </>,
      <>
        <B>Stöd av AI:</B> många nya frågor och en del av översättningarna tas fram som utkast med
        hjälp av AI. AI:n kommer med förslag – om en fråga publiceras avgör en människa.
      </>,
    ],
    rulesHeading: 'Våra regler för en bra fråga',
    rules: [
      {
        lead: 'Exakt ett rätt svar.',
        text: 'Om två svar går att försvara skrivs frågan om eller stryks.',
      },
      {
        lead: 'Rimlig att lösa.',
        text: 'Inga rena uppslagsdetaljer som bara går att hitta med riktad research – men inte heller något skolboksbanalt.',
      },
      {
        lead: 'Poängen sitter i svaret.',
        text: 'Bra frågor får lagen att klura och slutar med ”Ja, men självklart!” i stället för med ett okänt namn.',
      },
      {
        lead: 'Kort och lätt att läsa upp.',
        text: 'Svar på några få ord, frågor på naturlig tyska som är lätta att läsa upp.',
      },
      {
        lead: 'Nära oss.',
        text: 'Många frågor har anknytning till Tyskland, Österrike eller Schweiz – ingen amerikansk insiderkunskap.',
      },
    ],
    reviewHeading: 'Varje fråga godkänns för hand',
    reviewBody:
      'Nya frågor hamnar först på en granskningslista. Där läses varje fråga för sig: Stämmer svaret? Är det entydigt? Är frågan rättvis och underhållande? Fakta som det råder tvivel om kontrolleras – vid tvivel åker frågan ut.',
    reviewStats: ({ reviewed, rejected, oneIn }) =>
      `Hittills har ${reviewed} frågor granskats på det här sättet och ${rejected} av dem avvisats – ungefär en fråga av ${oneIn} tar sig alltså inte in i samlingen.`,
    difficulty: ({ easy, medium, hard }) =>
      `Varje godkänd fråga har en svårighetsgrad: ${easy} lätta (de flesta kan svaret), ${medium} medelsvåra (går att lösa med lite eftertanke) och ${hard} svåra (skiljer agnarna från vetet).`,
    errorsHeading: 'Hittat ett fel?',
    errorsBody: (
      <>
        I <In href="/sv/generator">quizgeneratorn</In> kan du anmäla varje fråga med ett klick.
        Anmälda frågor tittar vi på och rättar eller tar bort. För allt annat: kontakta oss via{' '}
        <In href="/sv/impressum">den juridiska informationen</In>.
      </>
    ),
    whoHeading: 'Vem som står bakom',
    whoBody: (
      <>
        PubQuizPlanner utvecklas och drivs av Jan Ahrens – oberoende, utan förlag eller
        annonspartner. Tjänsten är gratis, utan registrering och utan reklam. Vilka uppgifter som
        behandlas framgår av <In href="/sv/datenschutz">integritetspolicyn</In>.
      </>
    ),
    licenceBody: (
      <>
        Våra quizfrågor är licensierade under den fria licensen CC BY-SA 4.0: du får använda och
        sprida dem vidare så länge du anger ”pubquizplanner.com” som källa. Mer information under{' '}
        <In href="/sv/credits">Källor & licenser</In>.
      </>
    ),
    allQuestions: 'Se alla quizfrågor',
    createQuiz: 'Skapa ditt eget quiz',
  },

  fr: {
    title: 'Comment naissent nos questions de quiz',
    metaTitle: 'Comment naissent nos questions de quiz | PubQuizPlanner',
    metaDescription:
      'Qui se cache derrière PubQuizPlanner, d’où viennent les questions de quiz et comment chaque question est vérifiée à la main avant publication.',
    breadcrumbHome: 'Accueil',
    intro:
      'PubQuizPlanner est un projet indépendant de Jan Ahrens. L’objectif : des questions de quiz qui lancent le débat autour de la table – et dont la réponse est forcément juste. C’est pourquoi aucune question n’est mise en ligne sans avoir d’abord été lue, vérifiée et validée par un humain.',
    statLabels: { reviewed: 'questions vérifiées', approved: 'validées', rejected: 'refusées' },
    sourcesHeading: 'D’où viennent les questions',
    sources: [
      <>
        <B>Des banques de questions ouvertes</B> comme l’Open Trivia Database, OpenTriviaQA et
        Wikidata – traduites, réécrites et adaptées au monde germanophone. Les sources et licences
        se trouvent dans <In href="/fr/credits">Sources et licences</In>.
      </>,
      <>
        <B>De nouvelles questions</B>, écrites spécialement pour certaines catégories et
        occasions – par exemple nos questions de Noël.
      </>,
      <>
        <B>L’aide de l’IA :</B> beaucoup de nouvelles questions et une partie des traductions
        naissent sous forme de brouillon avec l’aide de l’IA. L’IA fait des propositions – c’est
        un humain qui décide si une question est publiée.
      </>,
    ],
    rulesHeading: 'Nos règles pour une bonne question',
    rules: [
      {
        lead: 'Une seule bonne réponse.',
        text: 'Si deux réponses se défendent, la question est reformulée ou supprimée.',
      },
      {
        lead: 'Résoluble à la loyale.',
        text: 'Pas de détails qu’on ne trouve qu’en cherchant exprès – mais rien de trivial façon manuel scolaire non plus.',
      },
      {
        lead: 'Le sel est dans la réponse.',
        text: 'Les bonnes questions font réfléchir les équipes et se terminent par un « Mais oui, bien sûr ! » plutôt que par un nom inconnu.',
      },
      {
        lead: 'Courtes et faciles à lire à voix haute.',
        text: 'Des réponses en quelques mots, des questions en allemand naturel, agréables à lire à voix haute.',
      },
      {
        lead: 'Proches de chez nous.',
        text: 'Beaucoup de questions ont un lien avec l’Allemagne, l’Autriche ou la Suisse – pas de culture d’initiés américaine.',
      },
    ],
    reviewHeading: 'Chaque question est validée à la main',
    reviewBody:
      'Les nouvelles questions arrivent d’abord dans une liste de relecture. Chacune y est lue individuellement : la réponse est-elle juste ? Est-elle sans ambiguïté ? La question est-elle équitable et amusante ? Les faits qui laissent un doute sont revérifiés – dans le doute, la question saute.',
    reviewStats: ({ reviewed, rejected, oneIn }) =>
      `Jusqu’ici, ${reviewed} questions ont été vérifiées ainsi et ${rejected} d’entre elles refusées – environ une question sur ${oneIn} n’entre donc pas dans la collection.`,
    difficulty: ({ easy, medium, hard }) =>
      `Chaque question validée a un niveau de difficulté : ${easy} faciles (la plupart des gens savent), ${medium} moyennes (on trouve en réfléchissant) et ${hard} difficiles (elles séparent le bon grain de l’ivraie).`,
    errorsHeading: 'Tu as trouvé une erreur ?',
    errorsBody: (
      <>
        Dans le <In href="/fr/generator">générateur de quiz</In>, tu peux signaler chaque question
        en un clic. Nous examinons les questions signalées, puis les corrigeons ou les retirons.
        Pour tout le reste : contacte-nous via les <In href="/fr/impressum">mentions légales</In>.
      </>
    ),
    whoHeading: 'Qui se cache derrière',
    whoBody: (
      <>
        PubQuizPlanner est développé et exploité par Jan Ahrens – en toute indépendance, sans
        éditeur ni partenaire publicitaire. L’utilisation est gratuite, sans inscription et sans
        publicité. Les données concernées sont décrites dans la{' '}
        <In href="/fr/datenschutz">politique de confidentialité</In>.
      </>
    ),
    licenceBody: (
      <>
        Nos questions de quiz sont sous licence libre CC BY-SA 4.0 : tu peux les utiliser et les
        partager, à condition de citer « pubquizplanner.com » comme source. Plus de détails dans
        <In href="/fr/credits">Sources et licences</In>.
      </>
    ),
    allQuestions: 'Voir toutes les questions de quiz',
    createQuiz: 'Créer ton propre quiz',
  },

  es: {
    title: 'Así se crean nuestras preguntas de quiz',
    metaTitle: 'Así se crean nuestras preguntas de quiz | PubQuizPlanner',
    metaDescription:
      'Quién está detrás de PubQuizPlanner, de dónde salen las preguntas de quiz y cómo se revisa a mano cada pregunta antes de publicarla.',
    breadcrumbHome: 'Inicio',
    intro:
      'PubQuizPlanner es un proyecto independiente de Jan Ahrens. El objetivo: preguntas de quiz que den que hablar en la mesa y cuya respuesta sea correcta, garantizado. Por eso no se publica ninguna pregunta que no haya leído, revisado y aprobado antes una persona.',
    statLabels: { reviewed: 'preguntas revisadas', approved: 'aprobadas', rejected: 'rechazadas' },
    sourcesHeading: 'De dónde salen las preguntas',
    sources: [
      <>
        <B>Colecciones abiertas de preguntas</B> como Open Trivia Database, OpenTriviaQA y
        Wikidata: traducidas, reescritas y adaptadas al ámbito germanohablante. Las fuentes y
        licencias están en <In href="/es/credits">Fuentes y licencias</In>.
      </>,
      <>
        <B>Preguntas nuevas</B>, escritas a propósito para categorías y ocasiones concretas, como
        nuestras preguntas de Navidad.
      </>,
      <>
        <B>Apoyo de IA:</B> muchas preguntas nuevas y parte de las traducciones nacen como
        borrador con ayuda de IA. La IA propone; si una pregunta se publica o no lo decide una
        persona.
      </>,
    ],
    rulesHeading: 'Nuestras reglas para una buena pregunta',
    rules: [
      {
        lead: 'Exactamente una respuesta correcta.',
        text: 'Si hay dos respuestas defendibles, la pregunta se reformula o se descarta.',
      },
      {
        lead: 'Que se pueda resolver de forma justa.',
        text: 'Nada de detalles que solo se encuentran buscando a propósito, pero tampoco obviedades de libro de texto.',
      },
      {
        lead: 'La gracia está en la respuesta.',
        text: 'Las buenas preguntas hacen pensar a los equipos y terminan con un «¡Ah, claro!» en lugar de con un nombre desconocido.',
      },
      {
        lead: 'Breves y fáciles de leer en voz alta.',
        text: 'Respuestas de pocas palabras y preguntas en un alemán natural que se leen bien en voz alta.',
      },
      {
        lead: 'Cercanas a nosotros.',
        text: 'Muchas preguntas tienen relación con Alemania, Austria o Suiza; nada de saber reservado a entendidos de EE. UU.',
      },
    ],
    reviewHeading: 'Cada pregunta se aprueba a mano',
    reviewBody:
      'Las preguntas nuevas van primero a una lista de revisión. Allí se lee cada una por separado: ¿es correcta la respuesta? ¿Es inequívoca? ¿Es la pregunta justa y entretenida? Los datos que dejan dudas se comprueban; ante la duda, la pregunta se descarta.',
    reviewStats: ({ reviewed, rejected, oneIn }) =>
      `Hasta ahora se han revisado así ${reviewed} preguntas y se han rechazado ${rejected}: aproximadamente una de cada ${oneIn} preguntas no llega a la colección.`,
    difficulty: ({ easy, medium, hard }) =>
      `Cada pregunta aprobada tiene un nivel de dificultad: ${easy} fáciles (la mayoría lo sabe), ${medium} intermedias (se resuelven pensando un poco) y ${hard} difíciles (separan el grano de la paja).`,
    errorsHeading: '¿Has encontrado un error?',
    errorsBody: (
      <>
        En el <In href="/es/generator">generador de quizzes</In> puedes notificar cualquier
        pregunta con un clic. Revisamos las preguntas notificadas y las corregimos o las
        retiramos. Para todo lo demás, contacta con nosotros a través del{' '}
        <In href="/es/impressum">aviso legal</In>.
      </>
    ),
    whoHeading: 'Quién está detrás',
    whoBody: (
      <>
        PubQuizPlanner lo desarrolla y gestiona Jan Ahrens, de forma independiente, sin editorial
        ni socios publicitarios. Su uso es gratuito, sin registro y sin publicidad. Qué datos se
        generan al usarlo se explica en la <In href="/es/datenschutz">política de privacidad</In>.
      </>
    ),
    licenceBody: (
      <>
        Nuestras preguntas de quiz están bajo la licencia libre CC BY-SA 4.0: puedes usarlas y
        compartirlas siempre que cites «pubquizplanner.com» como fuente. Más detalles en{' '}
        <In href="/es/credits">Fuentes y licencias</In>.
      </>
    ),
    allQuestions: 'Ver todas las preguntas de quiz',
    createQuiz: 'Crear tu propio quiz',
  },

  pt: {
    title: 'Como nascem as nossas perguntas de quiz',
    metaTitle: 'Como nascem as nossas perguntas de quiz | PubQuizPlanner',
    metaDescription:
      'Quem está por trás do PubQuizPlanner, de onde vêm as perguntas de quiz e como cada pergunta é verificada à mão antes de ser publicada.',
    breadcrumbHome: 'Início',
    intro:
      'O PubQuizPlanner é um projeto independente de Jan Ahrens. O objetivo: perguntas de quiz que façam a mesa discutir – e cuja resposta esteja garantidamente certa. Por isso, nenhuma pergunta vai para o ar sem antes ter sido lida, verificada e aprovada por uma pessoa.',
    statLabels: { reviewed: 'perguntas verificadas', approved: 'aprovadas', rejected: 'rejeitadas' },
    sourcesHeading: 'De onde vêm as perguntas',
    sources: [
      <>
        <B>Coleções abertas de perguntas</B>, como a Open Trivia Database, a OpenTriviaQA e a
        Wikidata – traduzidas, reescritas e adaptadas ao espaço de língua alemã. As fontes e
        licenças estão em <In href="/pt/credits">Fontes e licenças</In>.
      </>,
      <>
        <B>Perguntas novas</B>, escritas de propósito para categorias e ocasiões específicas – por
        exemplo, as nossas perguntas de Natal.
      </>,
      <>
        <B>Apoio de IA:</B> muitas perguntas novas e parte das traduções nascem como rascunho com
        a ajuda de IA. A IA faz sugestões – quem decide se uma pergunta é publicada é uma pessoa.
      </>,
    ],
    rulesHeading: 'As nossas regras para uma boa pergunta',
    rules: [
      {
        lead: 'Exatamente uma resposta certa.',
        text: 'Se duas respostas forem defensáveis, a pergunta é reformulada ou eliminada.',
      },
      {
        lead: 'Possível de resolver com justiça.',
        text: 'Nada de pormenores que só se encontram com pesquisa dirigida – mas também nada de banalidades de manual escolar.',
      },
      {
        lead: 'A graça está na resposta.',
        text: 'Boas perguntas põem as equipas a pensar e acabam com um «Ah, claro!» em vez de um nome desconhecido.',
      },
      {
        lead: 'Curtas e fáceis de ler em voz alta.',
        text: 'Respostas de poucas palavras, perguntas em alemão natural que se leem bem em voz alta.',
      },
      {
        lead: 'Perto de nós.',
        text: 'Muitas perguntas têm ligação à Alemanha, à Áustria ou à Suíça – nada de conhecimento de iniciados dos EUA.',
      },
    ],
    reviewHeading: 'Cada pergunta é aprovada à mão',
    reviewBody:
      'As perguntas novas vão primeiro para uma lista de revisão. Aí, cada uma é lida individualmente: a resposta está certa? É inequívoca? A pergunta é justa e divertida? Os factos que deixam dúvidas são verificados – na dúvida, a pergunta sai.',
    reviewStats: ({ reviewed, rejected, oneIn }) =>
      `Até agora, foram verificadas assim ${reviewed} perguntas e ${rejected} delas rejeitadas – cerca de uma em cada ${oneIn} perguntas não chega, portanto, à coleção.`,
    difficulty: ({ easy, medium, hard }) =>
      `Cada pergunta aprovada tem um nível de dificuldade: ${easy} fáceis (a maioria sabe), ${medium} médias (resolvem-se a pensar um pouco) e ${hard} difíceis (separam o trigo do joio).`,
    errorsHeading: 'Encontraste um erro?',
    errorsBody: (
      <>
        No <In href="/pt/generator">gerador de quizzes</In>, podes reportar qualquer pergunta com
        um clique. Analisamos as perguntas reportadas e corrigimo-las ou removemo-las. Para tudo o
        resto: contacta-nos através do <In href="/pt/impressum">aviso legal</In>.
      </>
    ),
    whoHeading: 'Quem está por trás',
    whoBody: (
      <>
        O PubQuizPlanner é desenvolvido e gerido por Jan Ahrens – de forma independente, sem
        editora nem parceiros publicitários. A utilização é gratuita, sem registo e sem
        publicidade. Que dados são gerados está explicado na{' '}
        <In href="/pt/datenschutz">política de privacidade</In>.
      </>
    ),
    licenceBody: (
      <>
        As nossas perguntas de quiz estão sob a licença livre CC BY-SA 4.0: podes usá-las e
        partilhá-las, desde que indiques «pubquizplanner.com» como fonte. Mais detalhes em{' '}
        <In href="/pt/credits">Fontes e licenças</In>.
      </>
    ),
    allQuestions: 'Ver todas as perguntas de quiz',
    createQuiz: 'Criar o teu próprio quiz',
  },
};
