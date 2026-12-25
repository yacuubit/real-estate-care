# Real Estate Care

Prototype van een mobiele webapp waarmee inspecteurs hun inspecties bekijken en afronden.
Gemaakt met Angular, Ionic en NgRx SignalStore.

**Online demo:** https://app.netlify.com/projects/real-estate-care-jke6/overview?modal=go-live&from_hud=private&hud_action=make_public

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

- Alle schermen behalve het inlogscherm zijn afgeschermd met een route guard.
- Angular escapet de getoonde gegevens. Dat helpt tegen XSS.
- De lokale API gebruikt CORS. Daardoor mogen in de browser alleen de adressen van de app de antwoorden lezen. CORS is geen toegangscontrole, buiten de browser om is de API voor iedereen op te vragen.

Het inloggen is alleen een simulatie en **niet veilig**. Het wachtwoord staat in de code, de loginstatus staat
in local storage en de API controleert niet wie er is ingelogd. De online demo gebruikt wel HTTPS. In een echte app controleert de server de gebruiker.

### Usability (10 heuristieken van Jakob Nielsen)

1. **Systeemstatus:** er staat een melding tijdens het laden en na het opslaan.
2. **Echte wereld:** de termen komen uit de case.
3. **Controle:** afronden kan worden geannuleerd. Terugzetten na het afronden kan nog niet.
4. **Consistentie:** elk scherm heeft dezelfde opbouw en tabbalk.
5. **Fouten voorkomen:** de app vraagt om bevestiging voordat een inspectie wordt afgerond.
6. **Herkenning:** pictogrammen hebben altijd een tekstlabel.
7. **Efficiëntie:** elk hoofdscherm is met één of twee tikken bereikbaar. Zoeken kan nog niet.
8. **Minimalistisch:** details verschijnen pas na een klik.
9. **Foutmeldingen:** in gewone taal, met een knop om opnieuw te laden.
10. **Hulp:** de kennisbank bevat uitleg en procedures.

### Accessibility (WCAG 2.1)

Wel gedaan: Nederlandse paginataal, een titel per scherm, koppen, labels bij invoervelden, alternatieve tekst
bij het logo, meldingen voor schermlezers en de mogelijkheid om in te zoomen.

Ik kan nog niet zeggen dat de app volledig aan niveau A voldoet, want dit ontbreekt nog:

- een test met een schermlezer en met alleen het toetsenbord;
- een controle met een hulpmiddel zoals Lighthouse of axe;
- een foutmelding die per veld aangeeft wat er mis is;
- een tekst bij het aantal meldingen naast de bel.

De witte tekst op de turquoise merkkleur heeft een contrast van 2,9:1. Dat is te laag voor niveau AA.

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
- De schakelaars voor meldingen en geluiden worden bewaard, maar hebben nog geen effect.

Alle personen, adressen en documenten zijn fictief.
