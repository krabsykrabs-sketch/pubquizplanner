// Credits / sources & licences copy per locale. Informal register everywhere
// (du / je / tu / ty / tú / tu / du), like the rest of the site. Exception: the
// German CC summary quotes the official CC deed wording, which uses Sie.
//
// Keep the licence scope exact in every language: CC BY-SA 4.0 covers the quiz
// questions (questions, answers, fun facts) — NOT the software, design, logo or
// illustrations.
import type { ReactNode } from 'react';
import type { Locale } from '@/config/locales';
import { Ext, In } from './shared';

export interface CreditsCopy {
  title: string;
  metaTitle: string;
  metaDescription: string;
  licenceHeading: string;
  /** "Our questions are licensed under …" incl. the link to the CC deed. */
  licenceBody: ReactNode;
  attributionIntro: string;
  attributionLine: string;
  notCovered: string;
  /** Sentence linking to the ueber-uns page. */
  howMade: ReactNode;
  sourcesIntro: string;
  /** "licensed under" (before the source's licence name). */
  licensedUnder: string;
  /** Wikidata line after the domain, around "Creative Commons CC0". */
  cc0: { before: string; after: string };
  translatedNote: string;
  aiHeading: string;
  aiBody: string;
  summaryHeading: string;
  summaryGrant: string;
  summaryConditions: string;
  attributionTerm: string;
  attributionText: string;
  shareAlikeTerm: string;
  shareAlikeText: string;
  fullText: string;
}

const deed = (lang: string) => `https://creativecommons.org/licenses/by-sa/4.0/deed.${lang}`;

export const CREDITS: Record<Locale, CreditsCopy> = {
  de: {
    title: 'Quellenangaben & Lizenzen',
    metaTitle: 'Credits | PubQuizPlanner',
    metaDescription:
      'Quellen und Lizenzen von PubQuizPlanner: Unsere Quizfragen stehen unter CC BY-SA 4.0. So gibst du die Quelle richtig an.',
    licenceHeading: 'Lizenz unserer Quizfragen',
    licenceBody: (
      <>
        Die Quizfragen auf pubquizplanner.com – Fragen, Antworten und Fun Facts – stehen unter der
        Lizenz{' '}
        <Ext href={deed('de')} rel="license noopener noreferrer">
          Creative Commons Namensnennung – Weitergabe unter gleichen Bedingungen 4.0 (CC BY-SA 4.0)
        </Ext>
        . Du darfst sie kopieren, bearbeiten und weitergeben, auch kommerziell, solange du die
        Quelle angibst und Bearbeitungen unter derselben Lizenz weitergibst.
      </>
    ),
    attributionIntro: 'So geht die Quellenangabe, zum Beispiel auf einem Arbeitsblatt:',
    attributionLine: 'Quizfragen: PubQuizPlanner (pubquizplanner.com), CC BY-SA 4.0',
    notCovered:
      'Nicht unter dieser Lizenz stehen die Software, das Design, das Logo und die Illustrationen der Website.',
    howMade: (
      <>
        Wie unsere Fragen entstehen und geprüft werden, steht unter{' '}
        <In href="/de/ueber-uns">So entstehen unsere Quizfragen</In>.
      </>
    ),
    sourcesIntro: 'Teile unserer Fragendatenbank basieren auf folgenden Quellen:',
    licensedUnder: 'lizenziert unter',
    cc0: { before: 'Daten stehen unter', after: 'zur Verfügung' },
    translatedNote:
      'Fragen aus diesen Quellen wurden ins Deutsche übersetzt, redaktionell bearbeitet und auf Richtigkeit geprüft.',
    aiHeading: 'Einsatz von KI',
    aiBody:
      'Ein Teil der Fragen wurde mit Unterstützung von KI entworfen oder übersetzt. Jede Frage wird vor der Veröffentlichung von einem Menschen gelesen, auf Richtigkeit geprüft und erst dann freigegeben.',
    summaryHeading: 'CC BY-SA 4.0 — Zusammenfassung:',
    summaryGrant:
      'Sie dürfen das Material in jedwedem Format oder Medium vervielfältigen und weiterverbreiten, das Material remixen, verändern und darauf aufbauen, und zwar für beliebige Zwecke, sogar kommerziell.',
    summaryConditions: 'Unter folgenden Bedingungen:',
    attributionTerm: 'Namensnennung',
    attributionText:
      'Sie müssen angemessene Urheber- und Rechteangaben machen und einen Link zur Lizenz beifügen.',
    shareAlikeTerm: 'Weitergabe unter gleichen Bedingungen',
    shareAlikeText:
      'Wenn Sie das Material remixen, verändern oder anderweitig direkt darauf aufbauen, dürfen Sie Ihre Beiträge nur unter derselben Lizenz verbreiten.',
    fullText: 'Vollständiger Lizenztext:',
  },

  nl: {
    title: 'Bronnen & licenties',
    metaTitle: 'Credits: bronnen & licenties | PubQuizPlanner',
    metaDescription:
      'Bronnen en licenties van PubQuizPlanner: onze quizvragen vallen onder CC BY-SA 4.0. Zo vermeld je de bron op de juiste manier.',
    licenceHeading: 'Licentie van onze quizvragen',
    licenceBody: (
      <>
        De quizvragen op pubquizplanner.com – vragen, antwoorden en fun facts – vallen onder de
        licentie{' '}
        <Ext href={deed('nl')} rel="license noopener noreferrer">
          Creative Commons Naamsvermelding-GelijkDelen 4.0 Internationaal (CC BY-SA 4.0)
        </Ext>
        . Je mag ze kopiëren, bewerken en verspreiden, ook commercieel, zolang je de bron vermeldt
        en bewerkingen onder dezelfde licentie deelt.
      </>
    ),
    attributionIntro: 'Zo vermeld je de bron, bijvoorbeeld op een werkblad:',
    attributionLine: 'Quizvragen: PubQuizPlanner (pubquizplanner.com), CC BY-SA 4.0',
    notCovered:
      'De software, het design, het logo en de illustraties van de website vallen niet onder deze licentie.',
    howMade: (
      <>
        Hoe onze vragen ontstaan en gecontroleerd worden, lees je op{' '}
        <In href="/nl/ueber-uns">Zo ontstaan onze quizvragen</In>.
      </>
    ),
    sourcesIntro: 'Delen van onze vragendatabase zijn gebaseerd op de volgende bronnen:',
    licensedUnder: 'gelicentieerd onder de',
    cc0: { before: 'gegevens beschikbaar onder', after: '' },
    translatedNote:
      'Vragen uit deze bronnen zijn in het Duits vertaald, redactioneel bewerkt en op juistheid gecontroleerd.',
    aiHeading: 'Inzet van AI',
    aiBody:
      'Een deel van de vragen is met hulp van AI opgesteld of vertaald. Elke vraag wordt vóór publicatie door een mens gelezen, op juistheid gecontroleerd en pas dan vrijgegeven.',
    summaryHeading: 'CC BY-SA 4.0 — samenvatting:',
    summaryGrant:
      'Je mag het materiaal in elk formaat of medium kopiëren en verder verspreiden, het remixen, veranderen en erop voortbouwen, voor elk doel, zelfs commercieel.',
    summaryConditions: 'Onder de volgende voorwaarden:',
    attributionTerm: 'Naamsvermelding',
    attributionText:
      'Je moet de maker en de rechthebbenden op passende wijze vermelden en een link naar de licentie toevoegen.',
    shareAlikeTerm: 'GelijkDelen',
    shareAlikeText:
      'Als je het materiaal remixt, verandert of er op een andere manier direct op voortbouwt, mag je jouw bijdragen alleen onder dezelfde licentie verspreiden.',
    fullText: 'Volledige licentietekst:',
  },

  pl: {
    title: 'Źródła i licencje',
    metaTitle: 'Credits: źródła i licencje | PubQuizPlanner',
    metaDescription:
      'Źródła i licencje PubQuizPlanner: nasze pytania quizowe są dostępne na licencji CC BY-SA 4.0. Zobacz, jak poprawnie podać źródło.',
    licenceHeading: 'Licencja naszych pytań quizowych',
    licenceBody: (
      <>
        Pytania quizowe na pubquizplanner.com – pytania, odpowiedzi i ciekawostki – są dostępne na
        licencji{' '}
        <Ext href={deed('pl')} rel="license noopener noreferrer">
          Creative Commons Uznanie autorstwa – Na tych samych warunkach 4.0 Międzynarodowe (CC
          BY-SA 4.0)
        </Ext>
        . Możesz je kopiować, przerabiać i rozpowszechniać, także komercyjnie, pod warunkiem że
        podasz źródło, a swoje przeróbki udostępnisz na tej samej licencji.
      </>
    ),
    attributionIntro: 'Tak podasz źródło, na przykład na karcie pracy:',
    attributionLine: 'Pytania quizowe: PubQuizPlanner (pubquizplanner.com), CC BY-SA 4.0',
    notCovered:
      'Licencja ta nie obejmuje oprogramowania, projektu graficznego, logo ani ilustracji strony.',
    howMade: (
      <>
        Jak powstają i są sprawdzane nasze pytania, przeczytasz na stronie{' '}
        <In href="/pl/ueber-uns">Jak powstają nasze pytania quizowe</In>.
      </>
    ),
    sourcesIntro: 'Część naszej bazy pytań opiera się na następujących źródłach:',
    licensedUnder: 'na licencji',
    cc0: { before: 'dane dostępne na licencji', after: '' },
    translatedNote:
      'Pytania z tych źródeł zostały przetłumaczone na niemiecki, opracowane redakcyjnie i sprawdzone pod kątem poprawności.',
    aiHeading: 'Wykorzystanie AI',
    aiBody:
      'Część pytań powstała lub została przetłumaczona z pomocą AI. Każde pytanie przed publikacją czyta człowiek, sprawdza jego poprawność i dopiero wtedy je zatwierdza.',
    summaryHeading: 'CC BY-SA 4.0 — w skrócie:',
    summaryGrant:
      'Możesz kopiować i rozpowszechniać materiał w dowolnym formacie lub medium, a także go remiksować, zmieniać i tworzyć na jego podstawie – w dowolnym celu, nawet komercyjnym.',
    summaryConditions: 'Na następujących warunkach:',
    attributionTerm: 'Uznanie autorstwa',
    attributionText:
      'Musisz w odpowiedni sposób podać autorstwo i informacje o prawach oraz dołączyć link do licencji.',
    shareAlikeTerm: 'Na tych samych warunkach',
    shareAlikeText:
      'Jeśli remiksujesz, zmieniasz materiał lub w inny sposób bezpośrednio na nim budujesz, możesz rozpowszechniać swoje utwory wyłącznie na tej samej licencji.',
    fullText: 'Pełny tekst licencji:',
  },

  sv: {
    title: 'Källor och licenser',
    metaTitle: 'Credits: källor och licenser | PubQuizPlanner',
    metaDescription:
      'Källor och licenser för PubQuizPlanner: våra quizfrågor är licensierade under CC BY-SA 4.0. Så anger du källan på rätt sätt.',
    licenceHeading: 'Licens för våra quizfrågor',
    licenceBody: (
      <>
        Quizfrågorna på pubquizplanner.com – frågor, svar och kul fakta – är licensierade under{' '}
        <Ext href={deed('sv')} rel="license noopener noreferrer">
          Creative Commons Erkännande-DelaLika 4.0 Internationell (CC BY-SA 4.0)
        </Ext>
        . Du får kopiera, bearbeta och sprida dem, även kommersiellt, så länge du anger källan och
        delar bearbetningar under samma licens.
      </>
    ),
    attributionIntro: 'Så anger du källan, till exempel på ett arbetsblad:',
    attributionLine: 'Quizfrågor: PubQuizPlanner (pubquizplanner.com), CC BY-SA 4.0',
    notCovered:
      'Webbplatsens programvara, design, logotyp och illustrationer omfattas inte av denna licens.',
    howMade: (
      <>
        Hur våra frågor blir till och granskas kan du läsa under{' '}
        <In href="/sv/ueber-uns">Så blir våra quizfrågor till</In>.
      </>
    ),
    sourcesIntro: 'Delar av vår frågedatabas bygger på följande källor:',
    licensedUnder: 'licensierad under',
    cc0: { before: 'data tillgängliga under', after: '' },
    translatedNote:
      'Frågor från dessa källor har översatts till tyska, redigerats och faktagranskats.',
    aiHeading: 'Användning av AI',
    aiBody:
      'En del av frågorna har skrivits eller översatts med hjälp av AI. Varje fråga läses av en människa före publicering, kontrolleras för att vara korrekt och godkänns först därefter.',
    summaryHeading: 'CC BY-SA 4.0 — sammanfattning:',
    summaryGrant:
      'Du får kopiera och vidaresprida materialet i vilket format eller medium som helst, remixa, ändra och bygga vidare på det, för alla ändamål, även kommersiellt.',
    summaryConditions: 'På följande villkor:',
    attributionTerm: 'Erkännande',
    attributionText:
      'Du måste ge ett korrekt erkännande till upphovspersonen och rättighetsinnehavaren och länka till licensen.',
    shareAlikeTerm: 'DelaLika',
    shareAlikeText:
      'Om du remixar, ändrar eller på annat sätt bygger vidare direkt på materialet får du bara sprida dina bidrag under samma licens.',
    fullText: 'Fullständig licenstext:',
  },

  fr: {
    title: 'Sources et licences',
    metaTitle: 'Crédits : sources et licences | PubQuizPlanner',
    metaDescription:
      'Sources et licences de PubQuizPlanner : nos questions de quiz sont sous licence CC BY-SA 4.0. Voici comment citer correctement la source.',
    licenceHeading: 'Licence de nos questions de quiz',
    licenceBody: (
      <>
        Les questions de quiz de pubquizplanner.com – questions, réponses et anecdotes – sont
        publiées sous la licence{' '}
        <Ext href={deed('fr')} rel="license noopener noreferrer">
          Creative Commons Attribution – Partage dans les mêmes conditions 4.0 International (CC
          BY-SA 4.0)
        </Ext>
        . Tu peux les copier, les modifier et les partager, y compris à des fins commerciales, à
        condition de citer la source et de partager tes modifications sous la même licence.
      </>
    ),
    attributionIntro: 'Voici comment citer la source, par exemple sur une fiche d’exercices :',
    attributionLine: 'Questions de quiz : PubQuizPlanner (pubquizplanner.com), CC BY-SA 4.0',
    notCovered:
      'Le logiciel, le design, le logo et les illustrations du site ne sont pas couverts par cette licence.',
    howMade: (
      <>
        Pour savoir comment nos questions sont créées et vérifiées, consulte{' '}
        <In href="/fr/ueber-uns">Comment naissent nos questions de quiz</In>.
      </>
    ),
    sourcesIntro: 'Une partie de notre base de questions repose sur les sources suivantes :',
    licensedUnder: 'sous licence',
    cc0: { before: 'données disponibles sous licence', after: '' },
    translatedNote:
      'Les questions issues de ces sources ont été traduites en allemand, retravaillées sur le plan rédactionnel et vérifiées.',
    aiHeading: 'Utilisation de l’IA',
    aiBody:
      'Une partie des questions a été rédigée ou traduite avec l’aide de l’IA. Avant publication, chaque question est lue par un humain, vérifiée, et seulement ensuite validée.',
    summaryHeading: 'CC BY-SA 4.0 — résumé :',
    summaryGrant:
      'Tu peux copier et redistribuer le matériel sous n’importe quel format ou support, le remixer, le transformer et créer à partir de celui-ci, pour toute utilisation, y compris commerciale.',
    summaryConditions: 'Selon les conditions suivantes :',
    attributionTerm: 'Attribution',
    attributionText:
      'Tu dois créditer l’œuvre de manière appropriée et fournir un lien vers la licence.',
    shareAlikeTerm: 'Partage dans les mêmes conditions',
    shareAlikeText:
      'Si tu remixes, transformes ou crées à partir du matériel, tu dois diffuser tes contributions sous la même licence.',
    fullText: 'Texte intégral de la licence :',
  },

  es: {
    title: 'Fuentes y licencias',
    metaTitle: 'Créditos: fuentes y licencias | PubQuizPlanner',
    metaDescription:
      'Fuentes y licencias de PubQuizPlanner: nuestras preguntas de quiz están bajo licencia CC BY-SA 4.0. Así se cita correctamente la fuente.',
    licenceHeading: 'Licencia de nuestras preguntas de quiz',
    licenceBody: (
      <>
        Las preguntas de quiz de pubquizplanner.com –preguntas, respuestas y datos curiosos– están
        bajo la licencia{' '}
        <Ext href={deed('es')} rel="license noopener noreferrer">
          Creative Commons Atribución-CompartirIgual 4.0 Internacional (CC BY-SA 4.0)
        </Ext>
        . Puedes copiarlas, modificarlas y compartirlas, también con fines comerciales, siempre que
        cites la fuente y compartas tus modificaciones bajo la misma licencia.
      </>
    ),
    attributionIntro: 'Así se cita la fuente, por ejemplo en una ficha de trabajo:',
    attributionLine: 'Preguntas de quiz: PubQuizPlanner (pubquizplanner.com), CC BY-SA 4.0',
    notCovered:
      'El software, el diseño, el logotipo y las ilustraciones del sitio web no están cubiertos por esta licencia.',
    howMade: (
      <>
        Cómo se crean y se revisan nuestras preguntas lo encontrarás en{' '}
        <In href="/es/ueber-uns">Así se crean nuestras preguntas de quiz</In>.
      </>
    ),
    sourcesIntro: 'Parte de nuestra base de preguntas se basa en las siguientes fuentes:',
    licensedUnder: 'con licencia',
    cc0: { before: 'datos disponibles bajo', after: '' },
    translatedNote:
      'Las preguntas de estas fuentes se tradujeron al alemán, se editaron y se comprobó que fueran correctas.',
    aiHeading: 'Uso de IA',
    aiBody:
      'Parte de las preguntas se redactó o tradujo con ayuda de IA. Antes de publicarse, cada pregunta la lee una persona, que comprueba que sea correcta y solo entonces la aprueba.',
    summaryHeading: 'CC BY-SA 4.0 — resumen:',
    summaryGrant:
      'Puedes copiar y redistribuir el material en cualquier medio o formato, y remezclarlo, transformarlo y crear a partir de él, para cualquier finalidad, incluso comercial.',
    summaryConditions: 'Bajo las siguientes condiciones:',
    attributionTerm: 'Atribución',
    attributionText:
      'Debes reconocer adecuadamente la autoría y los derechos, y proporcionar un enlace a la licencia.',
    shareAlikeTerm: 'CompartirIgual',
    shareAlikeText:
      'Si remezclas, transformas o creas a partir del material, debes difundir tus contribuciones bajo la misma licencia.',
    fullText: 'Texto completo de la licencia:',
  },

  pt: {
    title: 'Fontes e licenças',
    metaTitle: 'Créditos: fontes e licenças | PubQuizPlanner',
    metaDescription:
      'Fontes e licenças do PubQuizPlanner: as nossas perguntas de quiz estão sob a licença CC BY-SA 4.0. Vê como indicar a fonte corretamente.',
    licenceHeading: 'Licença das nossas perguntas de quiz',
    licenceBody: (
      <>
        As perguntas de quiz do pubquizplanner.com – perguntas, respostas e curiosidades – estão
        sob a licença{' '}
        <Ext href={deed('pt')} rel="license noopener noreferrer">
          Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional (CC BY-SA 4.0)
        </Ext>
        . Podes copiá-las, modificá-las e partilhá-las, também para fins comerciais, desde que
        indiques a fonte e partilhes as tuas modificações sob a mesma licença.
      </>
    ),
    attributionIntro: 'Assim indicas a fonte, por exemplo numa ficha de trabalho:',
    attributionLine: 'Perguntas de quiz: PubQuizPlanner (pubquizplanner.com), CC BY-SA 4.0',
    notCovered:
      'O software, o design, o logótipo e as ilustrações do site não estão abrangidos por esta licença.',
    howMade: (
      <>
        Como as nossas perguntas são criadas e verificadas, descobres em{' '}
        <In href="/pt/ueber-uns">Como nascem as nossas perguntas de quiz</In>.
      </>
    ),
    sourcesIntro: 'Parte da nossa base de perguntas baseia-se nas seguintes fontes:',
    licensedUnder: 'licenciado sob a',
    cc0: { before: 'dados disponíveis sob', after: '' },
    translatedNote:
      'As perguntas destas fontes foram traduzidas para alemão, revistas editorialmente e verificadas quanto à sua exatidão.',
    aiHeading: 'Utilização de IA',
    aiBody:
      'Parte das perguntas foi redigida ou traduzida com a ajuda de IA. Antes de ser publicada, cada pergunta é lida por uma pessoa, verificada e só depois aprovada.',
    summaryHeading: 'CC BY-SA 4.0 — resumo:',
    summaryGrant:
      'Podes copiar e redistribuir o material em qualquer suporte ou formato, bem como remisturá-lo, transformá-lo e criar a partir dele, para qualquer fim, mesmo comercial.',
    summaryConditions: 'Nas seguintes condições:',
    attributionTerm: 'Atribuição',
    attributionText:
      'Tens de dar o crédito apropriado aos autores e titulares de direitos e incluir uma ligação para a licença.',
    shareAlikeTerm: 'CompartilhaIgual',
    shareAlikeText:
      'Se remisturares, transformares ou criares a partir do material, só podes distribuir as tuas contribuições sob a mesma licença.',
    fullText: 'Texto integral da licença:',
  },
};
