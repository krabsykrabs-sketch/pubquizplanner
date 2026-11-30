// Impressum copy per locale. German is legally binding; the other locales are
// informational translations (the page shows a note saying so). German law
// citations (§ 5 DDG; liability under Art. 4–8 of the EU Digital Services Act)
// stay as they are in every language, with a short gloss where helpful.
//
// Keep the copyright exception in sync with credits.tsx: CC BY-SA 4.0 covers the
// quiz questions (questions, answers, fun facts) — NOT the software, design,
// logo or illustrations.
import type { ReactNode } from 'react';
import type { Locale } from '@/config/locales';
import { In } from './shared';

export interface ImpressumCopy {
  title: string;
  metaTitle: string;
  metaDescription: string;
  providerHeading: string;
  country: string;
  emailLabel: string;
  phoneLabel: string;
  phoneValue: string;
  sections: { heading: string; paragraphs: ReactNode[] }[];
  noCookies: ReactNode;
}

export const IMPRESSUM: Record<Locale, ImpressumCopy> = {
  de: {
    title: 'Impressum',
    metaTitle: 'Impressum | PubQuizPlanner',
    metaDescription:
      'Impressum von PubQuizPlanner: Anbieterkennzeichnung, Kontakt sowie Hinweise zu Haftung und Urheberrecht.',
    providerHeading: 'Angaben gemäß § 5 DDG',
    country: 'Spanien',
    emailLabel: 'E-Mail',
    phoneLabel: 'Telefon',
    phoneValue: 'Auf Anfrage',
    sections: [
      {
        heading: 'Haftung für Inhalte',
        paragraphs: [
          'Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Für fremde Informationen, die wir übermitteln oder speichern, richtet sich unsere Verantwortlichkeit nach Art. 4 bis 8 der Verordnung (EU) 2022/2065 (Digital Services Act, DSA). Danach sind wir als Diensteanbieter nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen (Art. 8 DSA).',
          'Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.',
        ],
      },
      {
        heading: 'Haftung für Links',
        paragraphs: [
          'Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.',
          'Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.',
        ],
      },
      {
        heading: 'Urheberrecht',
        paragraphs: [
          'Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.',
          <>
            Ausgenommen hiervon sind unsere Quizfragen (Fragen, Antworten und Fun Facts): Sie stehen
            unter der Lizenz Creative Commons Namensnennung – Weitergabe unter gleichen Bedingungen
            4.0 (CC BY-SA 4.0) und dürfen unter Angabe der Quelle und Weitergabe unter gleichen
            Bedingungen auch kommerziell genutzt werden. Einzelheiten finden Sie unter{' '}
            <In href="/de/credits">Quellenangaben & Lizenzen</In>. Software, Design, Logo und
            Illustrationen der Website stehen nicht unter dieser Lizenz; für sie gilt der vorstehende
            Absatz.
          </>,
          'Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.',
        ],
      },
    ],
    noCookies: (
      <>
        Diese Website verwendet keine Cookies. In unserer Anwendung speichern wir keine
        personenbezogenen Daten; zur Ermittlung des Landes wird Ihre IP-Adresse jedoch an GeoJS
        übermittelt, und der Webserver erfasst technische Zugriffsdaten in Server-Logfiles.
        Einzelheiten finden Sie in der <In href="/de/datenschutz">Datenschutzerklärung</In>.
      </>
    ),
  },

  nl: {
    title: 'Colofon',
    metaTitle: 'Colofon | PubQuizPlanner',
    metaDescription:
      'Colofon van PubQuizPlanner: gegevens van de aanbieder, contact en informatie over aansprakelijkheid en auteursrecht.',
    providerHeading: 'Gegevens overeenkomstig § 5 DDG (Duitse Digitale-Dienste-Gesetz)',
    country: 'Spanje',
    emailLabel: 'E-mail',
    phoneLabel: 'Telefoon',
    phoneValue: 'Op aanvraag',
    sections: [
      {
        heading: 'Aansprakelijkheid voor inhoud',
        paragraphs: [
          'Als dienstverlener zijn wij op grond van de algemene wetgeving verantwoordelijk voor onze eigen inhoud op deze pagina’s. Voor informatie van derden die wij doorgeven of opslaan, wordt onze aansprakelijkheid bepaald door de artikelen 4 tot en met 8 van Verordening (EU) 2022/2065 (digitaledienstenverordening, Digital Services Act, DSA). Volgens die bepalingen zijn wij als dienstverlener niet verplicht om doorgegeven of opgeslagen informatie van derden te controleren of te onderzoeken of er omstandigheden zijn die op onrechtmatige activiteiten wijzen (art. 8 DSA).',
          'Verplichtingen om het gebruik van informatie op grond van de algemene wetgeving te verwijderen of te blokkeren, blijven hierdoor onverlet. Aansprakelijkheid in dit verband is echter pas mogelijk vanaf het moment dat wij kennis krijgen van een concrete inbreuk. Zodra wij van dergelijke inbreuken op de hoogte zijn, verwijderen wij de betreffende inhoud onmiddellijk.',
        ],
      },
      {
        heading: 'Aansprakelijkheid voor links',
        paragraphs: [
          'Onze website bevat links naar externe websites van derden, op de inhoud waarvan wij geen invloed hebben. Daarom kunnen wij voor deze externe inhoud ook geen garantie bieden. Voor de inhoud van de gelinkte pagina’s is altijd de betreffende aanbieder of beheerder van die pagina’s verantwoordelijk. De gelinkte pagina’s zijn op het moment van linken gecontroleerd op mogelijke wetsovertredingen. Onrechtmatige inhoud was op dat moment niet herkenbaar.',
          'Een permanente inhoudelijke controle van de gelinkte pagina’s is zonder concrete aanwijzingen voor een inbreuk echter niet redelijk. Zodra wij van inbreuken op de hoogte zijn, verwijderen wij dergelijke links onmiddellijk.',
        ],
      },
      {
        heading: 'Auteursrecht',
        paragraphs: [
          'De door de beheerders van deze website gemaakte inhoud en werken op deze pagina’s vallen onder het Duitse auteursrecht. Voor verveelvoudiging, bewerking, verspreiding en elke vorm van exploitatie buiten de grenzen van het auteursrecht is de schriftelijke toestemming van de betreffende auteur of maker vereist. Downloads en kopieën van deze website zijn uitsluitend toegestaan voor privé- en niet-commercieel gebruik.',
          <>
            Hierop vormen onze quizvragen (vragen, antwoorden en fun facts) een uitzondering: zij
            vallen onder de licentie Creative Commons Naamsvermelding-GelijkDelen 4.0 Internationaal
            (CC BY-SA 4.0) en mogen met bronvermelding en onder dezelfde licentie ook commercieel
            worden gebruikt. Meer informatie vindt u op{' '}
            <In href="/nl/credits">Bronnen & licenties</In>. De software, het design, het logo en de
            illustraties van de website vallen niet onder deze licentie; daarvoor geldt de vorige
            alinea.
          </>,
          'Voor zover de inhoud op deze website niet door de beheerder is gemaakt, worden de auteursrechten van derden gerespecteerd. Inhoud van derden wordt in het bijzonder als zodanig aangeduid. Mocht u toch een inbreuk op het auteursrecht opmerken, dan stellen wij een melding daarvan op prijs. Zodra wij van inbreuken op de hoogte zijn, verwijderen wij dergelijke inhoud onmiddellijk.',
        ],
      },
    ],
    noCookies: (
      <>
        Deze website gebruikt geen cookies. In onze applicatie slaan wij geen persoonsgegevens op;
        om het land te bepalen wordt uw IP-adres echter aan GeoJS doorgegeven, en de webserver legt
        technische toegangsgegevens vast in serverlogbestanden. Meer informatie vindt u in de{' '}
        <In href="/nl/datenschutz">privacyverklaring</In>.
      </>
    ),
  },

  pl: {
    title: 'Nota prawna',
    metaTitle: 'Nota prawna | PubQuizPlanner',
    metaDescription:
      'Nota prawna PubQuizPlanner: dane usługodawcy, kontakt oraz informacje o odpowiedzialności i prawach autorskich.',
    providerHeading: 'Informacje zgodnie z § 5 DDG (niemiecka ustawa o usługach cyfrowych)',
    country: 'Hiszpania',
    emailLabel: 'E-mail',
    phoneLabel: 'Telefon',
    phoneValue: 'Na życzenie',
    sections: [
      {
        heading: 'Odpowiedzialność za treści',
        paragraphs: [
          'Jako usługodawca odpowiadamy za własne treści na tych stronach na podstawie przepisów ogólnych. W odniesieniu do informacji osób trzecich, które przekazujemy lub przechowujemy, nasza odpowiedzialność określona jest w art. 4–8 rozporządzenia (UE) 2022/2065 (akt o usługach cyfrowych, Digital Services Act, DSA). Zgodnie z tymi przepisami jako usługodawca nie mamy obowiązku monitorowania przekazywanych lub przechowywanych informacji osób trzecich ani poszukiwania okoliczności wskazujących na działalność niezgodną z prawem (art. 8 DSA).',
          'Nie narusza to obowiązków usunięcia informacji lub zablokowania korzystania z nich wynikających z przepisów ogólnych. Odpowiedzialność w tym zakresie jest jednak możliwa dopiero od chwili uzyskania wiedzy o konkretnym naruszeniu prawa. Po uzyskaniu wiedzy o takich naruszeniach niezwłocznie usuniemy te treści.',
        ],
      },
      {
        heading: 'Odpowiedzialność za linki',
        paragraphs: [
          'Nasza strona zawiera linki do zewnętrznych stron internetowych osób trzecich, na których treść nie mamy wpływu. Dlatego nie możemy przyjąć żadnej odpowiedzialności za te cudze treści. Za treść stron, do których prowadzą linki, odpowiada zawsze ich dostawca lub operator. Strony te zostały w chwili umieszczenia linku sprawdzone pod kątem możliwych naruszeń prawa. W tym momencie nie stwierdzono treści niezgodnych z prawem.',
          'Stała kontrola treści stron, do których prowadzą linki, bez konkretnych przesłanek naruszenia prawa nie jest jednak możliwa do wymagania. Po uzyskaniu wiedzy o naruszeniach prawa niezwłocznie usuniemy takie linki.',
        ],
      },
      {
        heading: 'Prawa autorskie',
        paragraphs: [
          'Treści i utwory stworzone na tych stronach przez ich operatorów podlegają niemieckiemu prawu autorskiemu. Zwielokrotnianie, opracowywanie, rozpowszechnianie oraz wszelkie formy wykorzystania wykraczające poza granice prawa autorskiego wymagają pisemnej zgody danego autora lub twórcy. Pobieranie i kopiowanie tej strony jest dozwolone wyłącznie do użytku prywatnego, niekomercyjnego.',
          <>
            Wyjątek stanowią nasze pytania quizowe (pytania, odpowiedzi i ciekawostki): są one
            udostępniane na licencji Creative Commons Uznanie autorstwa – Na tych samych warunkach
            4.0 Międzynarodowe (CC BY-SA 4.0) i mogą być wykorzystywane również w celach
            komercyjnych, pod warunkiem podania źródła i udostępniania opracowań na tej samej
            licencji. Szczegóły znajdą Państwo na stronie{' '}
            <In href="/pl/credits">Źródła i licencje</In>. Licencja ta nie obejmuje oprogramowania,
            projektu graficznego, logo ani ilustracji strony; dotyczy ich poprzedni akapit.
          </>,
          'O ile treści na tej stronie nie zostały stworzone przez operatora, przestrzegane są prawa autorskie osób trzecich. W szczególności treści osób trzecich są oznaczone jako takie. Jeśli mimo to zauważą Państwo naruszenie praw autorskich, prosimy o stosowną informację. Po uzyskaniu wiedzy o naruszeniach prawa niezwłocznie usuniemy takie treści.',
        ],
      },
    ],
    noCookies: (
      <>
        Ta strona nie używa plików cookie. W naszej aplikacji nie przechowujemy danych osobowych; w
        celu ustalenia kraju Państwa adres IP jest jednak przekazywany do GeoJS, a serwer WWW
        zapisuje techniczne dane dostępowe w plikach dziennika. Szczegóły znajdą Państwo w{' '}
        <In href="/pl/datenschutz">polityce prywatności</In>.
      </>
    ),
  },

  sv: {
    title: 'Juridisk information',
    metaTitle: 'Juridisk information | PubQuizPlanner',
    metaDescription:
      'Juridisk information om PubQuizPlanner: uppgifter om tjänsteleverantören, kontakt samt information om ansvar och upphovsrätt.',
    providerHeading: 'Uppgifter enligt § 5 DDG (tyska Digitale-Dienste-Gesetz)',
    country: 'Spanien',
    emailLabel: 'E-post',
    phoneLabel: 'Telefon',
    phoneValue: 'På begäran',
    sections: [
      {
        heading: 'Ansvar för innehåll',
        paragraphs: [
          'Som tjänsteleverantör ansvarar vi för vårt eget innehåll på dessa sidor i enlighet med allmän lag. För information från tredje part som vi överför eller lagrar regleras vårt ansvar av artiklarna 4–8 i förordning (EU) 2022/2065 (förordningen om digitala tjänster, Digital Services Act, DSA). Enligt dessa bestämmelser är vi som tjänsteleverantör inte skyldiga att övervaka överförd eller lagrad information från tredje part eller att undersöka omständigheter som tyder på olaglig verksamhet (artikel 8 DSA).',
          'Skyldigheter att ta bort eller blockera användningen av information enligt allmän lag påverkas inte av detta. Ett sådant ansvar kan dock uppstå först från den tidpunkt då vi får kännedom om en konkret rättighetsöverträdelse. Så snart vi får kännedom om sådana överträdelser tar vi omedelbart bort innehållet.',
        ],
      },
      {
        heading: 'Ansvar för länkar',
        paragraphs: [
          'Vår webbplats innehåller länkar till externa webbplatser som tillhör tredje part och vars innehåll vi inte kan påverka. Därför kan vi inte heller ta något ansvar för detta externa innehåll. Ansvaret för innehållet på de länkade sidorna ligger alltid hos respektive leverantör eller operatör. De länkade sidorna kontrollerades med avseende på möjliga lagöverträdelser när länken lades in. Olagligt innehåll gick då inte att upptäcka.',
          'En ständig kontroll av innehållet på de länkade sidorna är dock inte rimlig utan konkreta tecken på en rättighetsöverträdelse. Så snart vi får kännedom om överträdelser tar vi omedelbart bort sådana länkar.',
        ],
      },
      {
        heading: 'Upphovsrätt',
        paragraphs: [
          'Det innehåll och de verk som webbplatsens operatörer har skapat på dessa sidor omfattas av tysk upphovsrätt. Mångfaldigande, bearbetning, spridning och varje form av utnyttjande utöver vad upphovsrätten tillåter kräver skriftligt medgivande från respektive upphovsperson eller skapare. Nedladdningar och kopior av denna webbplats är endast tillåtna för privat, icke-kommersiellt bruk.',
          <>
            Ett undantag gäller våra quizfrågor (frågor, svar och kul fakta): de är licensierade
            under Creative Commons Erkännande-DelaLika 4.0 Internationell (CC BY-SA 4.0) och får
            användas även kommersiellt, förutsatt att källan anges och bearbetningar sprids under
            samma licens. Mer information finns under{' '}
            <In href="/sv/credits">Källor och licenser</In>. Webbplatsens programvara, design,
            logotyp och illustrationer omfattas inte av denna licens; för dem gäller föregående
            stycke.
          </>,
          'I den mån innehållet på denna webbplats inte har skapats av operatören respekteras tredje parts upphovsrätt. Tredje parts innehåll är i synnerhet märkt som sådant. Om du ändå upptäcker ett intrång i upphovsrätten ber vi dig att meddela oss. Så snart vi får kännedom om överträdelser tar vi omedelbart bort sådant innehåll.',
        ],
      },
    ],
    noCookies: (
      <>
        Den här webbplatsen använder inga cookies. I vår applikation lagrar vi inga
        personuppgifter; för att fastställa landet överförs dock din IP-adress till GeoJS, och
        webbservern registrerar tekniska åtkomstuppgifter i serverloggar. Mer information finns i{' '}
        <In href="/sv/datenschutz">integritetspolicyn</In>.
      </>
    ),
  },

  fr: {
    title: 'Mentions légales',
    metaTitle: 'Mentions légales | PubQuizPlanner',
    metaDescription:
      'Mentions légales de PubQuizPlanner : identification de l’éditeur, contact et informations sur la responsabilité et le droit d’auteur.',
    providerHeading: 'Informations conformément au § 5 DDG (loi allemande sur les services numériques)',
    country: 'Espagne',
    emailLabel: 'E-mail',
    phoneLabel: 'Téléphone',
    phoneValue: 'Sur demande',
    sections: [
      {
        heading: 'Responsabilité quant au contenu',
        paragraphs: [
          'En tant que prestataire de services, nous sommes responsables de nos propres contenus sur ces pages en vertu du droit commun. Pour les informations de tiers que nous transmettons ou stockons, notre responsabilité est régie par les articles 4 à 8 du règlement (UE) 2022/2065 (règlement sur les services numériques, Digital Services Act, DSA). En vertu de ces dispositions, nous ne sommes pas tenus, en tant que prestataire, de surveiller les informations de tiers transmises ou stockées, ni de rechercher des circonstances indiquant une activité illicite (art. 8 DSA).',
          'Les obligations de supprimer ou de bloquer l’utilisation d’informations en vertu du droit commun n’en sont pas affectées. Une responsabilité à cet égard n’est toutefois possible qu’à partir du moment où nous avons connaissance d’une violation concrète. Dès que nous aurons connaissance de telles violations, nous supprimerons ces contenus sans délai.',
        ],
      },
      {
        heading: 'Responsabilité quant aux liens',
        paragraphs: [
          'Notre site contient des liens vers des sites externes de tiers, sur le contenu desquels nous n’avons aucune influence. Nous ne pouvons donc offrir aucune garantie quant à ces contenus externes. Le fournisseur ou l’exploitant des pages liées est toujours responsable de leur contenu. Les pages liées ont été vérifiées au moment de la création du lien afin de détecter d’éventuelles infractions. Aucun contenu illicite n’était alors identifiable.',
          'Un contrôle permanent du contenu des pages liées ne peut toutefois être raisonnablement exigé sans indice concret d’une infraction. Dès que nous aurons connaissance d’infractions, nous supprimerons ces liens sans délai.',
        ],
      },
      {
        heading: 'Droit d’auteur',
        paragraphs: [
          'Les contenus et œuvres créés par les exploitants de ce site sont soumis au droit d’auteur allemand. Toute reproduction, adaptation, diffusion et toute forme d’exploitation dépassant les limites du droit d’auteur nécessitent l’accord écrit de l’auteur ou du créateur concerné. Les téléchargements et copies de ce site ne sont autorisés que pour un usage privé et non commercial.',
          <>
            Font exception nos questions de quiz (questions, réponses et anecdotes) : elles sont
            placées sous la licence Creative Commons Attribution – Partage dans les mêmes conditions
            4.0 International (CC BY-SA 4.0) et peuvent être utilisées, y compris à des fins
            commerciales, à condition d’en citer la source et de partager les adaptations sous la
            même licence. Vous trouverez plus d’informations sur la page{' '}
            <In href="/fr/credits">Sources et licences</In>. Le logiciel, le design, le logo et les
            illustrations du site ne sont pas couverts par cette licence ; le paragraphe précédent
            s’y applique.
          </>,
          'Dans la mesure où les contenus de ce site n’ont pas été créés par l’exploitant, les droits d’auteur de tiers sont respectés. Les contenus de tiers sont notamment signalés comme tels. Si vous constatez néanmoins une violation du droit d’auteur, nous vous remercions de nous le signaler. Dès que nous aurons connaissance d’infractions, nous supprimerons ces contenus sans délai.',
        ],
      },
    ],
    noCookies: (
      <>
        Ce site n’utilise pas de cookies. Nous ne stockons aucune donnée personnelle dans notre
        application ; pour déterminer le pays, votre adresse IP est toutefois transmise à GeoJS, et
        le serveur web enregistre des données techniques d’accès dans des fichiers journaux. Pour
        en savoir plus, consultez notre{' '}
        <In href="/fr/datenschutz">politique de confidentialité</In>.
      </>
    ),
  },

  es: {
    title: 'Aviso legal',
    metaTitle: 'Aviso legal | PubQuizPlanner',
    metaDescription:
      'Aviso legal de PubQuizPlanner: datos del titular, contacto e información sobre responsabilidad y derechos de autor.',
    providerHeading: 'Información conforme al § 5 DDG (ley alemana de servicios digitales)',
    country: 'España',
    emailLabel: 'Correo electrónico',
    phoneLabel: 'Teléfono',
    phoneValue: 'Previa solicitud',
    sections: [
      {
        heading: 'Responsabilidad por los contenidos',
        paragraphs: [
          'Como prestador de servicios, somos responsables de nuestros propios contenidos en estas páginas según la legislación general. Respecto de la información de terceros que transmitimos o almacenamos, nuestra responsabilidad se rige por los artículos 4 a 8 del Reglamento (UE) 2022/2065 (Reglamento de Servicios Digitales, Digital Services Act, DSA). Conforme a dichos artículos, como prestador de servicios no estamos obligados a supervisar la información de terceros transmitida o almacenada ni a investigar circunstancias que indiquen una actividad ilícita (art. 8 DSA).',
          'Esto no afecta a las obligaciones de eliminar o bloquear el uso de información conforme a la legislación general. No obstante, solo cabe una responsabilidad a este respecto a partir del momento en que se tenga conocimiento de una infracción concreta. En cuanto tengamos conocimiento de tales infracciones, eliminaremos dichos contenidos de inmediato.',
        ],
      },
      {
        heading: 'Responsabilidad por los enlaces',
        paragraphs: [
          'Nuestro sitio contiene enlaces a sitios web externos de terceros, sobre cuyos contenidos no tenemos ninguna influencia. Por ello, tampoco podemos asumir ninguna garantía por dichos contenidos ajenos. El responsable del contenido de las páginas enlazadas es siempre su respectivo proveedor u operador. Las páginas enlazadas se revisaron en el momento de enlazarlas en busca de posibles infracciones legales. En ese momento no se apreciaron contenidos ilícitos.',
          'Sin embargo, no es razonable exigir un control permanente del contenido de las páginas enlazadas sin indicios concretos de una infracción. En cuanto tengamos conocimiento de infracciones, eliminaremos dichos enlaces de inmediato.',
        ],
      },
      {
        heading: 'Derechos de autor',
        paragraphs: [
          'Los contenidos y obras creados por los operadores de este sitio están sujetos a la legislación alemana sobre derechos de autor. La reproducción, transformación, distribución y cualquier tipo de explotación fuera de los límites de los derechos de autor requieren el consentimiento por escrito del autor o creador correspondiente. Las descargas y copias de este sitio solo están permitidas para uso privado y no comercial.',
          <>
            Se exceptúan nuestras preguntas de quiz (preguntas, respuestas y datos curiosos): están
            sujetas a la licencia Creative Commons Atribución-CompartirIgual 4.0 Internacional (CC
            BY-SA 4.0) y pueden utilizarse, también con fines comerciales, siempre que se cite la
            fuente y las obras derivadas se compartan bajo la misma licencia. Encontrará más
            información en <In href="/es/credits">Fuentes y licencias</In>. El software, el diseño,
            el logotipo y las ilustraciones del sitio web no están cubiertos por esta licencia; a
            ellos se aplica el párrafo anterior.
          </>,
          'En la medida en que los contenidos de este sitio no hayan sido creados por el operador, se respetan los derechos de autor de terceros. En particular, los contenidos de terceros se identifican como tales. Si, aun así, detecta una infracción de derechos de autor, le rogamos que nos lo comunique. En cuanto tengamos conocimiento de infracciones, eliminaremos dichos contenidos de inmediato.',
        ],
      },
    ],
    noCookies: (
      <>
        Este sitio web no utiliza cookies. En nuestra aplicación no almacenamos datos personales; no
        obstante, para determinar el país se transmite su dirección IP a GeoJS, y el servidor web
        registra datos técnicos de acceso en archivos de registro. Encontrará más detalles en la{' '}
        <In href="/es/datenschutz">política de privacidad</In>.
      </>
    ),
  },

  pt: {
    title: 'Aviso legal',
    metaTitle: 'Aviso legal | PubQuizPlanner',
    metaDescription:
      'Aviso legal do PubQuizPlanner: identificação do responsável, contacto e informações sobre responsabilidade e direitos de autor.',
    providerHeading: 'Informações nos termos do § 5 DDG (lei alemã dos serviços digitais)',
    country: 'Espanha',
    emailLabel: 'E-mail',
    phoneLabel: 'Telefone',
    phoneValue: 'Mediante pedido',
    sections: [
      {
        heading: 'Responsabilidade pelos conteúdos',
        paragraphs: [
          'Enquanto prestador de serviços, somos responsáveis pelos nossos próprios conteúdos nestas páginas, de acordo com a legislação geral. Relativamente a informações de terceiros que transmitimos ou armazenamos, a nossa responsabilidade rege-se pelos artigos 4.º a 8.º do Regulamento (UE) 2022/2065 (Regulamento dos Serviços Digitais, Digital Services Act, DSA). Nos termos desses artigos, enquanto prestador de serviços não somos obrigados a monitorizar informações de terceiros transmitidas ou armazenadas, nem a investigar circunstâncias que indiciem uma atividade ilícita (art. 8.º do DSA).',
          'Tal não afeta as obrigações de remover ou bloquear a utilização de informações nos termos da legislação geral. No entanto, uma responsabilidade a este respeito só é possível a partir do momento em que se tome conhecimento de uma infração concreta. Logo que tenhamos conhecimento de tais infrações, removeremos esses conteúdos de imediato.',
        ],
      },
      {
        heading: 'Responsabilidade pelas ligações',
        paragraphs: [
          'O nosso site contém ligações para sites externos de terceiros, sobre cujos conteúdos não temos qualquer influência. Por isso, também não podemos dar qualquer garantia relativamente a esses conteúdos alheios. O responsável pelos conteúdos das páginas ligadas é sempre o respetivo fornecedor ou operador. As páginas ligadas foram verificadas quanto a possíveis infrações legais no momento em que a ligação foi criada. Nessa altura, não eram identificáveis conteúdos ilícitos.',
          'Contudo, não é razoável exigir um controlo permanente do conteúdo das páginas ligadas sem indícios concretos de uma infração. Logo que tenhamos conhecimento de infrações, removeremos essas ligações de imediato.',
        ],
      },
      {
        heading: 'Direitos de autor',
        paragraphs: [
          'Os conteúdos e obras criados pelos operadores deste site estão sujeitos ao direito de autor alemão. A reprodução, adaptação, distribuição e qualquer forma de exploração fora dos limites do direito de autor requerem o consentimento escrito do respetivo autor ou criador. Os downloads e cópias deste site só são permitidos para uso privado e não comercial.',
          <>
            Excetuam-se as nossas perguntas de quiz (perguntas, respostas e curiosidades): estão
            licenciadas ao abrigo da licença Creative Commons Atribuição-CompartilhaIgual 4.0
            Internacional (CC BY-SA 4.0) e podem ser utilizadas, inclusive para fins comerciais,
            desde que seja indicada a fonte e as obras derivadas sejam partilhadas sob a mesma
            licença. Encontra mais informações em <In href="/pt/credits">Fontes e licenças</In>. O
            software, o design, o logótipo e as ilustrações do site não estão abrangidos por esta
            licença; aplica-se-lhes o parágrafo anterior.
          </>,
          'Na medida em que os conteúdos deste site não tenham sido criados pelo operador, são respeitados os direitos de autor de terceiros. Em particular, os conteúdos de terceiros são assinalados como tal. Caso, ainda assim, detete uma violação de direitos de autor, agradecemos que nos informe. Logo que tenhamos conhecimento de infrações, removeremos esses conteúdos de imediato.',
        ],
      },
    ],
    noCookies: (
      <>
        Este site não utiliza cookies. Na nossa aplicação não armazenamos dados pessoais; contudo,
        para determinar o país, o seu endereço IP é transmitido à GeoJS, e o servidor web regista
        dados técnicos de acesso em ficheiros de registo. Encontra mais informações na{' '}
        <In href="/pt/datenschutz">política de privacidade</In>.
      </>
    ),
  },
};
