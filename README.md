# Real Estate Care

Prototype van een mobiele webapp waarmee inspecteurs hun inspecties bekijken en afronden.
Gemaakt met Angular, Ionic en NgRx SignalStore.

**Online demo:** <https://real-estate-care-jke6.netlify.app>

Log in met gebruikersnaam `alex` en wachtwoord `demo1234`. Daarna verschijnt de code voor stap 2 op het scherm.

## Lokaal starten

```bash
npm install
npm run api
```

Open een tweede terminal:

```bash
npm start of ionic serve
```

De app staat op <http://localhost:4200>.

## Keuze van het framework

Ik vergeleek de drie frameworks die voor deze case geschikt zijn.

| | Angular | React | Vue |
| --- | --- | --- | --- |
| Soort | Compleet framework, onderhouden door een team van Google | Library voor gebruikersinterfaces | Framework dat stap voor stap uit te breiden is |
| Routing en formulieren | Zitten er standaard bij | Zelf kiezen, of via een framework als Next.js | Routing via de officiële Vue Router, formulieren via `v-model` of een library |
| State management | Signals, services of NgRx | Hooks, Redux of Zustand | Pinia |
| TypeScript | Standaard | Mogelijk | Mogelijk |
| Structuur | Vast, veel afspraken | Vrij, het team bepaalt zelf | Er tussenin |
| Leercurve | Steil | Gemiddeld | Vrij licht |
| Sterk punt | Eenheid in grotere projecten | Groot ecosysteem | Snel te leren en in te voeren |
| Zwak punt | Veel concepten, zwaar voor een kleine site | Veel losse keuzes en pakketten | Kleiner ecosysteem dan React |

Welk framework past bij welke webapplicatie?

| Soort applicatie | Mijn keuze | Waarom |
| --- | --- | --- |
| Zakelijke app met formulieren, rollen en een backend | Angular | Routing, formulieren en dependency injection vormen één geheel. |
| Webshop of nieuwssite | React met Next.js | De server kan pagina's vooraf opbouwen. Dat helpt bij laadtijd en vindbaarheid. |
| Bestaande website interactiever maken | Vue | Werkt ook op een deel van een pagina, zonder build-stap. |
| Native app voor iOS en Android | React Native met Expo | Gebruikt echte native onderdelen. |
| Klein prototype of kleine single page application | Vue | Weinig code en snel op te zetten. |

**Conclusie voor Real Estate Care: Angular.** De case vraagt om een single page application met veel
formulieren, keuzelijsten en een RESTful API. Dat past bij de onderdelen die Angular standaard heeft. De vaste
structuur helpt als er later inspectietypen of een crm-koppeling bij komen. Ionic en Capacitor werken met alle
drie de frameworks en gaven dus niet de doorslag.

Een nadeel is dat Angular meer code en kennis vraagt. Voor alleen dit kleine prototype was Vue ook een goede
keuze geweest. De verwachte groei van de app gaf de doorslag.

Bronnen: [Angular](https://angular.dev/overview), [React](https://react.dev/learn/creating-a-react-app) en
[Vue](https://vuejs.org/guide/introduction.html).

## Ontwikkelomgeving

- **Visual Studio Code** als editor. In `.vscode/extensions.json` staan de aanbevolen extensies: Ionic
  (WebNative), Angular Language Service en ESLint.
- **Node.js en npm** om pakketten te installeren en scripts uit `package.json` uit te voeren.
- **Angular CLI** voor de ontwikkelserver (`npm start`), de build (`npm run build`) en tests (`npm test`).
- **Git en GitHub** voor versiebeheer en **Netlify** voor de hosting.

Dit project gebruikt geen Webpack. De Angular CLI bouwt hier met **esbuild** en gebruikt **Vite** voor de
ontwikkelserver. Die doen hetzelfde soort werk: TypeScript en Sass omzetten en de code bundelen.

## Onderdelen

- **Inloggen** (`/login`): wachtwoord en daarna een code. Dit is een simulatie van tweestapsverificatie.
- **Dashboard** (`/home`): kaarten naar de vier schermen.
- **Toegewezen rapportages** (`/toegewezen`): openstaande inspecties, die u op uitgevoerd kunt zetten.
- **Uitgevoerde rapportages** (`/uitgevoerd`): lijst met details per inspectie.
- **Kennisbank** (`/kennisbank`): normbladen en testprocedures als pdf.
- **Instellingen** (`/instellingen`): naam, e-mailadres, meldingen, geluiden en uitloggen.

## Techniek

De gegevens staan in `api/db.json`. Een kleine Express-server (`api/server.mjs`) biedt ze aan als web API.
`InspectionService` haalt ze op en `InspectionStore` bewaart ze. De schermen lezen alleen uit de store.

Er zijn drie stores: `InspectionStore`, `AuthStore` en `SettingsStore`. Ik koos SignalStore omdat die minder
code vraagt dan de klassieke NgRx Store en aansluit op de signals van Angular.

Eigen componenten zijn `DashboardCard`, `InspectionList`, `InspectionDetail` en `TabBar`. De overige
onderdelen, zoals kaarten, knoppen en invoervelden, komen uit Ionic.

### Design patterns

| Pattern | Waar in dit project |
| --- | --- |
| MVVM, afgeleid van MVC | De modellen en stores zijn het *model*, de HTML-templates de *view*. De componentklasse ertussen is het *view model*: die geeft gegevens door en verwerkt acties. |
| Singleton | Services en stores gebruiken `providedIn: 'root'`. Angular maakt er één van, die alle schermen delen. |
| Dependency injection | Componenten vragen een store of service op met `inject()` en maken die niet zelf aan. |
| Observer | Schermen reageren op signals en observables zodra de gegevens veranderen. |

Zo zijn weergave en data gescheiden: een scherm weet niet waar de gegevens vandaan komen.

### Asynchroon werken

`HttpClient` geeft een **observable** terug. `InspectionStore` haalt de inspecties en documenten tegelijk op met
`forkJoin` en wacht tot beide binnen zijn. Ondertussen blijft de app bruikbaar en toont hij een laadmelding.
Lukt het niet, dan volgt een foutmelding met een knop om het opnieuw te proberen.

Meldingen van Ionic gebruiken **promises** met `async` en `await`. Ik koos `HttpClient` in plaats van de fetch
API of Axios, omdat die bij Angular hoort en goed te testen is.

## Hosting

De app draait op Netlify. Bij elke push naar GitHub bouwt Netlify een nieuwe versie met de instellingen uit
`netlify.toml`. De Express-server draait alleen lokaal. Online leveren twee Netlify Functions
(`netlify/functions`) dezelfde gegevens uit `api/db.json`.

## Proces

1. Dashboard met vier kaarten in de huisstijl.
2. Datamodel, JSON-bestand, web API en de lijst met uitgevoerde inspecties.
3. Routing, inlogscherm, state management en de overige schermen.
4. Online zetten via Netlify.

In stap 3 is de lijst met uitgevoerde inspecties van het dashboard naar een eigen scherm verplaatst.

## Verantwoording

### Security

Ik gebruikte de [OWASP Top 10 van 2025](https://top10.owasp.org/2025/) als checklist.

| Risico | Gedaan | Nog nodig in een echte app |
| --- | --- | --- |
| A01 Toegangscontrole | Een route guard schermt alle schermen af. | De API controleert niets. De server moet elk verzoek controleren. |
| A02 Configuratie | `netlify.toml` stuurt security headers mee, onder andere tegen clickjacking. | Een strengere Content Security Policy voor scripts. |
| A03 Externe pakketten | `package-lock.json` legt de versies vast. | Pakketten regelmatig controleren met `npm audit`. |
| A04 Versleuteling | De online demo gebruikt HTTPS. De code komt uit `crypto.getRandomValues()`. | Wachtwoorden als hash op de server bewaren. |
| A05 Injectie | Angular escapet alle getoonde gegevens. De app gebruikt geen `innerHTML`. | Invoer ook op de server controleren. |
| A06 Ontwerp | De demo bevat alleen fictieve gegevens. | Vooraf de risico's in kaart brengen. |
| A07 Inloggen | Twee stappen. De code vervalt na drie foute pogingen. | Een echte code naar de telefoon en een sessie op de server. |
| A08 Integriteit | De app laadt zelf geen scripts van andere sites. | Automatische controles voordat een versie online gaat. |
| A09 Logging | Alleen fouten van de lokale API worden gelogd. | Inlogpogingen en fouten op de server vastleggen. |
| A10 Foutafhandeling | Mislukte verzoeken geven een duidelijke melding zonder technische details. | Ook onverwachte fouten centraal afvangen. |

Het inloggen is een simulatie en **niet veilig**. Het wachtwoord staat in de code en de loginstatus staat in
local storage. Iemand met kennis van de browser kan de guard dus omzeilen.

De lokale API gebruikt CORS. Daardoor mogen in de browser alleen de adressen van de app de antwoorden lezen.
CORS is geen toegangscontrole: buiten de browser om is de API voor iedereen op te vragen.

### Usability (10 heuristieken van Jakob Nielsen)

1. **Systeemstatus:** er staat een melding tijdens het laden en na het opslaan.
2. **Echte wereld:** de termen komen uit de case.
3. **Controle:** afronden kan worden geannuleerd. Terugzetten na het afronden kan nog niet.
4. **Consistentie:** elk scherm heeft dezelfde opbouw en tabbalk.
5. **Fouten voorkomen:** de app vraagt om bevestiging voordat een inspectie wordt afgerond.
6. **Herkenning:** pictogrammen hebben altijd een tekstlabel.
7. **Efficiëntie:** elk hoofdscherm is met één of twee tikken bereikbaar. Zoeken kan nog niet.
8. **Minimalistisch:** details verschijnen pas na een klik.
9. **Foutmeldingen:** in gewone taal, bij het veld zelf en met een knop om opnieuw te laden.
10. **Hulp:** de kennisbank bevat uitleg en procedures.

### Accessibility (WCAG 2.1)

| Richtlijn | Niveau | Toepassing |
| --- | --- | --- |
| 1.1.1 Niet-tekstuele content | A | Het logo heeft een alternatieve tekst. De bel heeft een tekst met het aantal inspecties. Andere pictogrammen zijn verborgen voor schermlezers. |
| 1.3.1 Info en relaties | A | Koppen en gekoppelde labels bij invoervelden. |
| 1.4.1 Gebruik van kleur | A | Een fout heeft naast kleur altijd tekst. |
| 2.1.1 Toetsenbord | A | Knoppen, links en Ionic-componenten. Alle functies werken met alleen het toetsenbord. Getest op 25 december 2026. |
| 2.4.2 Paginatitel | A | Elk scherm heeft een eigen titel. |
| 3.1.1 Taal van de pagina | A | De pagina staat op Nederlands. |
| 3.3.1 Foutidentificatie | A | De foutmelding staat bij het veld. |
| 3.3.2 Labels of instructies | A | Elk invoerveld heeft een zichtbaar label. |
| 4.1.2 Naam, rol, waarde | A | De inspectielijst geeft door of details open of dicht zijn (`aria-expanded`). |
| 1.4.3 Contrast | AA | Knoppen en tekstaccenten gebruiken een donkerder turquoise met een contrast van 5,7:1. De merkkleur haalde 2,9:1. |
| 1.4.4 Tekst vergroten | AA | Inzoomen is mogelijk. |

**Lighthouse:** Alle schermen zijn op 25 december 2026 getest in Chrome. Elk scherm scoorde 100 voor
Accessibility.

**Toetsenbord:** Ik heb de app bediend met alleen Tab, Shift+Tab, Enter en spatie. Inloggen, navigeren, een
inspectie afronden of annuleren, details openen en instellingen opslaan werkten allemaal. Steeds was
zichtbaar welk onderdeel actief was.

**Voldoet de app aan niveau A?** In beide tests zijn geen problemen gevonden. De app is ontworpen op niveau A
en voldoet op de geteste punten. Volledige conformiteit is niet aangetoond, omdat een test met een
schermlezer nog ontbreekt.

### Style guides en best practices

- **Angular:** standalone componenten, `inject()`, signals, lazy loading en strikte typecontrole.
- **NgRx:** de toestand verandert alleen via methodes van de store.
- **Structuur:** schermen, componenten, services, stores en modellen staan in aparte mappen.

## Wat werkt nog niet

- Een afgeronde inspectie wordt alleen in de store aangepast. Na herladen staat hij weer bij toegewezen,
  omdat de API nog geen wijzigingen opslaat.
- Inspectieformulieren invullen, rapportages aanpassen, inspectiedoelen aanvinken en foto's toevoegen.
- Offline werken.
- Avatar, wachtwoord wijzigen en een donkere weergave bij instellingen.
- De schakelaar voor meldingen regelt alleen het aantal bij de bel. Geluiden hebben nog geen effect.
- Netlify toont op het gratis account een label rechtsonder. Onder de tabbalk is daarom ruimte vrijgehouden.

Alle personen, adressen en documenten zijn fictief.
