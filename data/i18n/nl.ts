import type { ContentText } from "./types";

/**
 * Lange inhoud in het Nederlands. De lijsten volgen de volgorde van de Portugese bestanden in data/.
 * De alternatieve teksten van de afbeeldingen worden hier niet vertaald: die komen uit de Engelse versie.
 */
export const nl: ContentText = {
  projects: {
    "nlw-agents": {
      summary:
        "Meta-assistent voor games, gemaakt tijdens de NLW Agents van Rocketseat: je kiest een game, vraagt naar strategie, builds of tips en krijgt het antwoord van Gemini direct op de pagina. Live op GitHub Pages.",
      points: [
        "Pure front-end in HTML, CSS en JavaScript, zonder back-end: de browser roept de Gemini-API aan met fetch en async/await.",
        "Keuzelijst met 10 games, van Valorant en Elden Ring tot Hollow Knight en Undertale.",
        "De prompt is gestructureerd: hij vraagt antwoorden van maximaal 500 tekens, zonder begroeting, en laat het model \"Ik weet het niet\" zeggen in plaats van iets te verzinnen.",
        "Google Zoeken staat aan in de aanroep van het model gemini-2.0-flash en de datum van vandaag zit in de prompt, zodat het antwoord de huidige patch volgt.",
        "Je gebruikt je eigen Gemini-API-sleutel, die je in het formulier typt, en het Markdown-antwoord wordt met showdown.js omgezet naar HTML.",
      ],
    },
    unibyte: {
      summary:
        "Converter van tekst naar getalsystemen: je typt een tekst en ziet elk teken als decimale ASCII, 8-bits binair, hexadecimaal en octaal, en je kunt binair ook terugzetten naar tekst. Live op Vercel.",
      points: [
        "Elk teken wordt een ASCII-code, 8-bits binair, hexadecimaal en octaal, met charCodeAt en toString in grondtal 2, 16 en 8.",
        "De weg terug accepteert binair met 8 bits per teken, gescheiden door spaties, en geeft de tekst terug.",
        "Een knop kopieert het binaire resultaat met één klik en de resultaten verschijnen teken voor teken, alsof ze worden getypt.",
        "Donker en licht thema, om te wisselen met een knop.",
        "Infokaarten leggen het binaire stelsel, Unicode, tekstverwerking en coderingen uit. Alleen met HTML, CSS en JavaScript gemaakt, zonder framework.",
      ],
    },
    "starwars-api-jwt": {
      summary:
        "REST-API in Node.js en Express met registratie en login via JWT en een met een token beveiligde opvraag van SWAPI-personages. Met interactieve Swagger-documentatie en geautomatiseerde tests met Jest. Draait lokaal.",
      points: [
        "Registratie en login: het wachtwoord wordt als bcrypt-hash opgeslagen en de login geeft een JWT terug die 1 uur geldig is.",
        "De route GET /starwars/character/:id antwoordt alleen met het token in de header: zonder token volgt 401 en met een ongeldig token 403.",
        "De service haalt het personage op bij SWAPI (swapi.dev) en het antwoord bevat ook de gebruikersgegevens uit het token.",
        "Swagger UI op /api-docs met de drie routes en de knop Authorize om te testen met het Bearer-token.",
        "Code in lagen (routes, controllers, service en middleware), ES Modules en tests met Jest en Supertest. Gebruikers staan in het geheugen, zonder database.",
      ],
    },
    "express-pg-api": {
      summary:
        "REST-API voor gebruikers in Node.js en Express met PostgreSQL: volledige CRUD, invoervalidatie met Joi en gestandaardiseerde fouten. De database is bedoeld om in een Docker-container te draaien. Draait lokaal.",
      points: [
        "CRUD op /api/user: aanmaken, lijst, ophalen op id, bijwerken en verwijderen.",
        "Joi-validatie bij POST en PUT: naam van minstens 3 tekens en een geldig e-mailadres, met status 400 en de foutmelding.",
        "Geparametriseerde queries met de pg-pool en de tabel users, die bij het opstarten wordt aangemaakt (serieel id, uniek e-mailadres en created_at).",
        "Antwoorden in hetzelfde formaat (status, message en data), 404 voor een onbekende gebruiker en een centrale foutmiddleware.",
        "Configuratie via omgevingsvariabelen met dotenv, CORS aan en PostgreSQL in een Docker-container, zoals de README beschrijft.",
      ],
    },
    "gerenciador-de-assinaturas": {
      summary:
        "Opdrachtregelsysteem in Python om maandelijkse abonnementen bij te houden, gemaakt tijdens de Python Week 2025. Je voegt abonnementen toe, betaalt en verwijdert ze, ziet het maandtotaal en maakt een grafiek van de uitgaven van de laatste 12 maanden. Gegevens in SQLite met SQLModel.",
      points: [
        "Terminalmenu met zes opties: toevoegen, verwijderen, totaalbedrag bekijken, uitgaven van de laatste 12 maanden bekijken, betalen en afsluiten.",
        "Validatie van de datum (dd/mm/jjjj) en het bedrag (Decimal) voordat het abonnement wordt opgeslagen.",
        "De maandbetaling wordt niet dubbel vastgelegd: bestaat er al een betaling in dezelfde maand en hetzelfde jaar, dan waarschuwt het systeem en legt het niets vast.",
        "SQLModel met de tabellen Subscription en Payments, gekoppeld via een foreign key, in een SQLite-database. Een abonnement verwijderen verwijdert ook de betalingen ervan.",
        "Lijndiagram met matplotlib dat het betaalde totaal per maand toont, en de code is verdeeld in modellen, service en interface.",
      ],
    },
    "diario-de-momentos": {
      summary:
        "Een persoonlijk dagboek in Django om de momenten van de dag vast te leggen, aan te geven wie erbij was en je schrijfroutine te volgen met Chart.js-grafieken. Het staat live op PythonAnywhere, met demogegevens en een licht en donker thema.",
      points: [
        "Diário de Momentos begon als Django-project en is opnieuw ontworpen: een blauw-paars kleurenpalet, een achtergrond met raster en verloop, kaarten met een golfafbeelding en Tabler Icons. Het werkt op telefoon en desktop en heeft een licht en een donker thema, dat het systeem volgt en via het menu te wisselen is.",
        "Het dashboard toont de totalen van aantekeningen, aantekeningen van deze maand, personen en tags, een staafdiagram van aantekeningen per maand en een donutdiagram van de verdeling per persoon, gemaakt met Chart.js, plus de laatste aantekeningen.",
        "Elke aantekening heeft een titel, tekst, vrije tags (met suggesties uit de al gebruikte) en de personen die erbij waren. De lijst bestaat uit kaarten, met zoeken op titel of tekst, filters op tag en persoon en paginering per zes.",
        "Personen: aanmaken met optionele foto en telling van de momenten; klikken op een persoon filtert zijn of haar aantekeningen. De dagweergave bundelt alles wat op een datum is geschreven en laat je de aantekeningen van die dag verwijderen, met bevestiging. Elke actie toont een succes- of foutmelding.",
        "Gebouwd met Python en Django 5.1 op SQLite, Django-templates en Tailwind CSS, met WhiteNoise voor statische bestanden. Een eigen commando, seed_demo, vult het dagboek met 10 fictieve personen en 48 momenten verspreid over het afgelopen jaar, en die gegevens toont de live site, op het gratis abonnement van PythonAnywhere.",
      ],
    },
    "api-nlw-connect": {
      summary:
        "Verwijzings-API uit Rocketseats NLW Connect, in Node.js en TypeScript: Fastify met Zod en Swagger, PostgreSQL via Drizzle en Redis voor de ranglijst en klikteller. Iedereen schrijft zich in, krijgt een uitnodigingslink en stijgt in de ranglijst als iemand via die link binnenkomt.",
      points: [
        "De API is gemaakt tijdens NLW Connect (Node.js), een Rocketseat-evenement, en lost een verwijzingsprogramma op: iemand schrijft zich in voor het evenement, krijgt een uitnodigingslink en volgt klikken, geaccepteerde uitnodigingen en positie in de ranglijst.",
        "Er zijn zes routes: POST /subscriptions om je in te schrijven (met het id van de verwijzer, optioneel), GET /invites/:subscriberId, dat de klik telt en doorverwijst naar de front-end, en vier opvragingen: GET /ranking en de totalen van klikken, uitnodigingen en positie per deelnemer, onder /subscribers/:subscriberId/ranking.",
        "De inschrijvingen staan in PostgreSQL, met de tabel gedeclareerd en bevraagd via Drizzle ORM en een uniek e-mailadres: wie zich opnieuw inschrijft, krijgt hetzelfde id. Redis bewaart wat voortdurend verandert: een sorted set met de punten van elke verwijzer en een hash met de klikken van elke link.",
        "Fastify gebruikt Zod als validator en serializer: hetzelfde schema valideert de body, definieert het antwoord en genereert de interactieve Swagger-documentatie op /docs. CORS staat aan zodat de front-end de API kan aanroepen.",
        "PostgreSQL en Redis starten met Docker Compose. In ontwikkeling draait de code met tsx, de build gebeurt met tsup en het project heeft Biome geconfigureerd.",
        "Voor de beelden heb ik de API lokaal gedraaid met echte PostgreSQL en Redis: de Swagger-documentatie, de curl-aanroepen en de status van Redis en database zijn echt, met fictieve gegevens. De API heeft geen live versie.",
      ],
    },
    "eye-controlled-mouse": {
      summary:
        "Muisbesturing met de ogen in Python: de camera volgt de iris met MediaPipe, OpenCV tekent de punten en PyAutoGUI beweegt de cursor. Knipperen simuleert de klik.",
      points: [
        "Het project laat zien hoe je een computer handsfree kunt bedienen met alleen een webcam en computervisie. Het is één script, main.py, van ongeveer 55 regels.",
        "Elk camerabeeld wordt gespiegeld en naar RGB omgezet, en MediaPipe Face Mesh geeft, met irisverfijning aan, de gezichtspunten terug. De landmarks 474 tot 477 zijn die van de iris, en OpenCV tekent die punten in een venster over het beeld.",
        "De positie van de iris wordt vermenigvuldigd met de schermgrootte en een snelheidsfactor, begrensd tot de randen en afgevlakt door te middelen met het vorige punt, voordat PyAutoGUI de cursor beweegt. speed_factor (2.0) en smoothing_factor (0.5) staan bovenaan het bestand.",
        "De klik komt van het knipperen: de code meet de verticale afstand tussen twee punten van het linkeroogleden (landmarks 145 en 159). Zakt die onder 0.008, dan klikt PyAutoGUI en wacht een seconde om herhaling te voorkomen.",
        "De afhankelijkheden zijn alleen OpenCV, MediaPipe en PyAutoGUI, met Python 3.6 of hoger. Omdat het project rechtstreeks op camera en cursor draait, tonen de beelden hier de code, de parameters en de werking, in plaats van schermafbeeldingen van een interface.",
      ],
    },
    coachup: {
      summary:
        "Multi-tenant SaaS voor sportscholen en personal trainers: elk krijgt een eigen trainingsapp in de eigen huisstijl, te installeren op Android en iPhone zonder app store. Prijzen op basis van het aantal leerlingen, Pix of kaart en 7 dagen gratis. Ik ben medeoprichter en CTO en heb het hele systeem gebouwd.",
      points: [
        "CoachUp is een multi-tenant SaaS: elke sportschool of personal trainer krijgt een eigen trainingsapp met eigen naam, kleur, logo en adres, die leerlingen als PWA op Android of iPhone installeren, zonder app store. Inloggen kan met Google, een wachtwoord of een link per e-mail, en met één login beheer je meerdere ruimtes.",
        "In het dashboard toont het scherm \"Voor vandaag\" wat actie nodig heeft, naast de KPI's, de trainingsgrafiek, de engagement-heatmap met de drukste uren en het aantal leerlingen per trainer.",
        "Leerlingen: uitnodigen via link of WhatsApp, een planeditor met A-B-C-rotatie en kant-en-klare plannen, trainingsgeschiedenis, anamnese met LGPD en PAR-Q, metingen, privébestanden met een link die verloopt en vestigingen.",
        "Inhoud en betrokkenheid: trainingssjablonen en een oefenbibliotheek met video, gemodereerd door de admin, plus een prikbord, uitdagingen en een puntenranglijst.",
        "Leerlingen-app: rusttimer, gewichtsregistratie, licht en donker thema, toegankelijkheidsopties, herinneringen via meldingen op de telefoon en trainingsschermen die op het apparaat bewaard blijven en ook zonder bereik openen.",
        "Merk en betaling: kleuren, logo, QR-code en een openbare pagina om de app te promoten, meerdere trainers en vestigingen en abonnementsbeheer. Het abonnement hangt af van het aantal actieve leerlingen (van R$ 39,90 tot R$ 299,90 per maand), met betaling via AbacatePay met Pix of kaart, 7 dagen gratis, kortingscodes en een verwijslink.",
        "Platformadmin: MRR, ARR, gemiddelde omzet per account (ARPA), churn, conversie van proef naar betaald, abonnementen, kortingscodes en moderatie van de bibliotheek, met optionele 2FA.",
        "Sinds oktober 2026 ben ik medeoprichter en CTO van CoachUp en heb ik het hele systeem gebouwd, van de leerlingen-app tot de platformadmin en de betaling. Het product staat live op orgcoachup.com.br. De screenshots komen uit demo-accounts met fictieve gegevens.",
      ],
    },
    t2: {
      summary:
        "Website van T2 Educação, een school die voorbereidt op financiële certificeringen zoals CPA, CPRO-R, CPRO-I, CFP en ANCORD. Ik heb de bedrijfssite, de blog en het centrum voor gratis materiaal van Framer en WordPress naar Next.js 16 en React gemigreerd, met het eigen design system Midas UI: 21 hoofdpagina's en meer dan 110 geïndexeerde URL's.",
      points: [
        "T2 bereidt professionals voor op certificeringen van de financiële markt, zoals CPA, CPRO-R, CPRO-I, CFP en ANCORD. De site moest snel laden, goed scoren in Google en bezoekers van het eerste scherm tot de inschrijving brengen. Eerder hingen de bedrijfssite, de blog en het centrum voor gratis materiaal af van Framer en WordPress.",
        "Ik heb alles opnieuw gebouwd in Next.js 16 met App Router, React 19, Tailwind CSS 4 en het eigen design system Midas UI. De homepage heeft een hero met de docent, een carrousel met de plannen en prijzen van elke cursus, de methode in drie stappen, een garantie van 15 dagen, veelgestelde vragen en een supportblok.",
        "Elke certificering heeft een eigen verkooppagina, met de stappen om de stof te beheersen, het plan en de prijs. Er zijn ook pagina's voor de cursus Marktinzicht, het abonnement met alle cursussen, de combo's, Over ons, de HP-12C-cursus en een contactformulier. In totaal dekt de migratie 21 hoofdpagina's en meer dan 110 geïndexeerde URL's.",
        "Ik heb gezorgd voor Core Web Vitals, technische SEO, toegankelijkheid, animaties met GSAP en Three.js en end-to-end tracking met GA4, Meta Ads (CAPI) en Google Ads, gesynchroniseerd met checkout en de verkoopdatabase. De site gebruikt Supabase en Resend, en het domein loopt via Cloudflare.",
        "Ik ben sinds mei 2026 de full stack developer van het bedrijf. De Hub is het centrale systeem van de operatie, en de MCP-server die ik bouwde maakte die centrale beschikbaar voor AI-agents en dreef de AI-First-operatie. Vandaag gebruiken de teams CS, Marketing, Leiderschap/Management en Technologie de MCP dagelijks, met meer dan 17 duizend aanroepen. De screenshots tonen de openbare site, alleen met openbare pagina's. De Hub-schermen en het studentenplatform komen hier niet voor.",
      ],
    },
    "t2-blog": {
      summary:
        "Openbare blog van T2 met artikelen en gidsen over financiële certificeringen, carrière en markt, met een redactionele uitgelichte post, zoekfunctie, filter per certificering en prettig lezen op de telefoon. Ik heb de blog van WordPress naar Next.js 16 gemigreerd, met het design system Midas UI en sterke technische SEO.",
      points: [
        "De blog is de belangrijkste organische ingang van T2. Hij hoort bij de migratie van de site, de blog en het centrum voor gratis materiaal naar Next.js, en had sterke technische SEO nodig, prettig lezen op de telefoon en een eenvoudige werkwijze voor het team om te publiceren.",
        "De homepage opent met een redactionele uitgelichte post, de zoekbalk \"Wat wil je leren?\", de lijst met de nieuwste posts en een raster met artikelen met filter per certificering (CPA, CPRO-R, CPRO-I, CFP en ANCORD) en paginering.",
        "Elk artikel heeft een inhoudsopgave aan de zijkant (\"Ga direct naar het onderwerp\"), auteur, datum en leestijd, met JSON-LD-schema en Open Graph zodat het goed zichtbaar is op Google en sociale netwerken.",
        "Posts worden geschreven en gepubliceerd in het interne paneel van T2, en de blog valideert pagina's op aanvraag opnieuw: een artikel staat binnen seconden online en blijft snel als statische pagina.",
        "Ik heb de front-end gebouwd in Next.js 16 met Tailwind CSS 4, de posts komen uit Supabase en GA4 volgt elke publicatie. De screenshots tonen alleen openbare redactionele inhoud.",
      ],
    },
    "t2-docs": {
      title: "Gratis studiemateriaal van T2",
      summary:
        "Openbaar portaal met gratis materialen van T2: Excel-sheets, pdf's en vragenschriften voor CPA, CPRO-R, CPRO-I, CFP en ANCORD, met zoeken en filters op certificering, onderwerp en formaat. Ik heb het materialencentrum gemigreerd naar Next.js 16 met Supabase en het design system Midas UI.",
      points: [
        "T2 biedt gratis studiemateriaal voor wie zich op certificeringen voorbereidt en voor wie de financiële markt wil oefenen. Het portaal brengt alles samen in één catalogus die makkelijk te doorzoeken en te vinden is op Google, en hoorde bij dezelfde migratie van de site en de blog naar Next.js.",
        "Elke kaart toont het formaat (pdf of Excel-sheet), het onderwerp, de beschrijving, de bestandsgrootte en de publicatiedatum, met knoppen om het bestand te openen en een link naar de les die het uitlegt. Het loopt van een backtest van Petrobras en een Black-Scholes-simulator tot vragenschriften voor de CFP.",
        "De filters werken in realtime: tabs per certificering (CPA, CPRO-R, CPRO-I, CFP en ANCORD), zoeken op titel of onderwerp en keuzelijsten voor onderwerp en formaat, met een knop om de filters te wissen en een lege weergave als niets past.",
        "De catalogus komt uit Supabase, dus het team publiceert en werkt materialen bij zonder deploy. Ik heb het portaal gebouwd in Next.js 16 met Tailwind CSS 4 en GSAP, met een dynamische sitemap en robots voor Google en een layout die goed werkt op de telefoon.",
        "De materialen zijn openbare studie-inhoud. Er verschijnen geen gegevens van studenten op het portaal of in de screenshots.",
      ],
    },
    mirante: {
      summary:
        "ERP voor meerdere bedrijven met kassa, NF-e (Braziliaanse e-factuur) gekoppeld aan SEFAZ, financiën met reconciliatie, voorraad, inkoop en K8 Pay voor Pix en boleto. Het grootste systeem dat ik ooit heb gebouwd.",
      points: [
        "Kleine en middelgrote bedrijven houden verkoop, voorraad, inkoop en financiën vaak bij in losse tools. Mirante brengt alles samen in één systeem, met meerdere bedrijven en vestigingen in hetzelfde account en een vestigingswisselaar bovenaan.",
        "Verkoop: een kassa met betaling en afsluiting, verkooporders met verkopers en offertes. Voorraad met een dashboard van producten onder het minimum of negatief, catalogus, prijzen, categorieën en diensten.",
        "Fiscaal en inkoop: uitgifte en beheer van NF-e gekoppeld aan SEFAZ met een A1-certificaat, een paneel met ontvangen facturen en bevestiging, inkoopaanvragen met goedkeuring of afwijzing en goederenontvangst via XML, via NF-e-sleutel of handmatig.",
        "Financiën: crediteuren en debiteuren, kassa openen en sluiten, bankrekeningen met afschriften en reconciliatie, voorschotten, herziening van termijnen, kostenplaatsen en rekeningschema. Ik integreerde ook K8 Pay, de gateway van K8 Fintech, in de ERP om via Pix en boleto te innen.",
        "Beheer: een dashboard met KPI's, omzet jaar op jaar en verkoopprognose, één register voor klanten, leveranciers en medewerkers, gebruikers en rechten, een exporteerbaar auditlog, globaal zoeken en snelle acties met Ctrl+K en aanpasbaar thema, dichtheid en animaties.",
        "Ik bouwde het systeem bij ByStartup in ongeveer drie maanden. Het productidee kwam van de klant. Het prototype, het productontwerp, de full stack ontwikkeling en de infrastructuur waren van mij, van de front-end tot de database, de integraties en de deploy. De screenshots komen uit een testaccount met fictieve gegevens.",
      ],
    },
    gatlas: {
      summary:
        "Interactieve atlas van wetenswaardigheden met echte data: de hemel op elke datum, de aardbevingen van nu, de andere kant van de aarde, de geografie van je naam en nog 11 expedities, begeleid door een kartograaf-kat. Zonder account, zonder dataserver en zonder tracking.",
      points: [
        "Open data over de hemel, de aarde, het leven en het menselijk geheugen is overal te vinden, maar staat in technische portalen en beantwoordt vragen die niemand heeft gesteld. Gatlas doet het omgekeerde: elke expeditie begint bij een eenvoudige vraag, zoals wat er aan de andere kant van de aarde ligt of hoe de hemel eruitzag op de dag dat je geboren werd, en antwoordt met bron, datum van de opvraging en expliciete grenzen.",
        "Er zijn 15 expedities in vijf domeinen (Heelal, Planeet, Natuur, Geschiedenis en Mensheid). Daaronder: Antes de Mim, met de wereld op de dag dat je geboren werd; Mesmo Céu, dat de sterren van een datum reconstrueert en er een poster in PNG of SVG van maakt; Pulso, met de aardbevingen van de laatste uren op de kaart; Antípoda; Fronteiras, om de wereld te zien die in 1945, 1985 of 2000 niet meer bestond; Xará, de geografie van een naam volgens de volkstelling van het IBGE; en Gatélite, de deur naar mijn andere satellietproject.",
        "Elke expeditie volgt hetzelfde stramien, zodat de bezoeker het maar één keer hoeft te leren: vraag, minimaal formulier, klikbare voorbeelden, resultaat met inzichten, methodologie en bronnen, opslaan, delen en de volgende expeditie. De flow behandelt laad-, lege en foutstatussen, en elke kaart of grafiek heeft een gelijkwaardige toegankelijke tabel.",
        "De site is statisch (Next.js 16-export) en de opvragingen gaan vanuit de browser rechtstreeks naar open bronnen: onder meer Open-Meteo, USGS, GBIF, IBGE, Wikimedia, Internet Archive, de Wereldbank en CelesTrak. Posities van hemellichamen, maanfasen en de sterrenhemel worden op het apparaat zelf berekend met astronomy-engine en satellite.js, en de kaarten gebruiken d3-geo met Natural Earth-data.",
        "Er is een lokaal dagboek met bezochte expedities, favorieten en bewaarde ontdekkingen, met JSON-export en -import, een reproduceerbare deellink (persoonlijke gegevens blijven standaard buiten beschouwing), een in de browser gegenereerde PNG-kaart, globaal zoeken met Ctrl+K en respect voor verminderde beweging. Het toegankelijkheidspaneel SeeB, mijn andere project, zit op elke pagina.",
        "Het ontwerp is een open hemel met een opkomende aarde: smalle letters, een kaart met haakjeshoeken voor elk hulpmiddel, een kleurenpaar per domein en een footer met een reuzenkat wiens ogen de cursor volgen. SEO was vanaf het begin ingepland, met eigen metadata en een eigen Open Graph-afbeelding per expeditie, JSON-LD, sitemap en manifest. Het is een persoonlijk open-sourceproject met MIT-licentie.",
      ],
    },
    carretel: {
      summary:
        "Mijn eigen SaaS voor naaiateliers: het registreert de snit, bewijst de levering en int via Pix vanaf de telefoon, zelfs bij zwak bereik. Tweetalig, in het Portugees en Spaans.",
      points: [
        "Eigenaren van naaiateliers, velen uit de Boliviaanse gemeenschap in São Paulo, houden snitten, leveringen en betalingen bij in een schrift en op WhatsApp. Bij onenigheid over aantal of prijs is er nergens bewijs van. Carretel lost dit op met drie werkwoorden: registreren, bewijzen en innen.",
        "Registreren: een binnenkomende snit wordt vastgelegd met foto, ingesproken aantal en prijs, maatentabel, deadline en fournituren, en de productie per persoon, bewerking en machine. Bewijzen: een openbare link toont foto's, maatentabel, bedrag en een verificatiecode, en de klant bevestigt via WhatsApp zonder account. De bevestiging slaat tijd, browser en IP op en blijft onveranderlijk in de database.",
        "Innen: het scherm toont wie hoeveel dagen schuldig is, maakt een kant-en-klaar WhatsApp-bericht met Pix Copia e Cola en een QR-code (BR Code met CRC16, in het project zelf geschreven) en accepteert volledige of gedeeltelijke betaling. Er is ook een wekelijkse afrekening met tweetalige bon, een calculator voor een eerlijke stukprijs, data-export volgens de LGPD en het verwijderen van het account.",
        "De app is offline first: acties gaan naar een idempotente wachtrij in IndexedDB en synchroniseren zodra het bereik terug is, met service worker en installatie als PWA. Hij is multi-tenant, met isolatie per atelier getest tegen een echte Postgres.",
        "Abonnementen lopen via AbacatePay, met een webhook gevalideerd met HMAC-SHA256. De interface volgt WCAG 2.2 AA, met grote aanraakvlakken en ingebouwde SeeB, en het project heeft tests met Vitest, property-tests met fast-check en toegankelijkheidstests met Playwright en axe.",
        "Het is mijn eigen product, van het idee tot de specificatie, het ontwerp en de code. Het zit in de pre-launch.",
      ],
    },
    gatelite: {
      summary:
        "De aarde van vandaag, van boven gezien: kies een plek en bekijk het satellietbeeld van de dag, welke satellieten erover vlogen, hoe hij sinds 2000 veranderd is en wat er nu in de buurt gebeurt. Alles met open data van NASA, zonder login en zonder database.",
      points: [
        "De naam combineert gato (kat) en satélite (satelliet). De satellietbeelden van NASA zijn open, maar verspreid over technische portalen. Gatélite brengt ze samen op één site, voor iedereen die zijn wijk, zijn stad of de hele planeet van boven wil zien.",
        "Verkennen: een globe met het dagelijkse mozaïek van NASA-satellieten (VIIRS en MODIS), Landsat en Sentinel op 30 m, infrarood, nachtlichten, temperatuur en rook. Als de zoom verder gaat dan het beeld van de dag kan tonen, schakelt de kaart vanzelf naar een laag met hoge resolutie waar je huizen, blokken en het Christusbeeld ziet. De hele weergave zit in de URL.",
        "Het tabblad Weer zet de laatste 14 dagen van de plek naast elkaar en schat de bewolking van elke dag uit de kleur van het beeld, met zonsopgang en zonsondergang. Overvluchten van 14 satellieten in de afgelopen en komende 24 uur worden in de browser berekend, met SGP4 in een Web Worker. Er is ook een timelapse van dezelfde dag van het jaar sinds 2001 en een voor-en-na met een versleepbaar gordijn.",
        "De planeet nu: een wereldkaart met dag en nacht in realtime, stadslichten, de satellietvloot live, actieve natuurverschijnselen (bosbranden, stormen, vulkanen en ijsbergen) en foto's van de EPIC-camera, genomen op 1,5 miljoen km afstand.",
        "Geen account en geen database: de URL bewaart de weergave, het apparaat de opgeslagen plekken en de server cachet alleen de externe API's. Het domein (banen, wolken, zon en verschijnselen) bestaat uit pure regels getest met Vitest. Het is een open source persoonlijk project onder MIT-licentie, zonder officiële band met NASA.",
        "Het is ook expeditie 15 van Gatlas, mijn atlas van wetenswaardigheden, en de repository heeft één commando (verificar) dat typecontrole, tests en de build uitvoert.",
      ],
    },
    "merry-office": {
      summary:
        "Een virtueel 2D-kantoor op een piratenschip, waar ik mijn agents live aan het werk zie: de Claude Code-sessies en de bots van mijn team. Elk personage toont zijn huidige actie in een tekstballon, en de lucht volgt de tijd van São Paulo.",
      points: [
        "Ik gebruik meerdere AI-agents tegelijk en wilde op één scherm zien wie er werkt, wie klaar is en wie mij nodig heeft. Merry Office maakt daar een schip van dat aan de zijkant is opengewerkt, als een poppenhuis: elke bot heeft zijn eigen ruimte, elk Claude Code-project wordt een bootje dat ernaast vaart en elke sessie wordt een bemanningslid daarop.",
        "Elk personage laat in een tekstballon zien wat het doet, met een geanimeerde status: aan het werk, aan het denken, wacht op jou, fout, inactief of klaar. De Claude Code-sessies komen binnen via hooks (PreToolUse, PostToolUse, Notification, Stop en SubagentStop), en de status van externe bots komt binnen via een Cloudflare Worker.",
        "De schakelaar in de hoek wisselt tussen drie weergaven: Schip, Bord en Lijst. Het Bord heeft één kolom per status, van de meest urgente tot de inactieve, en de Lijst is een tabel die sorteert op naam, plek, status of tijd. Beide hebben filters en zoeken op naam, boot of actie.",
        "Wanneer een sessie om toestemming vraagt, verschijnt het verzoek in het paneel met het commando en de knoppen Goedkeuren en Weigeren. Als ik niet antwoord, gaat het verzoek terug naar de terminal van Claude Code. Het paneel van elke sessie toont ook de laatst gebruikte tools, fouten en korte fragmenten van verzoeken en antwoorden.",
        "De toets M opent het logboek, met de samenvatting van de dag: afgeronde taken, Claude-sessies, actieve bots en wie mij nodig heeft. De titel van het tabblad laat zien hoeveel er wachten, en een bel waarschuwt met geluid en een melding wanneer iemand begint te wachten of een fout krijgt. De lucht volgt de tijd van São Paulo, met zonsondergang, sterren en lantaarns die 's nachts branden.",
        "De frontend is React 19 met PixiJS, en de lokale server gebruikt Hono met SSE voor realtime. Alle illustraties zijn in code getekend. Het draait alleen op localhost, zonder telemetrie, en kan met Docker worden gestart. De screenshots komen uit de demomodus, met voorbeeldgegevens. Het is een persoonlijk opensourceproject, met MIT-licentie.",
      ],
    },
    insightdesk: {
      summary:
        "Casestudy van de opleiding, uit het vak Grondbeginselen van projectmanagement: de planning van een digitaal product met generatieve AI dat klantenservicegesprekken leest en de belangrijkste thema's aanwijst, met Lean Canvas, roadmap en risicomatrix.",
      points: [
        "De opdracht was om een product met generatieve AI te plannen, niet te programmeren, voor een klant met duizenden supporttickets, chats en e-mails die de kritieke thema's niet kan prioriteren en geen snelle actieplannen kan maken.",
        "Het voorstel is InsightDesk: elke week stuurt het team de servicegesprekken als CSV en krijgt het de belangrijkste thema's terug, op volgorde van prioriteit, met 3 echte voorbeelden en een voorgestelde actie voor elk thema. De AI stelt voor en de mens beslist.",
        "De planning volgt het beslissingspad van een manager: probleem en waarde in het Lean Canvas, afbakening van de MVP met MoSCoW-prioritering, een roadmap van 3 fasen in 16 weken met beslismomenten, een levenscyclus van ontdekking tot doorontwikkeling en een matrix van project- en AI-risico's, met mitigatie, noodplan en verantwoordelijke.",
        "De centrale beslissing was om de kwaliteit van de AI met echte data te valideren voordat er gebouwd wordt, omdat het grootste risico niet het programmeren is, maar dat de AI niet betrouwbaar genoeg is om het team erop te laten handelen.",
        "De borden zijn gepubliceerd op een GitHub Pages-site, samen met het theoretische document en het MVP-document. Alle cijfers zijn planningsschattingen, geen gemeten resultaten.",
      ],
      alts: [
        "Lean Canvas van InsightDesk, met de productvisie op één pagina",
        "Visuele roadmap van InsightDesk, met 3 fasen in 16 weken",
        "Risicomatrix van InsightDesk, met 6 risico's en 6 verantwoordelijken",
        "Startpagina van InsightDesk, met links naar de borden en documenten",
      ],
    },
    "unicorp": {
      summary:
        "Website van een school voor opleidingen in de gezondheidszorg in São Paulo, met de 29 opleidingen, de stage, ervaringen, vestigingen en de voorinschrijving. Project dat alleen voor studiedoeleinden is ontwikkeld: het is niet de officiële website van Unicorp en had geen commercieel doel. Alle beeldrechten behoren volledig toe aan de school (Unicorp).",
      notice:
        "Project dat alleen voor studiedoeleinden is ontwikkeld. Het is niet de officiële website van Unicorp en had geen commercieel doel. Alle beeldrechten behoren volledig toe aan de school (Unicorp).",
      points: [
        "Dit project is alleen voor studiedoeleinden ontwikkeld. Het is niet de officiële website van Unicorp en had geen commercieel doel. Alle beeldrechten, foto's, het logo en ander beeldmateriaal behoren volledig toe aan de school (Unicorp).",
        "De site stelt de school voor en leidt de bezoeker naar de voorinschrijving. De startpagina opent met de titel Opleidingen in de gezondheidszorg met gegarandeerde stage en de knoppen Voorinschrijving doen en Bekijk de 29 opleidingen, met snelkoppelingen naar het secretariaat via WhatsApp.",
        "In het opleidingengedeelte kun je filteren op soort (technisch, beroepsgericht, postacademisch en volwassenenonderwijs) of zoeken op naam, en elke opleiding heeft een eigen pagina met vorm, vestiging, klassenfoto en de weg naar de voorinschrijving.",
        "Verderop komen de gegarandeerde stage in de zorg, met foto's van de klassen, het gedeelte over de school, ervaringen van leerlingen, de vestigingen in São Paulo, João Pessoa en Rio Branco en de veelgestelde vragen.",
        "De voorinschrijving 2027 heeft een formulier met naam, WhatsApp, e-mail, gewenste opleiding en voorkeur voor dagdeel, dat het bericht maakt waarmee het secretariaat de plek via WhatsApp bevestigt.",
        "Ik heb de site gebouwd met Next.js 16, React 19, TypeScript en Tailwind CSS 4, gepubliceerd op Vercel, met een layout voor mobiel en desktop.",
      ],
    },
    "helena-duarte": {
      summary:
        "Presentatiewebsite van een fictieve lerares Portugees, schrijven, Engels en Latijn, met een geanimeerde mascotte, een dag- en nachtthema en audio in zes talen.",
      points: [
        "Project gemaakt voor academische doeleinden en om te leren. Het is de website van een fictieve privélerares, Profª Helena Duarte, die lesgeeft in Portugees, schrijven, Engels en Latijn.",
        "De pagina heeft een geanimeerde opening waarin de mascotte Cachola een tuin water geeft, een knop om te wisselen tussen dag en nacht, een talengedeelte met uitspraak in audio (Portugees, Engels, Noors, Zweeds, Latijn en Oudgrieks) en correctie van opstellen volgens de vijf competenties van het Enem.",
        "In de footer is de mascotte op een canvas getekend met duizenden haren.",
        "Het contactformulier valideert de gegevens en toont een bevestiging, maar dient alleen als demonstratie en verstuurt geen berichten. De foto's van de lerares zijn illustratief en tonen een fictief persoon.",
      ],
      alts: [
        "Homepagina van Profª Helena Duarte in het dagthema, met een illustratief portret van de lerares en de mascotte Cachola",
        "Homepagina van Profª Helena Duarte in het nachtthema, met een donkere achtergrond en sterren",
        "Talengedeelte, met de uitspraak van hetzelfde woord in zes talen",
        "Opstelgedeelte, met een tekst die is gecorrigeerd volgens de vijf competenties van het Enem",
        "Over-gedeelte, waarin de fictieve lerares wordt voorgesteld",
        "Footer met de mascotte Cachola, op een canvas getekend met duizenden haren",
      ],
    },
    diamond: {
      summary:
        "Studiesite in Webflow voor DIAMOND, een fictief bureau voor design, merk en technologie. Het motto is Wij slijpen ideeën tot merken van hoge waarde. Een academisch project, zonder echte klant.",
      points: [
        "Dit project is alleen voor studiedoeleinden ontwikkeld. DIAMOND is een fictief bureau voor design, merk en technologie, en de site had geen commercieel doel.",
        "De startpagina opent in een donker thema, met de titel Wij slijpen ideeën tot merken van hoge waarde, het menu Diensten, Werk, Over, Blog en Contact en de knop Offerte aanvragen.",
        "De secties tonen wat de studio doet, een selectie van werk, de over-pagina met cijfers en verschillen, het Design-dagboek en het contact met de strook Laten we praten. De popup Vertel ons je idee vraagt naam, telefoon, e-mail en het project.",
        "Er is een eigen 404-pagina, met de melding Pagina niet gevonden en de knop Terug naar home. De voettekst maakt duidelijk dat het een fictief studieproject is.",
        "Ik bouwde de site in Webflow met Webflow CMS, uitgaande van het Nutshell-sjabloon van elemis, aangepast in het donkere thema #12181A met de lettertypen Urbanist en Playfair Display.",
        "Elke nieuwe lead stuurt een e-mailmelding en gaat via een webhook naar Google Apps Script, dat het contact in Google Sheets zet met status Nieuw, notities en herkomst.",
      ],
    },
    "rogue-one": {
      summary:
        "Interactieve Star Wars-site in WordPress voor de toets van het vak GCW aan ETEC Parque Belém. Het thema is Rogue One, van de Rebellie naar de Force, met quiz, 3D-model van R2-D2, personages, tijdlijn, artikelen en soundtrack.",
      points: [
        "Rogue One Project is een thematische Star Wars-site, gebouwd in WordPress voor de toets van het vak GCW aan ETEC Parque Belém. Het idee is design, multimedia-inhoud en fandom samen te brengen in een ervaring voor wie verder wil kijken dan het oppervlak van de Force.",
        "De startpagina opent met de oproep Verken het Star Wars-universum, over een collage van de saga, en de speler van de soundtrack Battle of the Heroes staat in de hoek.",
        "In Over ons verschijnt het 3D-model van R2-D2. De sectie Stemmen van de Melkweg stelt Anakin Skywalker, Luke Skywalker, Cassian Andor en Ahsoka Tano voor.",
        "De pagina Universum brengt de galactische tijdlijn, te beginnen bij Star Wars: Avonturen van de Jonge Jedi. De Quiz vraagt naar planeten, Jedi-meesters en de serie Andor.",
        "De Holocron verzamelt artikelen zoals Tales of the Empire en het verhaal van Ahsoka Tano. Het menu leidt ook naar Quiz, Universum, Holocron en Contact.",
      ],
    },
    "fireflies-of-hope": {
      summary:
        "Academische blog gemaakt aan ETEC Parque Belém, de eerste ervaring met WordPress. Een gastvrije ruimte voor echte verhalen over het overwinnen van depressie en emotionele moeilijkheden, met het motto Paden verlichten, hoop delen.",
      points: [
        "The Fireflies of Hope ontstond aan ETEC Parque Belém als eerste praktische ervaring met WordPress. De site is een veilige ruimte voor verhalen van overwinning, reflectie en emotionele steun.",
        "De startpagina opent met de titel Paden verlichten, hoop delen en een illustratie van vuurvliegjes bij schemering. Het menu leidt naar Verhalen, Materialen, Over en Contact.",
        "Het verhalengebied toont teksten zoals De Kracht van Veerkracht, Zee van Gedachten en Opnieuw Beginnen, met helder lezen en kaarten in twee kolommen.",
        "Elk verhaal opent een eigen pagina, met omslagbeeld en de lopende tekst. De pagina Over vertelt de geschiedenis en het doel van het project.",
        "De sectie Een Bron van Hoop vat het platform samen: verhalen delen en lezen, verbinden met wie de reis begrijpt en bronnen vinden voor mentale gezondheid. De focus lag op gastvrije navigatie, selectie van verhalen en steunmateriaal.",
      ],
    },
    gatoterra: {
      summary:
        "Een onafhankelijk milieuobservatorium voor Brazilië: de brandhaarden van nu, ontbossingsmeldingen, de rook die jouw gemeente bereikt en het geheugen van het bos, met open data en de bron van elk getal in beeld, begeleid door een wachterskat. Geen account, geen dataserver en geen tracking.",
      points: [
        "Gegevens over vuur, ontbossing, lucht en biodiversiteit in Brazilië zijn openbaar, maar zitten in technische portalen van INPE, IBGE en NASA. Gatoterra maakt er ervaringen van die iedereen begrijpt, zonder de nauwkeurigheid van de makers te verliezen: elk getal toont bron, periode, eenheid en wat het niet zegt.",
        "Er zijn 18 ervaringen in vijf domeinen. Monitor: Terra em Chamas, met de brandhaarden van de afgelopen uren, Para Onde Vai a Fumaça?, een vuurpanorama, DETER-meldingen en de brandgeschiedenis sinds 2003. Geheugen: O Que Já Foi Verde, Relógio da Floresta, Memória da Terra, met PRODES per bioom, deelstaat en gemeente, en het Arquivo de Cicatrizes. Gebieden: de zes biomen, Meu Território, A Dimensão da Perda en Água que permanece. Leven: Habitantes Esquecidos, A Natureza Resiste en versnipperde bossen. En Wetenschap, met methodologie, bronnen, een woordenlijst en een datalab in CSV en JSON.",
        "Er geldt een wetenschappelijk contract dat geen scherm breekt: geen data is geen nul, een brandhaard is geen bosbrand, een melding is geen jaarcijfer, een bioom is niet Amazônia Legal en schattingen krijgen een schattingslabel. Elke ervaring heeft bron, periode, methode, foutstatus en een toegankelijk alternatief.",
        "De site is statisch (Next.js 16-export): verzoeken gaan vanuit de browser rechtstreeks naar INPE (Queimadas en TerraBrasilis), IBGE, Open-Meteo, NASA en GBIF, en lange historische reeksen worden met een script geaggregeerd en als JSON gepubliceerd. De kaarten gebruiken d3-geo, met Brazilië, de deelstaten en biomen vooraf geprojecteerd in SVG. Geen account, dataserver, advertenties of tracking, en de site vraagt nooit om je locatie.",
        "Het ontwerp is een bos dat opengaat: de homepage begint met een stil landschap in de mist en tijdens het scrollen groeit een venster van levend bos tot het het scherm vult. De inhoud staat op papieren vellen in een nachtgroen kader, en de footer heeft een gestippelde bergketen met bewegende mist en de wachterskat erop, hetzelfde silhouet als Gatlas en Gatélite, met een spruit op zijn kop.",
        "Het maakt de Gatolab-trilogie compleet: Gatélite observeert, Gatlas ontdekt en Gatoterra bewaart. Het toegankelijkheidspaneel SeeB, mijn andere project, is ingebouwd, de code gebruikt strikte TypeScript met tests via node --test, en het is een persoonlijk open source-project met MIT-licentie.",
      ],
    },
    cresce: {
      summary: "Beheer-SaaS voor micro- en kleine bedrijven. Ik herschreef het product in Next.js 16 en verhuisde de infrastructuur naar Neon en Vercel.",
      points: [
        "De SaaS van Cresce+ ordent voorraad, verkoop, taken en team van micro- en kleine bedrijven. De vorige versie was verspreid over Azure, Railway en Hostinger, duur in onderhoud en moeilijk door te ontwikkelen.",
        "Ik herschreef de applicatie in full stack Next.js 16 met App Router en Tailwind CSS, met authenticatie en betalingen via Mercado Pago.",
        "Ik verhuisde de database naar Neon PostgreSQL en de applicatie naar Vercel, en centraliseerde het domein.",
        "Ik maakte ook de bedrijfswebsite van het adviesbureau, die een eigen kaart heeft.",
      ],
    },
    xerox: {
      summary: "Productiesysteem voor kopieerwinkels dat papieren kassabonnen en spreadsheets verving door digitale invoer, automatische voorraad en rapporten in Excel en PDF.",
      points: [
        "In veel kopieerwinkels wordt elke opdracht op een papiertje geschreven en aan het eind van de dag in een spreadsheet opgeteld. Dat leidt tot fouten, verloren geschiedenis en geen voorraadbeheer. Xerox Manager vervangt dit door een eenvoudig, traceerbaar realtime systeem.",
        "De medewerker typt de productcode en naam en prijs vullen zichzelf in. Hij past aantal en prijs aan, bevestigt, en de voorraad daalt automatisch. Bewerken en verwijderen kan alleen op dezelfde dag.",
        "De beheerder beheert medewerkers, producten en voorraad, met een waarschuwing bij lage voorraad en handmatige correctie, en haalt rapporten per periode op met productie per medewerker en voorraadverbruik, geëxporteerd naar Excel met drie tabbladen en naar PDF.",
        "Beveiliging kreeg zorgvuldige aandacht: wachtwoorden met bcrypt, JWT-sessies in een httpOnly-cookie met een intrekbare sessietabel, rechtencontrole in elke Server Action en filters gevalideerd met Zod.",
        "Het is een demoversie die dezelfde logica volgt als het systeem in productie. Ik bouwde alles, van de database tot de interface, met SeeB geïntegreerd.",
      ],
    },
    somnus: {
      summary: "App om slaapuren bij te houden en patronen te zien: gemiddelde, beste en slechtste nacht en voortgangsgrafieken, met accounts per gebruiker en ingebouwde toegankelijkheid.",
      points: [
        "Wie beter wil slapen, heeft eenvoudige, consistente gegevens nodig, geen apps vol ongebruikte functies. Somnus doet één ding goed: geslapen uren vastleggen en analyseren.",
        "De flow is direct: inloggen, de nacht vastleggen en de analyse zien. Het dashboard toont gemiddelde slaap, beste en slechtste nacht, de volledige geschiedenis en voortgangsgrafieken.",
        "Authenticatie loopt via Clerk, en iedereen ziet alleen zijn eigen gegevens. De back-end draait op Next.js Server Actions, van begin tot eind getypeerd met Prisma en PostgreSQL op Neon.",
        "Toegankelijkheid was vanaf het begin een eis, met SeeB geïntegreerd. Ik bouwde het project alleen, van de database tot de deploy op Vercel.",
      ],
    },
    bicus: {
      summary: "App voor lokale diensten, producten, verhuur en winkels, met kaart, chat en uitgelichte advertenties betaald via Pix, kaart of boleto. In de App Store, Google Play en op het web.",
      points: [
        "Bicus brengt de diensten, producten, verhuur en winkels van de stad samen in één app, met zoeken op afstand en geverifieerde verkopers.",
        "De app toont advertenties op een kaart, met locatiekeuze en adres zoeken, en heeft een chat in de app om direct met de verkoper af te spreken.",
        "Verkopers kunnen een advertentie uitlichten. De betaling loopt via Mercado Pago, met Pix, kaart of boleto, en het uitlichten gaat na bevestiging vanzelf aan. De app ontvangt of bewaart geen kaartgegevens.",
        "Eén Expo- en React Native-codebase levert de iOS- en Android-apps en de webversie. Het productidee kwam van de klant. Prototype, product, full stack ontwikkeling en infrastructuur waren van mij.",
      ],
    },
    apertou: {
      summary: "Marktplaats waarmee fysieke winkels via de telefoon verkopen, met app, winkelpaneel en beheerpaneel. Pix of kaart, automatische verdeling per winkel en bestellingen om eerst te passen.",
      points: [
        "Buurtwinkels lopen omzet mis omdat ze niet op de telefoon van de klant staan, en een eigen webshop is duur. Apertou Comprou zet deze winkels op een lokale marktplaats, met thuisbezorging of afhalen in de winkel.",
        "Klanten kopen via de app of de website, praten met de winkel in de chat en kunnen artikelen laten komen om te passen voordat ze betalen, met een pasbestelling. Betalen kan met Pix of kaart.",
        "Elke winkel heeft een ontvangersrekening bij Pagar.me, en het bedrag van elke verkoop wordt automatisch verdeeld en naar de bankrekening van de winkelier overgemaakt. Het paneel begeleidt het invullen van de bankgegevens en houdt de winkel offline tot alles compleet is.",
        "Het product heeft drie delen: de klantapp, het winkelpaneel en het beheer van de marktplaats, met grafieken. Het idee kwam van de klant. Ik deed het prototype, het product, de full stack ontwikkeling en de infrastructuur.",
      ],
    },
    junto: {
      summary: "App en website om open hardloopsessies in de buurt te vinden, gemaakt door echte mensen. Je ziet wie er gaat, bevestigt je komst en maakt je eigen loop. Op het web, Google Play en de App Store.",
      points: [
        "Alleen hardlopen ontmoedigt, en afspreken in een groepschat lukt niet altijd. Junto toont open loopjes in de buurt, gemaakt door echte mensen. De belofte van het product: vind iemand, loop samen.",
        "Je ziet wie er gaat, bevestigt je komst, doet mee aan de chat van de loop, checkt in op het verzamelpunt en maakt je eigen loop met plek, dag en tempo. Loopjes verschijnen per wijk en tijd, met een filter voor loopjes alleen voor vrouwen. De app is gratis, zonder kaart.",
        "De pagina behandelt de veiligheid van de afspraak: geverifieerde identiteit, een open lijst van wie er komt, live meekijken met een vertrouwenspersoon, automatisch uitchecken en een noodknop. Loopgroepen en trainingsteams hebben een pagina, een agenda en open loopjes. De bèta is open in Rio de Janeiro.",
        "In de App Store en Google Play heet de app \"junto: companhia para correr\". Het productidee kwam van de klant. Prototype, product, full stack ontwikkeling en infrastructuur waren mijn werk.",
      ],
    },
    voxx: {
      summary: "Website van Agência Voxx, een digitaal marketingbureau in Itapetininga, met animaties in Framer Motion en een contactformulier dat e-mail verstuurt.",
      points: [
        "Het bureau had een site nodig die zijn werk liet zien met dezelfde visuele kwaliteit die het aan klanten levert, zonder zwaar te zijn op de telefoon.",
        "De pagina presenteert planning, social media, visuele identiteit en betaald verkeer, met in- en scrollanimaties gemaakt in Framer Motion.",
        "Ik bouwde hem in Next.js 16 met App Router, Tailwind CSS en Google-lettertypen (Besley en DM Sans). Het formulier verstuurt e-mail via Resend met Nodemailer, en Google Analytics komt binnen via @next/third-parties.",
      ],
    },
    jotape: {
      summary: "Webshop voor originele horloges, gemaakt als freelanceopdracht: catalogus per merk, zoeken, afrekenen met Pix of kaart via Mercado Pago, ordertracking en WhatsApp.",
      points: [
        "Een winkel in originele horloges die een eigen webshop nodig had, waar klanten zelf kopen, op elk moment.",
        "De catalogus is per merk geordend, met zoeken, productpagina's en een winkelwagen. Betalen gebeurt op de site zelf, met Pix of creditcard, verwerkt door Mercado Pago.",
        "Klanten volgen hun bestelling op de site en praten met de winkel via WhatsApp. De winkel kan ook als app op de telefoon worden geïnstalleerd. Het idee voor de winkel kwam van mij, en de rest deed ik ook: prototype, product, full stack ontwikkeling en infrastructuur.",
      ],
    },
    econverse: {
      summary:
        "Technische test uit een sollicitatieprocedure voor een front-endontwikkelaar: een productetalage van Econverse die een externe API gebruikt, met categorietabs, carrousel en detailvenster met aantalknoppen.",
      points: [
        "De test vroeg om een etalage die trouw blijft aan de lay-out van Econverse en de producten uit een externe API haalt. Ik heb hem gebouwd in React met TypeScript en Vite, met styling in Sass.",
        "De producten komen via Axios uit de API, en het antwoord wordt met Zod gevalideerd voordat het op het scherm komt. TanStack Query verzorgt de verzoeken en bewaart de data 5 minuten in de cache.",
        "De etalage \"Produtos relacionados\" heeft categorietabs en een carrousel. Een klik op een product opent een venster met foto, prijs, beschrijving, aantalknoppen en de koopknop.",
        "De lay-out is responsief en de pagina let op toegankelijkheid, met ARIA, toetsenbordnavigatie en semantische HTML.",
      ],
      alts: [
        "Startpagina van de Econverse-etalage, met de Black Friday-banner en de categorieën",
        "Etalage met gerelateerde producten, met telefoonkaarten, prijzen en termijnen",
        "Venster met productdetails, aantalknoppen en koopknop",
      ],
    },
    seeb: {
      summary: "Open source toegankelijkheidswidget en -extensie, gemaakt in mijn afstudeerproject. Met één regel script krijgt elke site contrast, kleurenblindheidsfilters, een voorleesfunctie en meer, zonder gegevens te verzamelen.",
      points: [
        "Veel mensen met slechtziendheid, kleurenblindheid of ADHD lopen tegen drempels aan bij het lezen op het web, en de meeste sites bieden geen enkele aanpassing. SeeB begon als gratis Chromium-extensie en werd ook een widget die elke site met één regel kan insluiten.",
        "Het paneel bundelt filters voor protanopie, deuteranopie, tritanopie en monochroom, hoog contrast, kleuren omkeren en donkere modus, grotere tekst, spatiëring, vette tekst, onderstreepte en gemarkeerde links, een leesliniaal en leesfocuslijn, helderheid en verzadiging, afbeeldingen verbergen, animaties stoppen, toetsenbordfocus markeren, een grote cursor en een voorleesfunctie met keuze van stem en snelheid.",
        "De widget wordt via een CDN op Cloudflare Pages geleverd, dus elke verbetering bereikt bestaande gebruikers meteen. De openbare documentatie laat zien hoe je hem integreert in puur HTML, Vite, Vue, Angular en Next.js met App Router, inclusief de SSR- en hydratiedetails die ik zelf oploste bij het insluiten in Next.js-projecten.",
        "De extensie gebruikt Manifest V3, vraagt alleen de rechten storage en activeTab en staat in de Chrome Web Store. Er wordt niets verzameld: voorkeuren blijven in de browser.",
        "Vandaag zit SeeB in mijn projecten, zoals Carretel, Xerox Manager, Somnus, Giz, Velory, het Excel-dashboard, Agência Voxx en de bedrijfswebsite van Cresce+ Futuro. Ik deed het technische deel van het afstudeerproject aan ETEC Parque Belém en onderhoud het nog steeds als open project op GitHub.",
      ],
    },
    "domlayers-3d": {
      summary:
        "Extensie voor Chrome en Firefox die elke pagina als 3D-lagen opent, z-index-problemen vindt, uitlegt waarom een element achter een ander ligt en de CSS-oplossing direct op de pagina test.",
      points: [
        "Je zet z-index: 9999 en het element ligt nog steeds achteraan. DOMLayers 3D is gemaakt om precies dat op te lossen: het opent de pagina als een stapel 3D-lagen en laat zien wat wat bedekt.",
        "De extensie vindt de fouten zelf, zoals een z-index die in een box vastzit, een z-index zonder effect en een menu dat door overflow wordt afgesneden, en legt elke fout in één zin uit, bijvoorbeeld: \"de z-index 9999 van #period-menu geldt alleen binnen #toolbar\".",
        "Ze stelt de CSS voor de oplossing voor en test die op de pagina: ze past hem toe, maakt een nieuwe schermafbeelding, controleert of het werkte en laat je de CSS kopiëren of ongedaan maken. Ze waarschuwt ook voor bijwerkingen en zegt wat er nog meer van plek zou veranderen.",
        "In 3D kun je draaien, inzoomen, van boven of van opzij kijken en filteren op stapelcontext, met sneltoetsen. Bij het sluiten verdwijnt de extensie zonder sporen achter te laten.",
        "Gebouwd met TypeScript, Three.js en WebExtensions, met WXT, en met tests in Vitest en Playwright. Ze draait 100% lokaal: geen netwerkverzoeken, en de schermafbeelding van het tabblad wordt bij het sluiten weggegooid. Het is open source onder de MIT-licentie en heeft een eigen site met een demo die je zonder installatie kunt proberen.",
      ],
      alts: [
        "Site van DOMLayers 3D, met de titel \"Je z-index werkt niet. Zie waarom.\"",
        "Demo van DOMLayers 3D met de pagina geopend in lagen en de lijst met 4 gevonden problemen",
        "Z-index-probleem uitgelegd in het zijpaneel, met de CSS van de voorgestelde oplossing",
        "Oplossing in test: het menu ligt nu voor de kaarten en de CSS kan worden gekopieerd",
        "Zijaanzicht van de lagen na de geteste oplossing",
      ],
    },
    giz: {
      title: "GIZ, AI-assistent",
      summary: "AI-agent die een korte briefing krijgt en de teksten voor WhatsApp, Instagram en e-mail schrijft. Hij beschermt persoonsgegevens voordat hij het model aanroept en publiceert alleen met menselijke goedkeuring.",
      points: [
        "Project voor de challenge \"Seu Primeiro Agente de IA\" (Je eerste AI-agent). Giz is een fictieve sportschoolketen waar het team tijd verliest met aankondigingen en campagnes voor elk kanaal.",
        "De agent werkt in vier stappen. Eerst maskeert de server CPF (Braziliaans fiscaal nummer), telefoon, e-mail en kaartnummers voordat er iets naar het model gaat. Daarna begrijpt hij het verzoek, schrijft en controleert hij. Tot slot leest, bewerkt en keurt een mens goed. Niets wordt vanzelf gepubliceerd.",
        "De modelstappen gebruiken persona, meta-prompting, few-shot en verificatie via vragen, met JSON-uitvoer om stappen te koppelen en een andere temperatuur per taak (0,2 voor triage en review, 0,8 voor schrijven).",
        "De tekst van de medewerker komt afgebakend binnen en wordt als data behandeld, om prompt injection te voorkomen. De merkgids verbiedt het beloven van fysieke resultaten, het geven van gezondheidsadvies en het verzinnen van informatie.",
        "De back-end bestaat uit Node.js serverless functies op Vercel, met NDJSON-streaming. De front-end is HTML, CSS en JavaScript-modules, zonder framework. Het model is Gemini 3.5 Flash-Lite, met gemini-flash-lite-latest als terugval.",
      ],
    },
    profundo: {
      summary:
        "Mijn site die een gewone foto omzet in een interactieve 3D-scène. De AI schat de diepte in de browser zelf, en je bekijkt de foto in de modi Parallax, Relevo, Pontos en Mapa. De foto blijft op het apparaat.",
      points: [
        "Profundo is mijn project: een statische site die een foto neemt en een 3D-scène bouwt die je kunt draaien, belichten en vervagen. Hij staat live op imgprofundo.vercel.app, met de code open op GitHub onder de MIT-licentie.",
        "De diepte komt van het model Depth Anything V2 Small, dat in de browser draait, op de GPU via WebGPU of op de processor via WebAssembly. Als je om een uitsnede vraagt, scheiden ORMBG of MODNet het onderwerp. De kaart wordt vergroot langs de randen van de foto, en wat achter het object verborgen zat wordt gevuld met een achtergrond die expres wazig is.",
        "Er zijn vier manieren om dezelfde foto te bekijken: Parallax volgt je blik, Relevo laat je eromheen lopen, Pontos zet elke pixel los in de ruimte en Mapa toont wat de AI ziet, met dichterbij lichter en verder weg donkerder.",
        "Je kunt het scherpstelpunt kiezen, het licht verslepen, een titel in de scène schrijven, het onderwerp uitsnijden en PNG, video, GLB of de dieptekaart exporteren. Een logo of transparante PNG wordt een massief stuk vanuit de eigen omtrek, zonder langs de AI te gaan.",
        "Er is geen backend, account, cookie of analytics. De foto verlaat het apparaat nooit. Het model downloadt één keer, 27 tot 50 MB afhankelijk van de videokaart, blijft in de cache en werkt daarna offline. Gemaakt met TypeScript, Vite, Three.js en GLSL-shaders.",
      ],
    },
    "neon-pulse": {
      summary:
        "Ritme-survival direct in de browser. Je valt aan en wijkt uit op de beat om de punten te vermenigvuldigen, terwijl de soundtrack ter plekke wordt gemaakt en de vijanden op de maat binnenkomen. Een potje duurt drie minuten en heeft onderweg een baas.",
      points: [
        "Neon Pulse is een ritmisch survivalspel voor de browser, zonder account. Het idee is simpel en verslavend: de beat raken levert meer op dan alleen overleven.",
        "Je beweegt met WASD, de pijltjes of de muis, vuurt de puls af met spatie of een klik, en doet een dash met Shift of de rechtermuisknop. De beat raken laat de golf ontploffen en geeft de melding PERFECT.",
        "Er zijn vier banen, elk met een eigen tempo, regel en baas: Boate, op 122 BPM, op de klassieke vloer; Patins, op 112 BPM, op ijs, waar jij en de vijanden glijden; Cratera, op 130 BPM, met tegels die opwarmen en op de beat barsten; en Vinil, op 126 BPM, die draait en iedereen meeneemt. De bazen zijn Metrônomo, Globo, Paredão en Cassete.",
        "Vier robots om uit te kiezen: Bipe, evenwichtig en met vijf levens; Bumbo, traag en met de grootste golf; Faísca, heel snel en kwetsbaar; en Vitrola, die al begint met draaiende schijven. Elke baan heeft eigen muziek en een eigen ranglijst.",
        "Gemaakt met PixiJS 8 en Web Audio, gebundeld met Vite. Beeld en geluid worden in code gegenereerd, en de muziek komt uit oscillatoren, zonder audiobestanden. Records en voortgang blijven op het apparaat zelf bewaard.",
      ],
      alts: [
        "Startscherm van Neon Pulse, met de keuze van baan en robot en de robot Bipe",
        "Potje op level 1, met twee meldingen PERFECT! na een treffer op de beat",
        "Pulsgolf die vijanden op de beat raakt, boven de oplichtende tegels van de baan",
        "Dash met een blauw spoor over een baan vol vijanden",
        "Arena omringd door vijanden, met timingmeldingen en de rand van de baan",
      ],
    },
    "voo-de-papel": {
      summary:
        "Een papieren vliegtuigje tussen zestien zwevende eilanden bij zonsondergang. In de vrije vlucht is er geen klok, alleen eilanden om in het paspoort te stempelen. In de zes circuits geeft elke ring waar je doorheen vliegt seconden terug.",
      points: [
        "Voo de Papel is een 3D-vliegspel in de browser, met een papieren uitstraling en low-poly eilanden. Voor het opstijgen kies je de modus en de vouw van het vliegtuig.",
        "In de vrije vlucht is er geen klok: het paspoort houdt de bezochte eilanden bij, van 0 tot 16. In de zes circuits, zoals Ronda das Ilhas, Laço do Vento en Pico e Abismo, houdt het in volgorde door de ringen vliegen de tijd gaande.",
        "Drie circuits hebben eigen weer: Correio Noturno strooit lantaarns om te verzamelen, Aviso de Chuva blaast windvlagen van opzij, en Encomenda Gelada zet vliegers in de weg.",
        "Er zijn vier vouwen, elk met een eigen vlucht: Clássico, evenwichtig; Flecha; Planador; en Andorinha. Je stuurt met de muis, WASD of de pijltjes, en de blaas, met spatie of een klik, versnelt het vliegtuig.",
        "Gemaakt met Three.js en gebundeld met Vite. De geometrie van de eilanden, het beeld en het geluid worden in code gegenereerd, in ongeveer 40 draw calls. Records en voortgang blijven op het apparaat zelf bewaard.",
      ],
      alts: [
        "Startscherm van Voo de Papel, in de vorm van een envelop, met de vrije vlucht, de zes circuits en de vier vliegtuigen",
        "Ronda das Ilhas, met het papieren vliegtuigje voor de ringen tussen de zwevende eilanden",
        "Papieren vliegtuigje vliegt door een grote ring tussen de eilanden, met ballonnen in de lucht",
        "Vlucht tussen de eilanden bij zonsondergang, met het spoor van het vliegtuig en de volgende ring vooruit",
        "Vliegtuig zweeft tussen eilanden met bergen en bomen, met 30 punten en de tweede ring van het circuit",
      ],
    },
    "alquimia-de-bolso": {
      summary:
        "Een pixel-art zandbak met 27 elementen die vallen, branden, bevriezen, uitlopen, ontploffen en met elkaar reageren. Er zijn 14 kaarten om te rommelen, 16 uitdagingen en een schrift met 28 reacties om te ontdekken.",
      points: [
        "Alquimia de Bolso is een elementensimulatie in de browser. Je giet materialen op de werkbank en kijkt wat er gebeurt als ze elkaar raken.",
        "Het palet heeft zand, water, vuur, lava, ijs, buskruit, zuur, plant, metaal, olie, vuurpijl en meer. De gereedschappen penseel, lijn, blok en emmer helpen de scène op te bouwen, met ongedaan maken, pauze, één stap vooruit, snelheid, wind en het omdraaien van de werkbank.",
        "De 14 kaarten veranderen het decor, van Vulcão tampado en Ilha do tesouro tot Noite de festa en Bolo de aniversário. De 16 uitdagingen vragen doelen zoals Chuva no copo, Jardim vertical en Destilaria.",
        "Het schrift noteert de ontdekte reacties, zoals water en lava die steen en stoom worden, of kwik en lava die goud worden. Wat nog niet gezien is, blijft gemarkeerd als nog niet waargenomen.",
        "Gemaakt met Canvas 2D en een cellulaire automaat in een Uint8Array, zonder bibliotheken, gebundeld met Vite. Beeld en geluid worden in code gegenereerd. De voortgang blijft op het apparaat zelf bewaard.",
      ],
      alts: [
        "Startwerkbank van Alquimia de Bolso, met het elementenpalet, een lavavulkaan en een put",
        "Vuurpijlen die ontploffen op de kaart Noite de festa, met de nieuwe reactie van vuur en olie",
        "Lava die over Ilha do tesouro stroomt, met de nieuwe reactie van zand en lava die glas worden",
        "Kaartenscherm, met de 14 decors om uit te kiezen",
        "Reactieschrift, met 7 van de 28 reacties genoteerd",
        "Uitdagingenscherm, met de 16 uitdagingen en hun sterren",
      ],
    },
    "turno-zero": {
      summary:
        "Dagelijkse puzzel op een paneel van 5×5. Elke zet schuift alle stukken tegelijk, en de straal moet het stopcontact bereiken voordat de beurten op zijn.",
      points: [
        "Turno Zero is een lichtpuzzel op een ruimtestation, met een astronautenkat die slaapt tot het licht terugkomt. Het doel is de straal binnen de beurtenlimiet naar het stopcontact te leiden.",
        "De spiegel buigt de straal 90°, de batterij moet door de straal worden gekruist, de schakelaar gaat elke beurt aan en uit, en de wand blokkeert alles. Bij elke zet schuiven alle stukken samen tot ze ergens tegenaan komen.",
        "De dagelijkse modus brengt één uitdaging per dag. De oneindige modus gaat door vijf sectoren van het station: Base Lunar, Estufa, Mina de Gelo, Duna Vermelha en Parque Orbital.",
        "Elke sector brengt iets nieuws, zoals het windmolentje dat elke beurt draait, het vastgeschroefde prisma en het paar portalen. Elke gehaalde fase levert een wapen in het album op, en tikken op het wapen speelt de fase opnieuw.",
        "Gemaakt met Canvas 2D, zonder bibliotheken, gebundeld met Vite. De regels, de generator en de oplosser staan los van het scherm, en elke gegenereerde fase wordt opgelost voordat hij verschijnt. Er is ongedaan maken, opnieuw doen, herstarten en een hint.",
      ],
      alts: [
        "Opening van Turno Zero, met de regels van de spiegel, de batterij, de schakelaar en de wand",
        "Dagelijkse beurt op Base Lunar, met de straal die door twee spiegels naar het stopcontact wordt gebogen",
        "Straal die het paneel kruist na een zet die de stukken verschoof",
        "Paneel met spiegels en wanden, met de straal die omhoog gaat tot de rand",
        "Oneindige modus, opwarmfase 1 op Base Lunar",
      ],
    },
    "traco-firme": {
      summary:
        "Je hebt drie seconden om uit de vrije hand het ontbrekende stuk van elk bouwwerk te tekenen. Daarna beslist de natuurkunde of de tekening deugt.",
      points: [
        "Traço Firme is een teken- en natuurkundespel in de browser. Vijf bouwwerken wachten op het ontbrekende stuk, en de volledige inspectie gaat langs allemaal en sluit af met een gemiddelde.",
        "Bij Roda moet de eierenkar aankomen zonder iets te breken. Bij Ponte brengt de vrachtwagen een piano naar de overkant. Bij Contrapeso moet je de capibara, het aambeeld of de koelkast in evenwicht houden.",
        "Bij Telhado gaat het hagelen en slaapt de capibara. Bij Tobogã draagt de capibara een zwemband en ligt het zwembad beneden.",
        "Aan het eind van elke proef komt er een rapport met het cijfer en de criteria, zoals de overdekte overspanning en de hagel die bovenop is tegengehouden, met de optie om opnieuw te tekenen of de kaart te downloaden.",
        "Gemaakt met Canvas 2D en Matter.js, gebundeld met Vite. De natuurkunde van de vijf proeven en de berekening van het cijfer staan los van het scherm, en beeld en geluid worden in code gegenereerd.",
      ],
      alts: [
        "Startscherm van Traço Firme, met de vijf bouwwerken: Roda, Ponte, Contrapeso, Telhado en Tobogã",
        "Vrachtwagen met de piano rijdt over de getekende brug boven de rivier",
        "Hagel valt op het getekende dak, met de capibara die eronder slaapt",
        "Capibara met zwemband glijdt van de getekende glijbaan naar het zwembad",
        "Eierenkar rijdt op de getekende wielen",
        "Rapport van de dakproef, met cijfer 75,0% en de overdekte overspanning",
      ],
    },
    "steal-a-boo": {
      summary: "Sociale simulator voor Roblox op een nachtelijke kermis, voor maximaal 8 spelers: vang Boos, bouw je basis, verdien Cash, besteel je vrienden en verdedig wat van jou is. Gemaakt met AI, voor de lol.",
      points: [
        "Een persoonlijk experiment om Roblox-gameontwikkeling te leren met een professionele workflow, met AI als ondersteuning.",
        "Je vangt Boos in 7 zeldzaamheden en zet ze in je basis om Cash per seconde te verdienen. Je traint snelheid en werpkracht en bouwt tot 6 verdiepingen.",
        "Je kunt bases met een open poort bestelen en je verdedigen met komische schrikmomenten. Er is Rebirth, een dagelijkse kist en een ranglijst. De schrikmomenten zijn licht, voor alle leeftijden.",
        "De code leeft buiten Studio, in Luau met versiebeheer in Git, gesynchroniseerd met Rojo, pakketten via Wally en spelergegevens opgeslagen met ProfileStore.",
      ],
    },
    "67-noites": {
      summary: "Coöperatieve survival voor 1 tot 5 spelers in een terreiro (gebedsplaats van de umbanda) diep in het bos: houd de ketel brandend en overleef 67 nachten tot de confrontatie met Zé Pilintra. Gemaakt met AI, voor de lol.",
      notice:
        "Deze game is fictie, gemaakt met volledig respect voor de umbanda en de Afro-Braziliaanse cultuur, zonder de bedoeling te beledigen. De entiteiten verschijnen als wachters die de speler op de proef stellen, en de game geeft geen echte rituelen, gezangen of gebeden weer. De humor zit in de situaties van de game, nooit in de religie.",
      points: [
        "Een persoonlijk coöperatief survival-experiment op Roblox, gemaakt met hulp van AI en met volledig respect voor de umbanda en de Afro-Braziliaanse cultuur.",
        "Elke nacht verdedigt de groep de ketel tegen invasies en ontmoet vier entiteiten, die verschijnen als wachters die de speler op de proef stellen. Het gevecht is eenvoudig, met combo's, ontwijken en pareren.",
        "De kaart heeft biomen zoals de terreiro, de steengroeve en de hut in het bos.",
        "De code is Luau met versiebeheer via Rojo en Wally, gegevens opgeslagen met ProfileStore, linting met Selene, opmaak met StyLua en scripts met Lune. De README noemt 646 balanstests.",
      ],
    },
    offscope: {
      summary: "Online first-person shooter voor Roblox gericht op no-scopes: één sniper, één mes, drie maps, ranked met ELO en een server die elk schot valideert. Gemaakt met AI, voor de lol.",
      notice: "Mild, 16+, licht geweld, geen bloed",
      points: [
        "Een persoonlijk project om netcode en competitieve games te leren, gemaakt met hulp van AI (Claude Code).",
        "Modi Duel 1v1 en Duo's 2v2, casual en ranked met ELO, plus Teams 4v4 en Ieder voor zich met 8 spelers. Na een wedstrijd kiest een stemming van 20 seconden de volgende map.",
        "De server beslist over elk schot. De client stuurt de intentie met een deterministische seed, en de server reconstrueert de richting, spoelt de hitboxes terug in de tijd (lagcompensatie op 30 Hz, tot 0,45 s) en bevestigt de treffer. Het mes doodt met één steek van achteren.",
        "Drie maps volledig in code gebouwd, met echt terrein via WriteVoxels: Cais 09, een haven bij dageraad, Avenida 11, de binnenstad 's nachts, en Posto 47, in de bergen. Het wapen, de armen en het mes zijn opgebouwd uit Parts en in code geanimeerd, en de 22 geluiden en de texturen worden ook in de repository gegenereerd.",
        "Cosmetics zijn puur visueel, zonder lootboxen en zonder pay-to-win, met een dagelijkse winkel die op elke server gelijk is en aankopen die pas na het opslaan in ProfileStore bevestigd worden. De README telt 13,5k regels Luau, en de CI draait bij elke push rojo build, typecontrole met luau-lsp en Selene.",
      ],
    },
    mapinion: {
      summary: "Mobiele app om plekken te ontdekken en aan te raden, met foto, een beoordeling van 1 tot 5 en een opmerking, en een feed met de aanraders van anderen. Ik bouwde de app en de API.",
      points: [
        "Tips over plekken raken vaak kwijt in groepschats. Mapinion bewaart alles in een feed: je plaatst de plek met foto, beoordeling en opmerking en volgt wat anderen aanraden.",
        "De React Native-app met Expo en Expo Router heeft inloggen, registreren en drie tabbladen: feed, nieuwe aanrader en profiel. De sessie leeft in Zustand met AsyncStorage, en de foto komt uit de galerij via Expo Image Picker.",
        "Op je profiel kun je je aanraders bekijken, bewerken en verwijderen.",
        "De API is ook van mij: Node.js met Express, MongoDB met Mongoose, wachtwoorden met bcrypt, inloggen met een JWT van 15 dagen en afbeeldingen op Cloudinary. De feed is gepagineerd, de avatar wordt gemaakt door DiceBear en een cron houdt de server wakker.",
      ],
    },
    readflow: {
      summary:
        "Mobiele app om je leeslijst samen te stellen: je voegt boeken toe, markeert ze als gelezen en verwijdert wat je niet meer wilt, met de data opgeslagen in Supabase en realtime bijgewerkt.",
      points: [
        "ReadFlow is een app voor leesbeheer, gemaakt met React Native, Expo en TypeScript.",
        "Op het hoofdscherm typ je de naam van het boek en voeg je het toe aan de lijst. Elk boek kan als gelezen of ongelezen worden gemarkeerd, en gelezen boeken verschijnen doorgestreept en in het groen. Je kunt een boek ook uit de lijst verwijderen.",
        "De backend is Supabase, dat de boeken opslaat en wijzigingen realtime synchroniseert, zodat de lijst op alle apparaten gelijk blijft.",
      ],
      alts: [
        "ReadFlow-scherm met de leeslijst, het veld om een boek toe te voegen en gelezen boeken in het groen",
      ],
    },
    "fullstack-spotify": {
      summary:
        "Studieproject uit de cursus Jornada Fullstack: een Spotify-simulatie met populaire artiesten en nummers, een pagina per artiest en een speler, die een eigen API gebruikt, gebouwd met Node.js, Express en MongoDB.",
      points: [
        "Het doel was een applicatie zoals Spotify van begin tot eind te bouwen, met frontend, backend en database.",
        "De startpagina toont populaire artiesten en nummers, met de optie om meer te zien. Elke artiest heeft een eigen pagina, met de populairste nummers en de duur van elk nummer, en er is een speler om de nummers af te spelen.",
        "De frontend gebruikt React met Vite, React Router en Axios. De backend is een eigen API in Node.js met Express, die artiesten en nummers uit MongoDB haalt.",
      ],
      alts: [
        "Startpagina van Fullstack Spotify, met populaire artiesten en nummers",
        "Volledige lijst met populaire artiesten",
        "Lijst met populaire nummers",
        "Pagina van de artiest Henrique & Juliano, met de populaire nummers en de speler",
      ],
    },
    "excel-dashboard": {
      title: "Excel-verkoopdashboard",
      summary: "Technische test: je uploadt een verkoopspreadsheet en de app schoont de data op en bouwt een dashboard met kerncijfers, vier grafieken, filters en een volledige tabel, allemaal in de browser.",
      points: [
        "Echte verkoopspreadsheets komen met lege rijen, categorieën die op verschillende manieren zijn geschreven en maanden in afwijkende formaten. De uitdaging was een bruikbaar dashboard zonder back-end.",
        "De app leest het eerste blad van het .xlsx- of .xls-bestand met SheetJS, laat rijen zonder categorie, product of omzet vallen en normaliseert categorieën en maanden.",
        "Het dashboard toont totale omzet, bestellingen en gemiddelde orderwaarde, en vier grafieken in Recharts: verkoop per categorie, verkoop per maand, aantal per maand en top 5 producten op omzet.",
        "De filters op categorie en maand sturen een tabel met sorteren, paginering, realtime zoeken en 10, 25, 50 of 100 items per pagina. SeeB is toegevoegd in index.html.",
      ],
    },
    "bystartup-web-qa": {
      summary: "Een skill waarmee AI-agents zoals Claude Code en Gemini CLI E2E-tests met Playwright genereren, uitvoeren en repareren in webapplicaties. Gemaakt bij Bystartup Labs.",
      points: [
        "End-to-end tests schrijven en onderhouden kost tijd en wordt vaak uitgesteld. De skill geeft dit werk aan de AI-agent, met duidelijke regels.",
        "De agent leest de front-endbestanden, vindt knoppen, formulieren, navigatie, API-aanroepen en fout-, laad- en successtatussen, en schrijft de tests in testes/[feature].e2e.test.ts, waarbij hij de map aanmaakt als die niet bestaat.",
        "Daarna voert hij de tests uit, probeert opnieuw, repareert wat faalde en werkt oude tests bij zonder de dekking te verliezen die al werkte.",
        "Hij herkent inloggen met JWT, cookies, localStorage, NextAuth, Clerk, Firebase Auth en Auth0, bewaart de sessie en genereert scenario's voor telefoon, tablet en desktop, met semantische, toegankelijke selectors.",
        "Hij werkt met React, Next.js, Vue, Angular en andere webinterfaces. Ik maakte de skill in het interne innovatieprogramma van ByStartup.",
      ],
    },
    "iran-tapetes": {
      summary: "Link-in-bio-pagina voor Iran Tapetes Orientais, een tapijtwinkel in Jardins, São Paulo: WhatsApp, webshop, Instagram, kaart en openingstijden in een premium look.",
      points: [
        "De winkel had een link in bio nodig die past bij de tapijten die hij verkoopt, met alles wat klanten zoeken op één tik afstand.",
        "De pagina bundelt WhatsApp, de webshop, Instagram, e-mail, de kaart van de fysieke winkel en de openingstijden.",
        "Hij is mobile first, met een geanimeerd verloop, glassmorphism en een CSS Grid-layout, een ingesloten Google-kaart en een manifest met iconen voor het startscherm.",
      ],
    },
    "pizzaria-relampago": {
      summary: "Link-in-bio-pagina voor Pizzaria Relâmpago, een ambachtelijke pizzeria in Itu (SP), die direct leidt naar online bestellen, WhatsApp, social media en de kaart.",
      points: [
        "Het doel was simpel: wie van Instagram komt, moet met één tik kunnen bestellen.",
        "De bestelknop valt het meest op, gevolgd door WhatsApp, Instagram, Facebook en de kaart met het adres.",
        "Ik bouwde hem in puur HTML en CSS, zonder framework of afhankelijkheden, zodat hij op de telefoon bijna direct laadt. De achtergrond wissel je via een CSS-variabele.",
      ],
    },
    linkbio: {
      summary: "Mijn link-in-bio-pagina in mijn eigen huisstijl: portfolio, LinkedIn, GitHub, e-mail en de muziek die ik luister, met Spotify-embeds.",
      points: [
        "Hij bundelt een introductiekaart met foto, een uitgelichte zin en de links naar mijn portfolio, LinkedIn, GitHub, Spotify en e-mail.",
        "Hij volgt de identiteit van mijn banner, met Unbounded en Montserrat Black Italic, geel en oranje op een donkere achtergrond. Groen verschijnt alleen in de Spotify-delen, die favoriete playlists en albums direct op de pagina tonen.",
        "HTML en CSS met variabelen, Flexbox en animaties, Open Graph-metadata en een manifest.",
      ],
    },
    "epic-musical": {
      summary: "Fan-landingspagina voor Epic: The Musical, met interactieve secties, GSAP-scrollanimaties, een Spotify-albumcarrousel en een FAQ.",
      points: [
        "Een persoonlijk project om animatie en visuele storytelling op een lange pagina te oefenen.",
        "De layout gebruikt Flexbox, Grid en kleurvariabelen, met het belangrijkste breekpunt op 768px.",
        "GSAP 3 met ScrollTrigger regelt de entrees en scrolleffecten. De albums komen via de Spotify-embed, en de iconen uit Font Awesome en Material Symbols.",
      ],
    },
    moviesearch: {
      summary:
        "Filmzoeker die de TMDb-API op titel bevraagt en de resultaten toont als kaarten met poster, jaar en titel, met een laadindicator en een melding als er niets wordt gevonden.",
      points: [
        "MovieSearch is een studieproject in React met Vite om te oefenen met het gebruik van een API en interfacetoestanden.",
        "Je typt de titel, en de zoekopdracht haalt de films van TMDb op in een raster van kaarten met poster, jaar van uitkomst en naam.",
        "Terwijl de films worden opgehaald, verschijnt een laadindicator. Als er geen film wordt gevonden, meldt de pagina dat.",
      ],
      alts: [
        "Startpagina van MovieSearch, met uitgelichte films",
        "Zoekresultaat voor Duna, met de filmposters",
        "Zoekresultaat voor Batman",
      ],
    },
    "dune-landing-page": {
      summary:
        "Landingspagina van de film Dune, met liefde gemaakt voor een universum waar ik een grote fan van ben. Ze laat de reis van Paul Atreides op Arrakis zien, met trailer, citaten uit de film en de belangrijkste acteurs en personages.",
      points: [
        "Dune is een van mijn favoriete franchises, en deze landingspagina was een manier om die passie te combineren met het leren van Tailwind CSS.",
        "De opening toont \"O Destino de Arrakis\", met de knop om te kijken en een citaat van Paul Atreides. Verderop laat de pagina een landschap van Arrakis zien en stelt ze de acteurs en hun personages voor, zoals Timothée Chalamet, Florence Pugh, Jessica Chastain en Zendaya.",
        "Ik heb haar gebouwd met HTML, Tailwind CSS en Flowbite-componenten, zoals kaarten, knoppen en modals. De pagina is responsief en past zich aan desktop, tablet en mobiel aan.",
      ],
      alts: [
        "Opening van de Dune-landingspagina, met \"O Destino de Arrakis\" en een citaat van Paul Atreides",
        "Sectie \"Explorando as Dunas de Arrakis\", met de afbeelding van een menigte in de woestijn",
        "Sectie \"Conheça os atores\", met Timothée Chalamet, Florence Pugh, Jessica Chastain en Zendaya",
      ],
    },
    sandman: {
      summary:
        "Landingspagina geïnspireerd op Sandman, de stripreeks van Neil Gaiman, met een afbeeldingscarrousel, een sectie over de verhaallijnen, tabs met de figuren van het Droomrijk en een contactformulier.",
      points: [
        "De pagina laat het universum van het Droomrijk zien met een donkere uitstraling en lettertypen die aan de strips doen denken.",
        "Bovenaan staat een afbeeldingscarrousel, en het menu leidt naar de secties Sobre o Reino, Arcos Narrativos, Figuras Oníricas en Contato.",
        "In Figuras Oníricas scheiden interactieve tabs Os Perpétuos, Aliados e Inimigos en Habitantes e Artefatos do Sonhar, met profielen van personages zoals Morpheus, Desire, Delirium en Death.",
        "Ik heb haar gebouwd met HTML, CSS en Bootstrap 5, met Bootstrap Icons, en de lay-out is responsief.",
      ],
      alts: [
        "Carrousel van de Sandman-landingspagina, met Morpheus die de trap naar het kasteel van het Droomrijk beklimt",
        "Carrousel van de Sandman-landingspagina, met Morpheus voor de maan",
        "Sectie Figuras Oníricas, met de personagetabs, en het contactformulier",
      ],
    },
    "hollow-knight": {
      summary:
        "Landingspagina over Hollow Knight, met de donkere sfeer van het spel, secties over Hallownest, een kaart, een afbeeldingengalerij en een aanmelding om nieuws te ontvangen.",
      points: [
        "Het idee was om de donkere en mystieke essentie van het Hollow Knight-universum op één pagina te vangen.",
        "De opening nodigt je uit om aan de reis van Hallownest te beginnen. Daarna volgen de introductie van het spel, de kaart van Hallownest, de afbeeldingengalerij en een sectie om je aan te melden voor nieuws.",
        "Ik heb haar gebouwd met HTML en CSS, met een navigatiemenu voor Início, Sobre, Mapa, Galeria en Contato.",
      ],
      alts: [
        "Opening van de Hollow Knight-landingspagina, met \"Embarque na jornada de Hallownest\"",
        "Secties over het spel en de kaart van Hallownest",
        "Afbeeldingengalerij van Hollow Knight",
        "Galerij en aanmeldsectie om nieuws uit Hallownest te ontvangen",
      ],
    },
    velory: {
      summary:
        "Eindproject van het Front-end Engineer-programma van EBAC: een bezorgapp voor restaurants in React, TypeScript en Redux Toolkit, met winkelwagen en checkout in vier stappen. De gegevens zijn fictief en de betaling is gesimuleerd.",
      points: [
        "De eindopdracht van de cursus was om alles wat ik had geleerd in één compleet product samen te brengen. Ik bouwde Velory, een bezorg-SPA met een donkere look, veel aandacht voor het beeld van elk restaurant en een responsieve layout, van telefoon tot desktop.",
        "De homepage toont zes fictieve restaurants, met categorie, beoordeling, beschrijving en een uitgelicht-label. Elk restaurant opent een eigen pagina met de omslagfoto en de gerechten van de kaart, en een modal toont beschrijving, portie en prijs van elk gerecht.",
        "De winkelwagen leeft in Redux Toolkit: toevoegen, verwijderen, openen en sluiten, met teller en totaal altijd up-to-date bovenaan en in het zijpaneel.",
        "De checkout heeft vier stappen in hetzelfde paneel: winkelwagen controleren, bezorggegevens, betaalgegevens en bevestiging van de bestelling. Het is een simulatie: de velden worden niet gevalideerd en naar geen enkele server gestuurd.",
        "De routing gebruikt React Router, de styling gebeurt met styled-components en het project draait op Vite. De restaurants komen uit een databestand in de front-end zelf, zonder API. De toegankelijkheidswidget SeeB, mijn andere project, is in de site ingebed.",
      ],
    },
    matemagika: {
      summary: "Educatieve wiskunde-app gemaakt als groepsopdracht op school: hij lost eerste- en tweedegraadsvergelijkingen stap voor stap op en doet lineaire interpolatie met een grafiek.",
      points: [
        "De opdracht vroeg om een hulpmiddel bij het leren van computationele wiskunde.",
        "De berekening toont de wortels en de tussenstappen. Bij een eerstegraadsvergelijking blijft coëfficiënt a leeg of nul.",
        "De interpolatie neemt puntenparen en tekent de lijn in Chart.js. De pagina maakt duidelijk dat het werk van een groep is.",
      ],
    },
    "marina-kamiya": {
      title: "Cresce+ Futuro, bedrijfswebsite",
      summary: "Landingspagina van adviesbureau Cresce+ Futuro, geleid door Marina Kamiya, over vrouwelijk ondernemerschap, technologie en AI in het bedrijfsleven.",
      points: [
        "Het adviesbureau had een eigen site nodig, los van de SaaS, om zijn werk en programma's te presenteren.",
        "Ik bouwde hem in HTML, CSS en JavaScript, met scrollanimaties in GSAP en ScrollTrigger en iconen van Font Awesome.",
        "SeeB zit erin, zoals in al mijn recente projecten.",
      ],
    },
    portfolio: {
      title: "Portfolio",
      summary: "Deze site: projecten met filters en een dialoog met galerij, donkere modus, PWA, complete SEO en aandacht voor toegankelijkheid en performance.",
      points: [
        "Ik wilde een portfolio dat mijn werk laat zien zoals ik producten bouw: snel, toegankelijk en tot in detail verzorgd.",
        "Het raster ordent het werk per type, met grote kaarten in zigzag, en elk project opent een dialoog met galerij, stack en links. Afbeeldingen laden pas als ze in beeld komen.",
        "Het lichte of donkere thema gebruikt next-themes. Metadata, Open Graph, sitemap, robots en gestructureerde data dekken de SEO, en de site is een PWA met manifest, iconen en een service worker met offlinepagina.",
        "Het contactformulier verstuurt de e-mail direct, de animaties gebruiken Motion en SeeB zit erin.",
      ],
    },
  },
  experiences: [
    {
      role: "Medeoprichter & CTO",
      period: "okt. 2026 tot nu",
      mode: "Op afstand",
      summary:
        "Medeoprichter en verantwoordelijk voor de technologische koers van Coach Up, een white label SaaS-platform voor het beheer van sportscholen en personal trainers, gericht op het digitaliseren en vereenvoudigen van processen. Elke sportschool of trainer biedt leden een app met het eigen merk, direct installeerbaar vanuit de browser (PWA).",
      more: ["Ik werk aan de systeemarchitectuur, de keuze van technologieën, de planning van functies en de ontwikkeling van het product, van prototype tot productie."],
      didLabel: "Belangrijkste verantwoordelijkheden:",
      did: [
        "Ontwerp en ontwikkeling van de full stack architectuur van het platform, met Next.js, Node.js en TypeScript.",
        "Datamodellering, authenticatie en opslag met Supabase.",
        "Ontwikkeling van ledenbeheer, het opstellen en voorschrijven van trainingen, het vastleggen van sets en gewichten en prestatie-indicatoren.",
        "White label structuur, zodat elke sportschool of trainer het platform met de eigen huisstijl gebruikt.",
        "Planning van infrastructuur, cloudopslag en applicatiebeveiliging, met Cloudflare.",
        "Bepalen van de technologische roadmap en de doorontwikkeling van het product.",
        "Onderzoek naar nieuwe technologieën en innovatiekansen.",
      ],
      closing: "Het project wil het beheer van sportscholen en personal trainers efficiënter, toegankelijker en centraler maken, en leden begeleiding geven die buiten de sportschool doorgaat.",
    },
    {
      role: "Full stack developer",
      period: "mei 2026 tot nu",
      mode: "Op afstand",
      summary:
        "Ik ben sinds mei 2026 full stack developer bij T2 Educação. Ik bouw de Next.js-site, het eigen design system, het interne platform voor operatie, CRM en automatisering en de funneltracking. De Hub is het centrale systeem van de operatie, en de MCP-server die ik bouwde opende die centrale voor AI-agents en voor een AI-First-operatie. Ik begon als front-end developer en ging een maand later naar full stack, met de technologie van het bedrijf in mijn takenpakket.",
      did: [
        "Ik heb de terugkerende SaaS- en infrastructuurkosten met meer dan R$ 100 duizend per jaar (ongeveer R$ 8,6 duizend per maand) verlaagd, door betaalde tools voor site, automatisering en e-mailmarketing te vervangen door eigen code en architectuur.",
        "Ik heb de bedrijfssite, de blog en het centrum voor gratis materiaal van Framer en WordPress naar Next.js en React gemigreerd, met het eigen design system Midas UI: 21 hoofdpagina's en meer dan 110 geïndexeerde URL's.",
        "Ik heb de architectuur van de Hub verder ontwikkeld, het centrale systeem van de operatie in productie met PostgreSQL en Supabase: meer dan 68 duizend contacten, meer dan 670 API-routes, meer dan 120 schermen en 200 tabellen, met een eigen e-mailmarketingmotor en geautomatiseerde WhatsApp- en e-mailtrajecten. Ik bouwde de MCP-server (Model Context Protocol) die deze centrale beschikbaar maakte voor AI-agents en de AI-First-operatie van het bedrijf vooruit hielp. Vandaag gebruiken alle teams — CS, Marketing, Leiderschap/Management en Technologie — de MCP dagelijks om data op te vragen en processen rechtstreeks vanuit de Hub te draaien, met meer dan 17 duizend aanroepen.",
        "Ik heb end-to-end tracking met GA4, Meta Ads (CAPI) en Google Ads gebouwd, gesynchroniseerd met checkout en de verkoopdatabase, plus een eigen automatisering voor het terughalen van verlaten winkelwagens, met meer dan R$ 21 duizend aan teruggewonnen aankopen in de eerste tests in productie.",
      ],
      resultValue: "+17.000",
      resultLabel: "AI-agentaanroepen op de eigen MCP",
    },
    {
      role: "Full stack software engineer, AI-First",
      period: "mrt. 2026 tot aug. 2026",
      mode: "Op afstand",
      summary:
        "Ik bouwde SaaS, websystemen en mobiele apps voor startups en deed de hele cyclus: requirements, architectuur, database, integraties, infrastructuur, deploy en publicatie in de stores. Hier ontwikkelde ik Mirante ERP, het grootste project dat ik heb gedaan.",
      did: [
        "Ik ontwikkelde Mirante ERP, met kassa, orders en offertes, voorraad, inkoop met goedkeuring en XML-import, NF-e-uitgifte gekoppeld aan SEFAZ, financiën met bankreconciliatie, meerdere bedrijven met vestigingen, rechten, een auditlog en dashboards met verkoopprognose.",
        "Ik implementeerde K8 Pay, de gateway van K8 Fintech, voor Pix en boleto in de ERP, plus andere integraties met betaalgateways, authenticatie en externe API's in de producten uit die periode.",
        "Ik leverde MVP's, marktplaatsen en apps in React Native en Expo, en verzorgde de publicatie in de App Store en Google Play. Tegenwoordig maak ik een app in een paar uur klaar voor indiening bij de stores.",
        "Ik zette applicaties op een VPS met Docker en Coolify en hield ze draaiende, met CI/CD-pipelines, en werkte met Supabase, PostgreSQL, Prisma en Drizzle ORM aan de databasekant.",
        "Ik werkte in het AI-First-model, met agents, MCP's en AI-tools elke dag, in wekelijkse sprints en overleggen met stakeholders. In het interne programma Bystartup Labs maakte ik bystartup-web-qa, een skill waarmee AI-agents E2E-tests met Playwright schrijven en repareren.",
      ],
    },
    {
      role: "Full stack developer",
      period: "jan. 2026 tot mrt. 2026",
      mode: "Op afstand",
      summary:
        "Ik herstructureerde de SaaS van Cresce+ Futuro, die voorraad, verkoop, taken en team van micro- en kleine bedrijven ordent, en verhuisde de infrastructuur van drie aanbieders naar één basis, goedkoper en makkelijker te onderhouden.",
      did: [
        "Ik herschreef de applicatie in full stack Next.js 16 met App Router en Tailwind CSS, met authenticatie en betalingen via Mercado Pago.",
        "Ik migreerde de stack, die verspreid was over Azure, Railway en Hostinger, naar Neon PostgreSQL en Vercel, centraliseerde het domein en maakte het product klaar om te schalen.",
        "Ik maakte ook de bedrijfswebsite van het adviesbureau, met SeeB, de toegankelijkheidswidget die ik maakte, ingebouwd.",
      ],
    },
  ],
  studies: [
    {
      title: "Software Engineering",
      place: "Gran Faculdade",
      period: "jun. 2026 tot jun. 2030",
      text: "Bacheloropleiding in uitvoering, met 3.200 uur verdeeld over 8 semesters. Het curriculum beslaat de hele softwarecyclus: algoritmen en datastructuren, relationele en NoSQL-databases, front-end, back-end en mobiel, architectuur en microservices, cloud, containers en DevOps, kwaliteit en testen, informatiebeveiliging, agile management en kunstmatige intelligentie. Ik koos de opleiding omdat die dezelfde taal spreekt als mijn werk: producten bouwen en echte problemen oplossen.",
    },
    {
      title: "Kunstmatige Intelligentie en Digitale Automatisering",
      place: "UniFECAF met de Faculdade de Tecnologia Rocketseat",
      period: "okt. 2026 tot mrt. 2028",
      text: "Technologische opleiding in uitvoering, 18 maanden met praktijk vanaf het eerste semester. Het programma behandelt generatieve AI, prompt engineering, API-integratie, proces- en workflowautomatisering, low-code, UX/UI en agile methoden, en gaat door naar RAG, embeddings, fine-tuning en autonome agents. Het is de theorie achter wat ik al gebruik in mijn werk met agents, MCP en automatisering.",
    },
    {
      title: "Softwarearchitectuur met AI",
      place: "Aanvullende opleiding",
      period: "Anhanguera, bezig, 360 u",
      text: "Aanvullende opleiding in uitvoering bij Anhanguera, met Full Stack Club, van 360 uur. De focus ligt op softwarearchitectuur met kunstmatige intelligentie, in praktijkprojecten over schaalbaarheid, performance, testen, microservices, CI/CD en cloud.",
    },
    {
      title: "Informatica voor Internet (webontwikkeling)",
      place: "ETEC Parque Belém",
      period: "2023 tot 2025",
      text: "Technische middelbare opleiding, afgerond. Ik begon zonder echt met een computer te kunnen werken en eindigde programmerend: ik leerde logica, HTML, CSS, JavaScript, PHP, SQL, WordPress, MIT App Inventor, Figma, UX/UI, toegankelijkheid, HTTP-protocollen, basis van de shell en virtualisatie met VirtualBox. Mijn afstudeerproject was SeeB, een Chromium-extensie en toegankelijkheidswidget waarvan het technische deel bij mij lag. Het werd op school gepresenteerd en is nu open source en te vinden in de Chrome Web Store.",
    },
    {
      title: "Persoonlijke ontwikkeling en inzetbaarheid",
      place: "UniFECAF",
      period: "nov. 2026",
      text: "Aanvullende cursus van UniFECAF over persoonlijke ontwikkeling en voorbereiding op de arbeidsmarkt. De modules gaan over studiegewoonten en organisatie, inclusief hoe je je tijd beheert.",
    },
    {
      title: "Instituto PROA",
      place: "Instituto PROA",
      period: "mrt. 2026",
      text: "Programma van Instituto PROA voor de arbeidsmarkt, gericht op communicatie en analytisch denken. Het behandelt doelen, zakelijk schrijven en communiceren in een team.",
    },
    {
      title: "Agile methoden",
      place: "Rocketseat",
      period: "okt. 2025",
      text: "De basis van Scrum en Kanban om het werk van een team in korte cycli te organiseren en bij te houden hoe de taken vorderen.",
    },
    {
      title: "Introductie tot Go",
      place: "Rocketseat",
      period: "okt. 2025",
      text: "Eerste stappen in Go, met syntaxis, types en de manier waarop de taal met fouten omgaat. Geoefend met terminalprogramma's, zoals een raadspel en een valutaomrekenaar.",
    },
    {
      title: "Basis van projectmanagement",
      place: "Rocketseat met UniFECAF",
      period: "",
      text: "Een cursus over het plannen, organiseren en volgen van een project, gevolgd naast de opleiding. Het doel is een scope, een deadline en een duidelijke manier om te zien hoe het werk vordert.",
    },
    {
      title: "Git en GitHub: de definitieve gids in het AI-tijdperk",
      place: "Rocketseat",
      period: "",
      text: "Een cursus versiebeheer met Git en GitHub, gebouwd voor de workflow van iemand die met AI-tools ontwikkelt. Hij behandelt de dagelijkse cyclus van branch, commit en pull request.",
    },
    {
      title: "AI-agents met n8n",
      place: "Rocketseat",
      period: "",
      text: "Een cursus over automatiseringen en AI-agents gebouwd in n8n, waarbij diensten worden gekoppeld zodat een flow op een verzoek kan reageren.",
    },
    {
      title: "SEO voor developers",
      place: "Rocketseat",
      period: "",
      text: "Een cursus over hoe je een site beter laat verschijnen in zoekresultaten, vanuit het perspectief van een developer. Hij behandelt paginastructuur, inhoud en de technische details die een zoekmachine echt ziet.",
    },
    {
      title: "Assertieve communicatie",
      place: "Rocketseat",
      period: "",
      text: "Een communicatiecursus voor teamwerk, gericht op helder en zelfverzekerd spreken.",
    },
    {
      title: "Internationale carrière",
      place: "Rocketseat",
      period: "",
      text: "Een cursus over hoe je je voorbereidt op techkansen buiten Brazilië, van hoe je jezelf presenteert tot communiceren met teams in een ander land.",
    },
    {
      title: "AI-basis met focus op generatieve AI",
      place: "Rocketseat",
      period: "",
      text: "Een basis in kunstmatige intelligentie met nadruk op generatieve AI, en op wat deze modellen veranderen in het dagelijkse werk van een developer.",
    },
    {
      title: "Opleiding Front-end Engineer",
      place: "EBAC",
      period: "",
      text: "Een front-endopleiding met Git, CSS, JavaScript, Bootstrap, SASS, LESS, Gulp, Grunt, ES6, objectoriëntatie, TypeScript, React met Redux, testen met Jest en Cypress, en Node. De oefeningen en projecten, zoals Velory en Games Shop, staan op GitHub.",
    },
    {
      title: "Full stack traject",
      place: "Hashtag Treinamentos",
      period: "",
      text: "Een praktisch full stack traject waarvan het project een app is geïnspireerd op Spotify, met front-end, back-end en deploy.",
    },
    {
      title: "Complete webontwikkeling",
      place: "Udemy",
      period: "",
      text: "Een brede cursus webontwikkeling, met praktische front-endprojecten om te oefenen hoe je een pagina vanaf nul bouwt.",
    },
    {
      title: "Python voor beginners en gevorderden",
      place: "Alura",
      period: "",
      text: "Pythoncursussen van de basis tot een gevorderd niveau, geoefend door games te bouwen.",
    },
    {
      title: "50 Projects In 50 Days: HTML, CSS & JavaScript",
      place: "Udemy",
      period: "",
      text: "Een uitdaging om 50 miniprojecten in HTML, CSS en JavaScript te bouwen, één per dag, voor echte praktijk met het web.",
    },
    {
      title: "JavaScript-intensive",
      place: "Hashtag Treinamentos",
      period: "",
      text: "Een praktische onderdompeling in JavaScript en React, met projecten vanaf nul, zoals een audiospeler in puur JavaScript.",
    },
    {
      title: "Ri Happy Bootcamp: Front-end vanaf nul",
      place: "DIO",
      period: "",
      text: "Een front-endbootcamp in HTML, CSS en JavaScript, gericht op het bouwen van echte interfaces van begin tot eind.",
    },
    {
      title: "Projectuitdagingen in HTML, CSS en JavaScript",
      place: "DIO",
      period: "",
      text: "Een reeks praktische uitdagingen van DIO die pagina's en games namaken, zoals Stranger Things, Discord, YouTube en Detona Ralph.",
    },
    {
      title: "NLW Agents",
      place: "Rocketseat",
      period: "",
      text: "Een praktisch evenement van Rocketseat over AI-agents, met een project dat in een week gebouwd en gepubliceerd werd.",
    },
    {
      title: "NLW Connect",
      place: "Rocketseat",
      period: "",
      text: "Een praktisch evenement van Rocketseat waarin je in een paar dagen een API vanaf nul bouwt.",
    },
    {
      title: "Een CLI bouwen in Go",
      place: "Rocketseat",
      period: "",
      text: "Een praktische les over het bouwen van een commandlinetool in Go.",
    },
    {
      title: "SQL en databases",
      place: "",
      period: "",
      text: "Een studie van SQL met een bibliotheekdatabase en een database van een streamingdienst, inclusief tabellen en relaties.",
    },
    {
      title: "Introductie tot programmeren",
      place: "EBAC",
      period: "",
      text: "Een eerste kennismaking met programmeerlogica en de basisideeën die je nodig hebt om code te gaan schrijven.",
    },
    {
      title: "Programmeerlogica in JavaScript",
      place: "DIO",
      period: "",
      text: "Een logica-uitdaging met beslisstructuren in JavaScript, gebruikt om het niveau van een held te bepalen.",
    },
    {
      title: "Bijdragen aan een open source project op GitHub",
      place: "DIO",
      period: "",
      text: "Een praktisch lab over hoe je bijdraagt aan een open source project: fork, branch en pull request.",
    },
    {
      title: "Tech Career Week",
      place: "Alura",
      period: "",
      text: "Een week met inhoud over carrières in technologie en kunstmatige intelligentie, met een beeld van de markt en van de paden die je kunt kiezen.",
    },
    {
      title: "Universo Photoshop",
      place: "brainstorm.academy",
      period: "",
      text: "Een cursus Adobe Photoshop en grafisch ontwerp voor het maken en bewerken van afbeeldingen voor interfaces en content.",
    },
  ],
  recommendations: [
    {
      role: "Full stack developer, hetzelfde team bij ByStartup",
      date: "3 augustus 2026",
      paragraphs: [
        "Ik had de kans om met Rafael Henrique Blanco te werken bij ByStartup, en ik kan zeggen dat hij een van de meest solide en betrouwbare professionals is met wie ik ooit heb gewerkt.",
        "Een van zijn grootste sterktes is zijn vermogen om zeer complexe projecten snel en met kwaliteit te leiden, zonder de controle of zijn rust te verliezen. Hij levert consequent, organiseert zijn werk goed en zet lastige technische uitdagingen om in heldere, goed uitgevoerde oplossingen.",
        "Naast uitstekende technische kennis en ervaring in softwareontwikkeling is Rafael uiterst professioneel, verantwoordelijk en georganiseerd. Hij blijft volwassen onder druk, communiceert to the point en tilt het niveau van het team om hem heen omhoog.",
        "Ik raad Rafael zonder twijfel aan. Ik weet zeker dat hij een grote aanwinst is voor elk team dat iemand zoekt die ervaren en betrouwbaar is en complexe projecten uitstekend kan opleveren.",
      ],
    },
    {
      role: "COO Technologie, begeleidde Rafael direct bij ByStartup",
      date: "2 augustus 2026",
      paragraphs: [
        "Rafael is het soort developer dat rust brengt in het team. In onze samenwerking waren zijn sterke technische beheersing en zijn proactiviteit heel duidelijk.",
        "Hij wacht niet tot er problemen ontstaan; hij ziet ze al aankomen in planningsoverleggen, stelt goede werkwijzen voor en zorgt dat het eindproduct de best mogelijke kwaliteit heeft.",
        "Uitstekende professional!",
      ],
    },
  ],
};
