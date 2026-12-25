// Datenschutzerklärung copy per locale. German is legally binding (and uses
// "Sie", which is fine for a legal text); the other locales are informational
// translations using each language's usual privacy-policy register.
import type { ReactNode } from 'react';
import type { Locale } from '@/config/locales';
import { B, ulCls } from './shared';

export interface DatenschutzCopy {
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** "1. Verantwortlicher" — rendered with the operator's address. */
  controllerHeading: string;
  country: string;
  emailLabel: string;
  /** Sections 2–7; `content` is a fragment of <p>/<ul> elements. */
  sections: { heading: string; content: ReactNode }[];
}

export const DATENSCHUTZ: Record<Locale, DatenschutzCopy> = {
  de: {
    title: 'Datenschutzerklärung',
    metaTitle: 'Datenschutzerklärung | PubQuizPlanner',
    metaDescription:
      'Datenschutzerklärung von PubQuizPlanner: keine Cookies, keine Konten, nur anonyme, selbst gehostete Statistiken. Welche Daten anfallen und welche Rechte Sie haben.',
    controllerHeading: '1. Verantwortlicher',
    country: 'Spanien',
    emailLabel: 'E-Mail',
    sections: [
      {
        heading: '2. Allgemeine Hinweise',
        content: (
          <p>
            Der Schutz Ihrer personenbezogenen Daten ist uns wichtig. Diese Datenschutzerklärung
            informiert Sie darüber, welche Daten beim Besuch dieser Website erhoben werden und wie
            diese genutzt werden. Die Verarbeitung erfolgt im Einklang mit der
            Datenschutz-Grundverordnung (DSGVO) und dem Bundesdatenschutzgesetz (BDSG).
          </p>
        ),
      },
      {
        heading: '3. Datenminimierung',
        content: (
          <>
            <p>
              In unserer Anwendung (Datenbank und Statistiken) speichern wir{' '}
              <B>keine personenbezogenen Daten</B> unserer Besucher. Personenbezogene Daten werden
              nur in zwei Fällen verarbeitet: Zur Ermittlung des Landes wird Ihre IP-Adresse an
              GeoJS übermittelt (siehe Abschnitt 4), und der Webserver erfasst technische
              Zugriffsdaten in Server-Logfiles (siehe Abschnitt 5). Darüber hinaus gilt:
            </p>
            <ul className={ulCls}>
              <li>Es werden keine Werbe- oder Marketing-Cookies gesetzt.</li>
              <li>
                Es werden keine Drittanbieter-Analyse- oder Tracking-Tools wie Google Analytics
                eingesetzt (zu unseren selbst gehosteten, anonymen Statistiken siehe Abschnitt 4).
              </li>
              <li>Es gibt keine Benutzerkonten oder Login-Funktionen für Besucher.</li>
              <li>Es werden keine externen Schriften (z.B. Google Fonts) von Drittanbietern geladen.</li>
            </ul>
          </>
        ),
      },
      {
        heading: '4. Quiz-Generierung',
        content: (
          <>
            <p>
              Die Quiz-Generierung auf dieser Website erfolgt ohne Anmeldung und ohne Speicherung
              von Nutzerdaten. Die ausgewählten Fragen werden direkt aus einer Datenbank abgerufen.
              Es werden dabei keine Informationen über Sie als Besucher gespeichert.
            </p>
            <p>
              Damit Ihr Quiz beim Neuladen oder Schließen der Seite nicht verloren geht, wird es
              bis zu sieben Tage im lokalen Speicher (localStorage) Ihres Browsers abgelegt. Es
              wird nicht an uns übertragen. Über „Neues Quiz starten“ im Generator oder in den
              Einstellungen Ihres Browsers können Sie es jederzeit löschen.
            </p>
            <p>
              Zur Verbesserung des Angebots erheben wir selbst gehostete, anonyme
              Nutzungsstatistiken (aufgerufene Seiten, Referrer, Anzahl erstellter Quizze und
              Downloads, die Nutzung des Quiz-Generators – z. B. welcher Schritt erreicht wurde und
              wie lange die Seite geöffnet war – sowie, nur wenn Sie sie im Generator freiwillig
              beantworten, die Angabe, wofür das Quiz gedacht ist). Dabei werden weder IP-Adressen
              noch sonstige personenbezogene Daten gespeichert; eine Wiedererkennung über den
              einzelnen Besuch hinaus findet nicht statt.
            </p>
            <p>
              Zur groben geografischen Einordnung (Land) ruft Ihr Browser einmal pro Sitzung den
              Dienst GeoJS (geojs.io) auf. Dabei wird Ihre IP-Adresse an GeoJS übermittelt, um
              daraus das Land abzuleiten; wie bei jedem Abruf im Internet erhält GeoJS außerdem
              übliche technische Verbindungsdaten Ihres Browsers (z.B. die Browserkennung). Wir
              selbst erhalten und speichern Ihre IP-Adresse hierbei nicht — GeoJS liefert nur das
              zweistellige Länderkürzel (z.B. „DE“) zurück, und nur dieses wird bei uns abgelegt.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an anonymer
              Reichweitenmessung).
            </p>
          </>
        ),
      },
      {
        heading: '5. Hosting',
        content: (
          <>
            <p>
              Diese Website wird über Coolify auf Servern von Hetzner Online GmbH in Deutschland
              gehostet. Der Server befindet sich in einem deutschen Rechenzentrum. Im Rahmen des
              Hostings werden vom Webserver standardmäßig technische Zugriffsdaten (z.B.
              IP-Adresse, Zeitpunkt des Zugriffs, angeforderte URL) in Server-Logfiles erfasst.
              Diese Daten werden ausschließlich für den technischen Betrieb benötigt und nicht
              ausgewertet oder mit anderen Datenquellen zusammengeführt.
            </p>
            <p>
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
              Bereitstellung und Sicherheit der Website).
            </p>
          </>
        ),
      },
      {
        heading: '6. Ihre Rechte',
        content: (
          <>
            <p>
              Sie haben gemäß DSGVO folgende Rechte: Auskunft (Art. 15), Berichtigung (Art. 16),
              Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit
              (Art. 20) und Widerspruch (Art. 21). Diese Rechte gelten insbesondere für die in den
              Abschnitten 4 und 5 beschriebenen Verarbeitungen. Zur Ausübung Ihrer Rechte genügt
              eine Nachricht an die oben genannte E-Mail-Adresse.
            </p>
            <p>Sie haben zudem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.</p>
          </>
        ),
      },
      {
        heading: '7. Änderungen',
        content: (
          <p>
            Diese Datenschutzerklärung kann bei Bedarf aktualisiert werden, insbesondere wenn neue
            Funktionen (z.B. Werbeanzeigen) hinzugefügt werden. Die jeweils aktuelle Fassung finden
            Sie stets auf dieser Seite.
          </p>
        ),
      },
    ],
  },

  nl: {
    title: 'Privacyverklaring',
    metaTitle: 'Privacyverklaring | PubQuizPlanner',
    metaDescription:
      'Privacyverklaring van PubQuizPlanner: geen cookies, geen accounts, alleen anonieme, zelf gehoste statistieken. Welke gegevens er worden verwerkt en welke rechten u hebt.',
    controllerHeading: '1. Verwerkingsverantwoordelijke',
    country: 'Spanje',
    emailLabel: 'E-mail',
    sections: [
      {
        heading: '2. Algemeen',
        content: (
          <p>
            De bescherming van uw persoonsgegevens is voor ons belangrijk. Deze privacyverklaring
            informeert u over welke gegevens bij een bezoek aan deze website worden verzameld en
            hoe deze worden gebruikt. De verwerking gebeurt in overeenstemming met de Algemene
            verordening gegevensbescherming (AVG) en de Duitse federale wet inzake
            gegevensbescherming (Bundesdatenschutzgesetz, BDSG).
          </p>
        ),
      },
      {
        heading: '3. Minimale gegevensverwerking',
        content: (
          <>
            <p>
              In onze applicatie (database en statistieken) slaan wij{' '}
              <B>geen persoonsgegevens</B> van onze bezoekers op. Persoonsgegevens worden slechts in
              twee gevallen verwerkt: om het land te bepalen wordt uw IP-adres aan GeoJS doorgegeven
              (zie paragraaf 4), en de webserver legt technische toegangsgegevens vast in
              serverlogbestanden (zie paragraaf 5). Verder geldt:
            </p>
            <ul className={ulCls}>
              <li>Er worden geen advertentie- of marketingcookies geplaatst.</li>
              <li>
                Er worden geen analyse- of trackingtools van derden zoals Google Analytics gebruikt
                (zie paragraaf 4 voor onze zelf gehoste, anonieme statistieken).
              </li>
              <li>Er zijn geen gebruikersaccounts of inlogfuncties voor bezoekers.</li>
              <li>Er worden geen externe lettertypen (bijv. Google Fonts) van derden geladen.</li>
            </ul>
          </>
        ),
      },
      {
        heading: '4. Quizzen genereren',
        content: (
          <>
            <p>
              Quizzen genereren op deze website gebeurt zonder registratie en zonder opslag van
              gebruikersgegevens. De gekozen vragen worden rechtstreeks uit een database opgehaald.
              Daarbij wordt geen informatie over u als bezoeker opgeslagen.
            </p>
            <p>
              Om te voorkomen dat uw quiz verloren gaat bij het vernieuwen of sluiten van de
              pagina, wordt deze maximaal zeven dagen bewaard in de lokale opslag (localStorage)
              van uw browser. De quiz wordt niet naar ons verzonden. U kunt de quiz op elk moment
              verwijderen via ‘Nieuwe quiz starten’ in de generator of via de instellingen van uw
              browser.
            </p>
            <p>
              Om ons aanbod te verbeteren, verzamelen wij zelf gehoste, anonieme
              gebruiksstatistieken (bezochte pagina’s, referrer, aantal gemaakte quizzen en
              downloads, het gebruik van de quizgenerator – bijv. welke stap werd bereikt en hoe
              lang de pagina open stond – en, alleen als u die vraag in de generator vrijwillig
              beantwoordt, waarvoor de quiz bedoeld is). Daarbij worden geen IP-adressen of andere
              persoonsgegevens opgeslagen; herkenning over het afzonderlijke bezoek heen vindt niet
              plaats.
            </p>
            <p>
              Voor een globale geografische indeling (land) roept uw browser eenmaal per sessie de
              dienst GeoJS (geojs.io) aan. Daarbij wordt uw IP-adres aan GeoJS doorgegeven om
              daaruit het land af te leiden; zoals bij elke opvraging op internet ontvangt GeoJS
              daarbij ook de gebruikelijke technische verbindingsgegevens van uw browser (bijv. de
              browseridentificatie). Wij ontvangen en bewaren uw IP-adres hierbij zelf niet — GeoJS
              stuurt alleen de landcode van twee letters (bijv. ‘DE’) terug, en alleen die wordt bij
              ons opgeslagen. De rechtsgrond is artikel 6, lid 1,
              onder f AVG (gerechtvaardigd belang bij anoniem bereikonderzoek).
            </p>
          </>
        ),
      },
      {
        heading: '5. Hosting',
        content: (
          <>
            <p>
              Deze website wordt via Coolify gehost op servers van Hetzner Online GmbH in
              Duitsland. De server staat in een Duits datacenter. In het kader van de hosting legt
              de webserver standaard technische toegangsgegevens (bijv. IP-adres, tijdstip van
              toegang, opgevraagde URL) vast in serverlogbestanden. Deze gegevens zijn uitsluitend
              nodig voor de technische werking en worden niet geanalyseerd of gecombineerd met
              andere gegevensbronnen.
            </p>
            <p>
              Rechtsgrond: artikel 6, lid 1, onder f AVG (gerechtvaardigd belang bij het aanbieden
              en beveiligen van de website).
            </p>
          </>
        ),
      },
      {
        heading: '6. Uw rechten',
        content: (
          <>
            <p>
              Op grond van de AVG hebt u de volgende rechten: inzage (art. 15), rectificatie (art.
              16), wissing (art. 17), beperking van de verwerking (art. 18), overdraagbaarheid van
              gegevens (art. 20) en bezwaar (art. 21). Deze rechten gelden met name voor de in
              paragraaf 4 en 5 beschreven verwerkingen. Om uw rechten uit te oefenen, volstaat een
              bericht naar het hierboven vermelde e-mailadres.
            </p>
            <p>
              Daarnaast hebt u het recht een klacht in te dienen bij een toezichthoudende autoriteit
              voor gegevensbescherming.
            </p>
          </>
        ),
      },
      {
        heading: '7. Wijzigingen',
        content: (
          <p>
            Deze privacyverklaring kan indien nodig worden bijgewerkt, met name wanneer nieuwe
            functies (bijv. advertenties) worden toegevoegd. De actuele versie vindt u altijd op
            deze pagina.
          </p>
        ),
      },
    ],
  },

  pl: {
    title: 'Polityka prywatności',
    metaTitle: 'Polityka prywatności | PubQuizPlanner',
    metaDescription:
      'Polityka prywatności PubQuizPlanner: bez plików cookie i kont, tylko anonimowe statystyki na własnym serwerze. Jakie dane są przetwarzane i jakie prawa Państwu przysługują.',
    controllerHeading: '1. Administrator danych',
    country: 'Hiszpania',
    emailLabel: 'E-mail',
    sections: [
      {
        heading: '2. Informacje ogólne',
        content: (
          <p>
            Ochrona Państwa danych osobowych jest dla nas ważna. Niniejsza polityka prywatności
            informuje, jakie dane są zbierane podczas odwiedzin tej strony i w jaki sposób są
            wykorzystywane. Przetwarzanie odbywa się zgodnie z ogólnym rozporządzeniem o ochronie
            danych (RODO) oraz niemiecką federalną ustawą o ochronie danych (Bundesdatenschutzgesetz,
            BDSG).
          </p>
        ),
      },
      {
        heading: '3. Minimalizacja danych',
        content: (
          <>
            <p>
              W naszej aplikacji (bazie danych i statystykach) nie przechowujemy{' '}
              <B>żadnych danych osobowych</B> odwiedzających. Dane osobowe są przetwarzane tylko w
              dwóch przypadkach: w celu ustalenia kraju Państwa adres IP jest przekazywany do GeoJS
              (zob. punkt 4), a serwer WWW zapisuje techniczne dane dostępowe w plikach dziennika
              (zob. punkt 5). Ponadto:
            </p>
            <ul className={ulCls}>
              <li>nie są stosowane reklamowe ani marketingowe pliki cookie;</li>
              <li>
                nie są używane zewnętrzne narzędzia analityczne ani śledzące, takie jak Google
                Analytics (o naszych anonimowych statystykach na własnym serwerze – zob. punkt 4);
              </li>
              <li>nie ma kont użytkowników ani funkcji logowania dla odwiedzających;</li>
              <li>nie są ładowane zewnętrzne czcionki (np. Google Fonts) od dostawców zewnętrznych.</li>
            </ul>
          </>
        ),
      },
      {
        heading: '4. Generowanie quizów',
        content: (
          <>
            <p>
              Generowanie quizów na tej stronie odbywa się bez rejestracji i bez zapisywania danych
              użytkowników. Wybrane pytania są pobierane bezpośrednio z bazy danych. Nie są przy tym
              zapisywane żadne informacje o Państwu jako odwiedzających.
            </p>
            <p>
              Aby quiz nie przepadł po odświeżeniu lub zamknięciu strony, jest on przechowywany
              przez maksymalnie siedem dni w pamięci lokalnej (localStorage) Państwa przeglądarki.
              Nie jest do nas przesyłany. Można go w każdej chwili usunąć przyciskiem „Zacznij
              nowy quiz” w generatorze lub w ustawieniach przeglądarki.
            </p>
            <p>
              Aby ulepszać nasz serwis, zbieramy anonimowe statystyki użytkowania na własnym
              serwerze (odwiedzane strony, strona odsyłająca, liczba utworzonych quizów i pobrań,
              korzystanie z generatora quizów – np. do którego kroku doszło i jak długo strona była
              otwarta – oraz, wyłącznie jeśli dobrowolnie odpowiedzą Państwo na to pytanie w
              generatorze, informację, do czego quiz ma służyć). Nie są przy tym zapisywane adresy
              IP ani inne dane osobowe; nie następuje rozpoznawanie odwiedzających poza pojedynczą
              wizytą.
            </p>
            <p>
              W celu ogólnego określenia lokalizacji (kraju) Państwa przeglądarka raz na sesję
              łączy się z usługą GeoJS (geojs.io). Państwa adres IP jest przy tym przekazywany do
              GeoJS w celu ustalenia na jego podstawie kraju; jak przy każdym połączeniu w
              internecie GeoJS otrzymuje również standardowe dane techniczne przeglądarki (np. jej
              identyfikator). Sami nie otrzymujemy ani nie przechowujemy przy tym Państwa adresu IP
              — GeoJS zwraca wyłącznie dwuliterowy kod kraju (np. „DE”) i tylko on jest przez nas
              zapisywany. Podstawą prawną jest art. 6 ust. 1 lit. f RODO
              (prawnie uzasadniony interes polegający na anonimowym pomiarze zasięgu).
            </p>
          </>
        ),
      },
      {
        heading: '5. Hosting',
        content: (
          <>
            <p>
              Ta strona jest hostowana za pośrednictwem Coolify na serwerach Hetzner Online GmbH w
              Niemczech. Serwer znajduje się w niemieckim centrum danych. W ramach hostingu serwer
              WWW standardowo zapisuje w plikach dziennika techniczne dane dostępowe (np. adres IP,
              czas dostępu, żądany adres URL). Dane te są potrzebne wyłącznie do technicznego
              działania strony i nie są analizowane ani łączone z innymi źródłami danych.
            </p>
            <p>
              Podstawa prawna: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes w udostępnianiu
              strony i zapewnieniu jej bezpieczeństwa).
            </p>
          </>
        ),
      },
      {
        heading: '6. Państwa prawa',
        content: (
          <>
            <p>
              Zgodnie z RODO przysługują Państwu następujące prawa: prawo dostępu do danych (art.
              15), ich sprostowania (art. 16), usunięcia (art. 17), ograniczenia przetwarzania (art.
              18), przenoszenia danych (art. 20) oraz prawo sprzeciwu (art. 21). Prawa te dotyczą
              w szczególności przetwarzania opisanego w punktach 4 i 5. Aby z nich skorzystać,
              wystarczy wiadomość na podany powyżej adres e-mail.
            </p>
            <p>
              Przysługuje Państwu również prawo wniesienia skargi do organu nadzorczego ds. ochrony
              danych osobowych.
            </p>
          </>
        ),
      },
      {
        heading: '7. Zmiany',
        content: (
          <p>
            Niniejsza polityka prywatności może być w razie potrzeby aktualizowana, w szczególności
            w przypadku dodania nowych funkcji (np. reklam). Aktualna wersja jest zawsze dostępna na
            tej stronie.
          </p>
        ),
      },
    ],
  },

  sv: {
    title: 'Integritetspolicy',
    metaTitle: 'Integritetspolicy | PubQuizPlanner',
    metaDescription:
      'Integritetspolicy för PubQuizPlanner: inga cookies, inga konton, bara anonym statistik på egen server. Vilka uppgifter som behandlas och vilka rättigheter du har.',
    controllerHeading: '1. Personuppgiftsansvarig',
    country: 'Spanien',
    emailLabel: 'E-post',
    sections: [
      {
        heading: '2. Allmän information',
        content: (
          <p>
            Skyddet av dina personuppgifter är viktigt för oss. Den här integritetspolicyn
            informerar dig om vilka uppgifter som samlas in när du besöker webbplatsen och hur de
            används. Behandlingen sker i enlighet med EU:s dataskyddsförordning (GDPR) och den
            tyska federala dataskyddslagen (Bundesdatenschutzgesetz, BDSG).
          </p>
        ),
      },
      {
        heading: '3. Uppgiftsminimering',
        content: (
          <>
            <p>
              I vår applikation (databas och statistik) lagrar vi inte{' '}
              <B>några personuppgifter</B> om våra besökare. Personuppgifter behandlas endast i två
              fall: för att fastställa landet överförs din IP-adress till GeoJS (se avsnitt 4), och
              webbservern registrerar tekniska åtkomstuppgifter i serverloggar (se avsnitt 5).
              Därutöver gäller att:
            </p>
            <ul className={ulCls}>
              <li>inga reklam- eller marknadsföringscookies används,</li>
              <li>
                inga analys- eller spårningsverktyg från tredje part, som Google Analytics,
                används (om vår egen anonyma statistik, se avsnitt 4),
              </li>
              <li>det inte finns några användarkonton eller inloggningsfunktioner för besökare,</li>
              <li>inga externa typsnitt (t.ex. Google Fonts) laddas från tredje part.</li>
            </ul>
          </>
        ),
      },
      {
        heading: '4. Skapa quiz',
        content: (
          <>
            <p>
              Quiz skapas på den här webbplatsen utan registrering och utan att användaruppgifter
              lagras. De valda frågorna hämtas direkt från en databas. Ingen information om dig som
              besökare lagras.
            </p>
            <p>
              För att ditt quiz inte ska gå förlorat när sidan laddas om eller stängs sparas det i
              upp till sju dagar i webbläsarens lokala lagring (localStorage). Det överförs inte
              till oss. Du kan när som helst radera det via ”Starta ett nytt quiz” i generatorn
              eller i webbläsarens inställningar.
            </p>
            <p>
              För att förbättra tjänsten samlar vi in anonym användningsstatistik på vår egen
              server (besökta sidor, hänvisande webbplats, antal skapade quiz och nedladdningar,
              användningen av quizgeneratorn – t.ex. vilket steg som nåddes och hur länge sidan var
              öppen – samt, endast om du frivilligt svarar på frågan i generatorn, vad quizet ska
              användas till). Varken IP-adresser eller andra personuppgifter lagras, och ingen
              igenkänning sker utöver det enskilda besöket.
            </p>
            <p>
              För en grov geografisk indelning (land) anropar din webbläsare tjänsten GeoJS
              (geojs.io) en gång per session. Din IP-adress överförs då till GeoJS för att landet
              ska kunna fastställas; som vid varje anrop på internet tar GeoJS då också emot
              sedvanliga tekniska anslutningsuppgifter från din webbläsare (t.ex.
              webbläsaridentifieringen). Vi tar varken emot eller lagrar själva din IP-adress i
              detta sammanhang — GeoJS returnerar endast den tvåbokstaviga landskoden (t.ex. ”DE”),
              och bara den sparas hos oss. Den rättsliga grunden är artikel 6.1 f i
              dataskyddsförordningen (berättigat intresse av anonym räckviddsmätning).
            </p>
          </>
        ),
      },
      {
        heading: '5. Webbhotell',
        content: (
          <>
            <p>
              Den här webbplatsen drivs via Coolify på servrar hos Hetzner Online GmbH i Tyskland.
              Servern står i ett tyskt datacenter. Som en del av driften registrerar webbservern som
              standard tekniska åtkomstuppgifter (t.ex. IP-adress, tidpunkt för åtkomst, begärd
              URL) i serverloggar. Dessa uppgifter behövs enbart för den tekniska driften och
              analyseras inte och sammanförs inte med andra datakällor.
            </p>
            <p>
              Rättslig grund: artikel 6.1 f i dataskyddsförordningen (berättigat intresse av att
              tillhandahålla webbplatsen och hålla den säker).
            </p>
          </>
        ),
      },
      {
        heading: '6. Dina rättigheter',
        content: (
          <>
            <p>
              Enligt dataskyddsförordningen har du följande rättigheter: tillgång (art. 15),
              rättelse (art. 16), radering (art. 17), begränsning av behandling (art. 18),
              dataportabilitet (art. 20) och invändning (art. 21). Dessa rättigheter gäller särskilt
              den behandling som beskrivs i avsnitt 4 och 5. För att utöva dina rättigheter räcker
              det med ett meddelande till e-postadressen ovan.
            </p>
            <p>Du har dessutom rätt att lämna in klagomål till en tillsynsmyndighet för dataskydd.</p>
          </>
        ),
      },
      {
        heading: '7. Ändringar',
        content: (
          <p>
            Den här integritetspolicyn kan uppdateras vid behov, särskilt om nya funktioner (t.ex.
            annonser) läggs till. Den aktuella versionen finns alltid på den här sidan.
          </p>
        ),
      },
    ],
  },

  fr: {
    title: 'Politique de confidentialité',
    metaTitle: 'Politique de confidentialité | PubQuizPlanner',
    metaDescription:
      'Politique de confidentialité de PubQuizPlanner : pas de cookies, pas de comptes, uniquement des statistiques anonymes auto-hébergées. Quelles données sont traitées et quels sont vos droits.',
    controllerHeading: '1. Responsable du traitement',
    country: 'Espagne',
    emailLabel: 'E-mail',
    sections: [
      {
        heading: '2. Informations générales',
        content: (
          <p>
            La protection de vos données personnelles nous tient à cœur. La présente politique de
            confidentialité vous informe des données collectées lors de votre visite sur ce site et
            de la manière dont elles sont utilisées. Le traitement est effectué conformément au
            règlement général sur la protection des données (RGPD) et à la loi fédérale allemande
            sur la protection des données (Bundesdatenschutzgesetz, BDSG).
          </p>
        ),
      },
      {
        heading: '3. Minimisation des données',
        content: (
          <>
            <p>
              Nous ne stockons <B>aucune donnée personnelle</B> de nos visiteurs dans notre
              application (base de données et statistiques). Des données personnelles ne sont
              traitées que dans deux cas : pour déterminer le pays, votre adresse IP est transmise
              à GeoJS (voir la section 4), et le serveur web enregistre des données techniques
              d’accès dans des fichiers journaux (voir la section 5). Par ailleurs :
            </p>
            <ul className={ulCls}>
              <li>aucun cookie publicitaire ou marketing n’est déposé ;</li>
              <li>
                aucun outil d’analyse ou de suivi tiers tel que Google Analytics n’est utilisé
                (pour nos statistiques anonymes auto-hébergées, voir la section 4) ;
              </li>
              <li>il n’existe ni compte utilisateur ni fonction de connexion pour les visiteurs ;</li>
              <li>aucune police externe (p. ex. Google Fonts) n’est chargée depuis un tiers.</li>
            </ul>
          </>
        ),
      },
      {
        heading: '4. Génération de quiz',
        content: (
          <>
            <p>
              La génération de quiz sur ce site se fait sans inscription et sans enregistrement de
              données d’utilisateur. Les questions choisies sont récupérées directement dans une
              base de données. Aucune information vous concernant en tant que visiteur n’est
              enregistrée.
            </p>
            <p>
              Afin que votre quiz ne soit pas perdu lorsque la page est rechargée ou fermée, il
              est conservé pendant sept jours au maximum dans le stockage local (localStorage) de
              votre navigateur. Il ne nous est pas transmis. Vous pouvez le supprimer à tout
              moment avec « Commencer un nouveau quiz » dans le générateur ou dans les paramètres
              de votre navigateur.
            </p>
            <p>
              Afin d’améliorer notre service, nous collectons des statistiques d’utilisation
              anonymes et auto-hébergées (pages consultées, site référent, nombre de quiz créés et
              de téléchargements, utilisation du générateur de quiz – p. ex. l’étape atteinte et la
              durée d’ouverture de la page – ainsi que, uniquement si vous y répondez volontairement
              dans le générateur, l’usage prévu du quiz). Ni les adresses IP ni aucune autre donnée
              personnelle ne sont enregistrées ; aucune reconnaissance n’a lieu au-delà de la
              visite individuelle.
            </p>
            <p>
              Pour une localisation géographique approximative (pays), votre navigateur fait appel
              une fois par session au service GeoJS (geojs.io). Votre adresse IP est alors transmise
              à GeoJS afin d’en déduire le pays ; comme lors de toute requête sur Internet, GeoJS
              reçoit également les données techniques de connexion habituelles de votre navigateur
              (p. ex. l’identifiant du navigateur). Nous ne recevons ni ne conservons nous-mêmes
              votre adresse IP à cette occasion — GeoJS ne renvoie que le code pays à deux lettres
              (p. ex. « DE »), et seul ce code est enregistré chez nous. La base légale
              est l’article 6, paragraphe 1, point f) du RGPD (intérêt légitime à une mesure
              d’audience anonyme).
            </p>
          </>
        ),
      },
      {
        heading: '5. Hébergement',
        content: (
          <>
            <p>
              Ce site est hébergé via Coolify sur des serveurs de Hetzner Online GmbH en Allemagne.
              Le serveur se trouve dans un centre de données allemand. Dans le cadre de
              l’hébergement, le serveur web enregistre par défaut des données techniques d’accès
              (p. ex. adresse IP, heure de l’accès, URL demandée) dans des fichiers journaux. Ces
              données sont nécessaires uniquement au fonctionnement technique et ne sont ni
              analysées ni recoupées avec d’autres sources de données.
            </p>
            <p>
              Base légale : article 6, paragraphe 1, point f) du RGPD (intérêt légitime à la mise à
              disposition et à la sécurité du site).
            </p>
          </>
        ),
      },
      {
        heading: '6. Vos droits',
        content: (
          <>
            <p>
              En vertu du RGPD, vous disposez des droits suivants : droit d’accès (art. 15), de
              rectification (art. 16), d’effacement (art. 17), à la limitation du traitement (art.
              18), à la portabilité des données (art. 20) et d’opposition (art. 21). Ces droits
              s’appliquent notamment aux traitements décrits aux sections 4 et 5. Pour les exercer,
              il vous suffit d’envoyer un message à l’adresse e-mail indiquée ci-dessus.
            </p>
            <p>
              Vous avez en outre le droit d’introduire une réclamation auprès d’une autorité de
              contrôle de la protection des données.
            </p>
          </>
        ),
      },
      {
        heading: '7. Modifications',
        content: (
          <p>
            La présente politique de confidentialité peut être mise à jour si nécessaire, notamment
            lorsque de nouvelles fonctionnalités (p. ex. des publicités) sont ajoutées. Vous
            trouverez toujours la version en vigueur sur cette page.
          </p>
        ),
      },
    ],
  },

  es: {
    title: 'Política de privacidad',
    metaTitle: 'Política de privacidad | PubQuizPlanner',
    metaDescription:
      'Política de privacidad de PubQuizPlanner: sin cookies ni cuentas, solo estadísticas anónimas alojadas en servidor propio. Qué datos se tratan y qué derechos tiene.',
    controllerHeading: '1. Responsable del tratamiento',
    country: 'España',
    emailLabel: 'Correo electrónico',
    sections: [
      {
        heading: '2. Información general',
        content: (
          <p>
            La protección de sus datos personales es importante para nosotros. Esta política de
            privacidad le informa de qué datos se recogen al visitar este sitio web y de cómo se
            utilizan. El tratamiento se realiza de conformidad con el Reglamento General de
            Protección de Datos (RGPD) y la ley federal alemana de protección de datos
            (Bundesdatenschutzgesetz, BDSG).
          </p>
        ),
      },
      {
        heading: '3. Minimización de datos',
        content: (
          <>
            <p>
              En nuestra aplicación (base de datos y estadísticas) no almacenamos{' '}
              <B>ningún dato personal</B> de nuestros visitantes. Solo se tratan datos personales en
              dos casos: para determinar el país, se transmite su dirección IP a GeoJS (véase el
              apartado 4), y el servidor web registra datos técnicos de acceso en archivos de
              registro (véase el apartado 5). Además:
            </p>
            <ul className={ulCls}>
              <li>no se instalan cookies publicitarias ni de marketing;</li>
              <li>
                no se utilizan herramientas de análisis o seguimiento de terceros como Google
                Analytics (sobre nuestras estadísticas anónimas en servidor propio, véase el
                apartado 4);
              </li>
              <li>no hay cuentas de usuario ni funciones de inicio de sesión para los visitantes;</li>
              <li>no se cargan fuentes externas (p. ej., Google Fonts) de terceros.</li>
            </ul>
          </>
        ),
      },
      {
        heading: '4. Generación de quizzes',
        content: (
          <>
            <p>
              La generación de quizzes en este sitio web se realiza sin registro y sin almacenar
              datos de usuario. Las preguntas seleccionadas se obtienen directamente de una base de
              datos. No se almacena ninguna información sobre usted como visitante.
            </p>
            <p>
              Para que su quiz no se pierda al recargar o cerrar la página, se guarda durante un
              máximo de siete días en el almacenamiento local (localStorage) de su navegador. No
              se nos transmite. Puede borrarlo en cualquier momento con «Empezar un quiz nuevo» en
              el generador o en los ajustes de su navegador.
            </p>
            <p>
              Para mejorar nuestro servicio, recogemos estadísticas de uso anónimas en servidor
              propio (páginas visitadas, sitio de referencia, número de quizzes creados y de
              descargas, el uso del generador de quizzes —p. ej., qué paso se alcanzó y cuánto
              tiempo estuvo abierta la página— y, solo si usted la responde voluntariamente en el
              generador, la finalidad del quiz). No se almacenan direcciones IP ni ningún otro dato
              personal; no se produce ningún reconocimiento más allá de la visita individual.
            </p>
            <p>
              Para una ubicación geográfica aproximada (país), su navegador consulta una vez por
              sesión el servicio GeoJS (geojs.io). Para ello se transmite su dirección IP a GeoJS,
              que deduce el país a partir de ella; como en cualquier solicitud en internet, GeoJS
              recibe también los datos técnicos de conexión habituales de su navegador (p. ej., la
              identificación del navegador). Nosotros no recibimos ni almacenamos su dirección IP en
              este proceso: GeoJS solo devuelve el código de país de dos letras (p. ej., «DE»), y
              solo este se guarda en nuestros sistemas. La base jurídica es el artículo 6.1.f)
              del RGPD (interés legítimo en la medición anónima de audiencia).
            </p>
          </>
        ),
      },
      {
        heading: '5. Alojamiento',
        content: (
          <>
            <p>
              Este sitio web se aloja mediante Coolify en servidores de Hetzner Online GmbH en
              Alemania. El servidor se encuentra en un centro de datos alemán. En el marco del
              alojamiento, el servidor web registra por defecto datos técnicos de acceso (p. ej.,
              dirección IP, hora del acceso, URL solicitada) en archivos de registro del servidor.
              Estos datos se necesitan exclusivamente para el funcionamiento técnico y no se
              analizan ni se combinan con otras fuentes de datos.
            </p>
            <p>
              Base jurídica: artículo 6.1.f) del RGPD (interés legítimo en la puesta a disposición y
              la seguridad del sitio web).
            </p>
          </>
        ),
      },
      {
        heading: '6. Sus derechos',
        content: (
          <>
            <p>
              Conforme al RGPD, usted tiene los siguientes derechos: acceso (art. 15),
              rectificación (art. 16), supresión (art. 17), limitación del tratamiento (art. 18),
              portabilidad de los datos (art. 20) y oposición (art. 21). Estos derechos se aplican
              en particular a los tratamientos descritos en los apartados 4 y 5. Para ejercerlos,
              basta con enviar un mensaje a la dirección de correo electrónico indicada más arriba.
            </p>
            <p>
              Además, tiene derecho a presentar una reclamación ante una autoridad de control en
              materia de protección de datos.
            </p>
          </>
        ),
      },
      {
        heading: '7. Cambios',
        content: (
          <p>
            Esta política de privacidad puede actualizarse cuando sea necesario, en particular si se
            añaden nuevas funciones (p. ej., anuncios). Encontrará siempre la versión vigente en
            esta página.
          </p>
        ),
      },
    ],
  },

  pt: {
    title: 'Política de privacidade',
    metaTitle: 'Política de privacidade | PubQuizPlanner',
    metaDescription:
      'Política de privacidade do PubQuizPlanner: sem cookies nem contas, apenas estatísticas anónimas alojadas em servidor próprio. Que dados são tratados e que direitos tem.',
    controllerHeading: '1. Responsável pelo tratamento',
    country: 'Espanha',
    emailLabel: 'E-mail',
    sections: [
      {
        heading: '2. Informações gerais',
        content: (
          <p>
            A proteção dos seus dados pessoais é importante para nós. Esta política de privacidade
            informa que dados são recolhidos durante a visita a este site e de que forma são
            utilizados. O tratamento é efetuado em conformidade com o Regulamento Geral sobre a
            Proteção de Dados (RGPD) e com a lei federal alemã de proteção de dados
            (Bundesdatenschutzgesetz, BDSG).
          </p>
        ),
      },
      {
        heading: '3. Minimização de dados',
        content: (
          <>
            <p>
              Na nossa aplicação (base de dados e estatísticas) não armazenamos{' '}
              <B>quaisquer dados pessoais</B> dos nossos visitantes. Só são tratados dados pessoais
              em dois casos: para determinar o país, o seu endereço IP é transmitido à GeoJS (ver
              secção 4), e o servidor web regista dados técnicos de acesso em ficheiros de registo
              (ver secção 5). Além disso:
            </p>
            <ul className={ulCls}>
              <li>não são utilizados cookies de publicidade ou de marketing;</li>
              <li>
                não são utilizadas ferramentas de análise ou de rastreamento de terceiros, como o
                Google Analytics (sobre as nossas estatísticas anónimas alojadas em servidor
                próprio, ver secção 4);
              </li>
              <li>não existem contas de utilizador nem funções de início de sessão para visitantes;</li>
              <li>não são carregados tipos de letra externos (p. ex., Google Fonts) de terceiros.</li>
            </ul>
          </>
        ),
      },
      {
        heading: '4. Geração de quizzes',
        content: (
          <>
            <p>
              A geração de quizzes neste site é feita sem registo e sem armazenamento de dados de
              utilizadores. As perguntas escolhidas são obtidas diretamente de uma base de dados.
              Não é armazenada qualquer informação sobre si enquanto visitante.
            </p>
            <p>
              Para que o seu quiz não se perca ao recarregar ou fechar a página, é guardado
              durante um máximo de sete dias no armazenamento local (localStorage) do seu
              navegador. Não nos é transmitido. Pode apagá-lo a qualquer momento através de
              «Começar um novo quiz» no gerador ou nas definições do seu navegador.
            </p>
            <p>
              Para melhorar o nosso serviço, recolhemos estatísticas de utilização anónimas,
              alojadas em servidor próprio (páginas visitadas, referenciador, número de quizzes
              criados e de downloads, a utilização do gerador de quizzes – p. ex., que passo foi
              alcançado e durante quanto tempo a página esteve aberta – e, apenas se responder
              voluntariamente a essa pergunta no gerador, a finalidade do quiz). Não são
              armazenados endereços IP nem quaisquer outros dados pessoais; não há reconhecimento
              para além da visita individual.
            </p>
            <p>
              Para uma localização geográfica aproximada (país), o seu navegador recorre uma vez por
              sessão ao serviço GeoJS (geojs.io). Para tal, o seu endereço IP é transmitido à GeoJS,
              que determina o país a partir dele; como em qualquer pedido na internet, a GeoJS
              recebe também os dados técnicos de ligação habituais do seu navegador (p. ex., a
              identificação do navegador). Nós próprios não recebemos nem armazenamos o seu
              endereço IP neste processo — a GeoJS devolve apenas o código de país de duas letras
              (p. ex., «DE»), e só este é guardado por nós. O fundamento jurídico
              é o artigo 6.º, n.º 1, alínea f), do RGPD (interesse legítimo na medição anónima de
              audiências).
            </p>
          </>
        ),
      },
      {
        heading: '5. Alojamento',
        content: (
          <>
            <p>
              Este site está alojado através do Coolify em servidores da Hetzner Online GmbH na
              Alemanha. O servidor encontra-se num centro de dados alemão. No âmbito do alojamento,
              o servidor web regista por predefinição dados técnicos de acesso (p. ex., endereço IP,
              hora do acesso, URL pedido) em ficheiros de registo do servidor. Estes dados são
              necessários exclusivamente para o funcionamento técnico e não são analisados nem
              cruzados com outras fontes de dados.
            </p>
            <p>
              Fundamento jurídico: artigo 6.º, n.º 1, alínea f), do RGPD (interesse legítimo na
              disponibilização e segurança do site).
            </p>
          </>
        ),
      },
      {
        heading: '6. Os seus direitos',
        content: (
          <>
            <p>
              Nos termos do RGPD, tem os seguintes direitos: acesso (art. 15.º), retificação (art.
              16.º), apagamento (art. 17.º), limitação do tratamento (art. 18.º), portabilidade dos
              dados (art. 20.º) e oposição (art. 21.º). Estes direitos aplicam-se, em especial, aos
              tratamentos descritos nas secções 4 e 5. Para os exercer, basta enviar uma mensagem
              para o endereço de e-mail indicado acima.
            </p>
            <p>Tem ainda o direito de apresentar reclamação junto de uma autoridade de controlo.</p>
          </>
        ),
      },
      {
        heading: '7. Alterações',
        content: (
          <p>
            Esta política de privacidade pode ser atualizada sempre que necessário, em especial
            quando forem acrescentadas novas funcionalidades (p. ex., anúncios). A versão em vigor
            está sempre disponível nesta página.
          </p>
        ),
      },
    ],
  },
};
