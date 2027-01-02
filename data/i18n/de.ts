import type { ContentText } from "./types";

/**
 * Lange Inhalte auf Deutsch. Die Listen folgen der Reihenfolge der portugiesischen Dateien in data/.
 * Die Alternativtexte der Bilder werden hier nicht übersetzt: Sie kommen aus der englischen Version.
 */
export const de: ContentText = {
  projects: {
    "nlw-agents": {
      summary:
        "Meta-Assistent für Spiele, entstanden beim NLW Agents von Rocketseat: Du wählst ein Spiel, fragst nach Strategie, Build oder Tipps und bekommst die Antwort von Gemini direkt auf der Seite. Live auf GitHub Pages.",
      points: [
        "Reines Front-end in HTML, CSS und JavaScript, ohne Back-end: Der Browser ruft die Gemini-API mit fetch und async/await auf.",
        "Auswahl mit 10 Spielen, von Valorant und Elden Ring bis Hollow Knight und Undertale.",
        "Der Prompt ist strukturiert: Er verlangt Antworten mit höchstens 500 Zeichen, ohne Begrüßung, und weist das Modell an, \"Weiß ich nicht\" zu sagen, statt etwas zu erfinden.",
        "Die Google-Suche ist im Aufruf des Modells gemini-2.0-flash eingeschaltet und das heutige Datum steht im Prompt, damit die Antwort zum aktuellen Patch passt.",
        "Du nutzt Deinen eigenen Gemini-API-Schlüssel, den Du ins Formular tippst, und die Antwort in Markdown wird mit showdown.js zu HTML.",
      ],
    },
    unibyte: {
      summary:
        "Konverter von Text in Zahlensysteme: Du tippst einen Text und siehst jedes Zeichen als ASCII-Dezimalzahl, 8-Bit-Binärzahl, Hexadezimal und Oktal, und kannst Binärzahlen auch zurück in Text umwandeln. Live auf Vercel.",
      points: [
        "Jedes Zeichen wird zu ASCII-Code, 8-Bit-Binärzahl, Hexadezimal und Oktal, mit charCodeAt und toString zur Basis 2, 16 und 8.",
        "Der Rückweg nimmt Binärzahlen mit 8 Bit pro Zeichen, durch Leerzeichen getrennt, und liefert den Text.",
        "Ein Button kopiert die Binärzahl mit einem Klick, und die Ergebnisse erscheinen Zeichen für Zeichen wie getippt.",
        "Dunkles und helles Theme, per Button umschaltbar.",
        "Info-Karten erklären das Binärsystem, Unicode, Textverarbeitung und Kodierungen. Nur mit HTML, CSS und JavaScript gebaut, ohne Framework.",
      ],
    },
    "starwars-api-jwt": {
      summary:
        "REST-API mit Node.js und Express, mit Registrierung und Login per JWT und tokengeschütztem Abruf von SWAPI-Figuren. Mit interaktiver Swagger-Dokumentation und automatisierten Tests mit Jest. Läuft lokal.",
      points: [
        "Registrierung und Login: Das Passwort wird als bcrypt-Hash gespeichert, und der Login liefert ein JWT, das 1 Stunde gültig ist.",
        "Die Route GET /starwars/character/:id antwortet nur mit Token im Header: ohne Token kommt 401, mit ungültigem Token 403.",
        "Der Service holt die Figur von der SWAPI (swapi.dev), und die Antwort enthält auch die Nutzerdaten aus dem Token.",
        "Swagger UI unter /api-docs mit den drei Routen und dem Authorize-Button zum Testen mit dem Bearer-Token.",
        "Code in Schichten (Routen, Controller, Service und Middleware), ES Modules und Tests mit Jest und Supertest. Die Nutzer liegen im Speicher, ohne Datenbank.",
      ],
    },
    "express-pg-api": {
      summary:
        "REST-API für Nutzer mit Node.js, Express und PostgreSQL: vollständiges CRUD, Eingabevalidierung mit Joi und einheitliche Fehler. Die Datenbank ist für den Betrieb in einem Docker-Container gedacht. Läuft lokal.",
      points: [
        "CRUD unter /api/user: anlegen, auflisten, nach ID abrufen, aktualisieren und löschen.",
        "Joi-Validierung bei POST und PUT: Name mit mindestens 3 Zeichen und gültige E-Mail, mit Status 400 und der Fehlermeldung.",
        "Parametrisierte Abfragen über den pg-Pool und die Tabelle users, die beim Start angelegt wird (serielle ID, eindeutige E-Mail und created_at).",
        "Antworten im gleichen Format (status, message und data), 404 für nicht vorhandene Nutzer und eine zentrale Fehler-Middleware.",
        "Konfiguration über Umgebungsvariablen mit dotenv, CORS aktiviert und PostgreSQL im Docker-Container, wie im README beschrieben.",
      ],
    },
    "gerenciador-de-assinaturas": {
      summary:
        "Kommandozeilenprogramm in Python zur Verwaltung monatlicher Abos, entstanden bei der Python Week 2025. Du legst Abos an, bezahlst und entfernst sie, siehst die monatliche Summe und erzeugst ein Diagramm der Ausgaben der letzten 12 Monate. Daten in SQLite mit SQLModel.",
      points: [
        "Terminal-Menü mit sechs Optionen: hinzufügen, entfernen, Gesamtwert ansehen, Ausgaben der letzten 12 Monate ansehen, bezahlen und beenden.",
        "Prüfung von Datum (TT/MM/JJJJ) und Betrag (Decimal), bevor das Abo gespeichert wird.",
        "Die Monatszahlung wird nicht doppelt gebucht: Gibt es im selben Monat und Jahr schon eine Zahlung, warnt das System und bucht nicht.",
        "SQLModel mit den Tabellen Subscription und Payments, per Fremdschlüssel verbunden, in einer SQLite-Datenbank. Beim Entfernen eines Abos verschwinden auch seine Zahlungen.",
        "Liniendiagramm mit matplotlib für die pro Monat gezahlte Summe, und der Code ist in Modelle, Service und Oberfläche getrennt.",
      ],
    },
    "diario-de-momentos": {
      summary:
        "Ein persönliches Tagebuch in Django, um die Momente des Tages festzuhalten, zu markieren, wer dabei war, und die Schreibroutine mit Chart.js-Diagrammen zu verfolgen. Es ist auf PythonAnywhere online, mit Demodaten sowie hellem und dunklem Design.",
      points: [
        "Diário de Momentos begann als Django-Projekt und wurde neu gestaltet: blau-violette Palette, Hintergrund mit Raster und Verlauf, Karten mit Wellenbild und Tabler Icons. Es funktioniert auf Handy und Desktop und hat ein helles und ein dunkles Design, das dem System folgt und im Menü umgeschaltet werden kann.",
        "Das Dashboard zeigt die Summen von Einträgen, Einträgen im Monat, Personen und Tags, ein Balkendiagramm der Einträge pro Monat und ein Ringdiagramm der Verteilung nach Person, mit Chart.js gebaut, dazu die neuesten Einträge.",
        "Jeder Eintrag hat Titel, Text, freie Tags (mit Vorschlägen aus den bereits verwendeten) und die Personen, die dabei waren. Die Liste besteht aus Karten, mit Suche nach Titel oder Text, Filtern nach Tag und Person und Seiten zu je sechs Einträgen.",
        "Personen: Anlegen mit optionalem Foto und Zählung der Momente; ein Klick auf eine Person filtert ihre Einträge. Die Tagesansicht sammelt alles, was an einem Datum geschrieben wurde, und erlaubt, die Einträge des Tages mit Bestätigung zu löschen. Jede Aktion zeigt eine Erfolgs- oder Fehlermeldung.",
        "Gebaut mit Python und Django 5.1 auf SQLite, Django-Templates und Tailwind CSS, mit WhiteNoise für statische Dateien. Ein eigener Befehl, seed_demo, füllt das Tagebuch mit 10 fiktiven Personen und 48 Momenten aus dem letzten Jahr, und diese Daten zeigt die Live-Seite im kostenlosen Tarif von PythonAnywhere.",
      ],
    },
    "api-nlw-connect": {
      summary:
        "Empfehlungs-API aus Rocketseats NLW Connect, in Node.js und TypeScript: Fastify mit Zod und Swagger, PostgreSQL über Drizzle und Redis für Ranking und Klickzählung. Jede Person meldet sich an, bekommt einen Einladungslink und steigt im Ranking, wenn jemand darüber beitritt.",
      points: [
        "Die API entstand beim NLW Connect (Node.js), einem Rocketseat-Event, und löst ein Empfehlungsprogramm: Eine Person meldet sich zum Event an, erhält einen Einladungslink und verfolgt Klicks, angenommene Einladungen und Rankingposition.",
        "Es gibt sechs Routen: POST /subscriptions zur Anmeldung (mit der ID des Empfehlenden, optional), GET /invites/:subscriberId, das den Klick zählt und zum Front-end weiterleitet, und vier Abfragen: GET /ranking sowie die Summen von Klicks, Einladungen und Position jedes Teilnehmers unter /subscribers/:subscriberId/ranking.",
        "Die Anmeldungen liegen in PostgreSQL, mit der Tabelle per Drizzle ORM deklariert und abgefragt und einer eindeutigen E-Mail: Wer sich erneut anmeldet, bekommt dieselbe ID. Redis hält, was sich ständig ändert: ein Sorted Set mit den Punkten jedes Empfehlenden und einen Hash mit den Klicks jedes Links.",
        "Fastify nutzt Zod als Validator und Serializer: Dasselbe Schema validiert den Body, definiert die Antwort und erzeugt die interaktive Swagger-Dokumentation unter /docs. CORS ist aktiviert, damit das Front-end die API aufrufen kann.",
        "PostgreSQL und Redis starten mit Docker Compose. In der Entwicklung läuft der Code mit tsx, der Build mit tsup, und das Projekt hat Biome konfiguriert.",
        "Für die Bilder habe ich die API lokal mit echtem PostgreSQL und Redis laufen lassen: Die Swagger-Dokumentation, die curl-Aufrufe sowie der Zustand von Redis und Datenbank sind echt, mit fiktiven Daten. Die API hat keine Live-Version.",
      ],
    },
    "eye-controlled-mouse": {
      summary:
        "Mausteuerung mit den Augen in Python: Die Kamera verfolgt die Iris mit MediaPipe, OpenCV zeichnet die Punkte und PyAutoGUI bewegt den Cursor. Blinzeln simuliert den Klick.",
      points: [
        "Das Projekt zeigt, wie man einen Computer freihändig steuern kann, nur mit einer Webcam und Computer Vision. Es ist ein einziges Skript, main.py, mit etwa 55 Zeilen.",
        "Jedes Kamerabild wird gespiegelt und in RGB umgewandelt, und MediaPipe Face Mesh liefert mit aktivierter Iris-Verfeinerung die Gesichtspunkte. Die Landmarks 474 bis 477 gehören zur Iris, und OpenCV zeichnet diese Punkte in einem Fenster über das Bild.",
        "Die Irisposition wird mit der Bildschirmgröße und einem Geschwindigkeitsfaktor multipliziert, an den Rändern begrenzt und durch Mittelung mit dem vorherigen Punkt geglättet, bevor PyAutoGUI den Cursor bewegt. speed_factor (2.0) und smoothing_factor (0.5) stehen am Anfang der Datei.",
        "Der Klick kommt vom Blinzeln: Der Code misst den vertikalen Abstand zwischen zwei Punkten des linken Augenlids (Landmarks 145 und 159). Fällt er unter 0.008, klickt PyAutoGUI und pausiert eine Sekunde, um Wiederholungen zu vermeiden.",
        "Die Abhängigkeiten sind nur OpenCV, MediaPipe und PyAutoGUI, mit Python 3.6 oder neuer. Da das Projekt direkt mit Kamera und Cursor läuft, zeigen die Bilder hier den Code, die Parameter und den Ablauf statt Screenshots einer Oberfläche.",
      ],
    },
    coachup: {
      summary:
        "Multi-Tenant-SaaS für Fitnessstudios und Personal Trainer: Jeder bekommt eine eigene Trainings-App im eigenen Design, installierbar auf Android und iPhone ohne App Store. Preise nach Anzahl der Schüler, Pix oder Karte und 7 Tage kostenlos. Ich bin Mitgründer und CTO und habe das ganze System gebaut.",
      points: [
        "CoachUp ist ein Multi-Tenant-SaaS: Jedes Fitnessstudio und jeder Personal Trainer bekommt eine eigene Trainings-App mit eigenem Namen, eigener Farbe, eigenem Logo und eigener Adresse, die Schüler auf Android oder iPhone als PWA installieren, ohne App Store. Die Anmeldung läuft über Google, Passwort oder Link per E-Mail, und ein Login kann mehrere Bereiche verwalten.",
        "Im Dashboard listet der Bildschirm „Für heute“ auf, was zu tun ist, neben den KPIs, dem Trainingsdiagramm, der Engagement-Heatmap mit den Stoßzeiten und der Anzahl der Schüler pro Trainer.",
        "Schüler: Einladung per Link oder WhatsApp, Plan-Editor mit A-B-C-Rotation und fertige Pläne, Trainingsverlauf, Anamnese mit LGPD und PAR-Q, Messwerte, private Dateien mit ablaufendem Link und Standorte.",
        "Inhalt und Engagement: Trainingsvorlagen und eine Übungsbibliothek mit Video, vom Admin moderiert, dazu ein schwarzes Brett, Challenges und ein Punkte-Ranking.",
        "Schüler-App: Pausentimer, Gewichtsprotokoll, helles und dunkles Design, Barrierefreiheit-Optionen, Erinnerungen per Benachrichtigung und Trainingsseiten, die auf dem Gerät gespeichert sind und auch ohne Empfang öffnen.",
        "Marke und Abrechnung: Farben, Logo, QR-Code und eine öffentliche Seite zur Bewerbung, mehrere Trainer und Standorte und Abo-Verwaltung. Der Tarif richtet sich nach der Zahl aktiver Schüler (von R$ 39,90 bis R$ 299,90 im Monat), mit Abrechnung über AbacatePay per Pix oder Karte, 7 Tagen gratis, Gutscheinen und Empfehlungslink.",
        "Plattform-Admin: MRR, ARR, durchschnittlicher Umsatz pro Konto (ARPA), Churn, Conversion von Test zu zahlend, Tarife, Gutscheine und Moderation der Bibliothek, mit optionaler 2FA.",
        "Ich bin seit Oktober 2026 Mitgründer und CTO von CoachUp und habe das ganze System gebaut, von der Schüler-App über das Plattform-Admin bis zur Abrechnung. Das Produkt ist unter orgcoachup.com.br online. Die Screenshots stammen aus Demo-Konten mit fiktiven Daten.",
      ],
    },
    t2: {
      summary:
        "Website von T2 Educação, einer Schule, die auf Finanzzertifizierungen wie CPA, CPRO-R, CPRO-I, CFP und ANCORD vorbereitet. Ich habe die Unternehmenswebsite, den Blog und die Zentrale für kostenlose Materialien von Framer und WordPress nach Next.js 16 und React migriert, mit dem eigenen Designsystem Midas UI: 21 Hauptseiten und mehr als 110 indexierte URLs.",
      points: [
        "T2 bereitet Fachleute auf Zertifizierungen des Finanzmarkts wie CPA, CPRO-R, CPRO-I, CFP und ANCORD vor. Die Website musste schnell laden, gut bei Google ranken und Besucher vom ersten Bildschirm bis zur Anmeldung führen. Vorher hingen Unternehmenswebsite, Blog und die Zentrale für kostenlose Materialien von Framer und WordPress ab.",
        "Ich habe alles in Next.js 16 mit App Router, React 19, Tailwind CSS 4 und dem eigenen Designsystem Midas UI neu gebaut. Die Startseite hat einen Hero mit dem Dozenten, ein Karussell mit den Plänen und Preisen jedes Kurses, die Methode in drei Schritten, eine 15-Tage-Garantie, häufige Fragen und einen Support-Block.",
        "Jede Zertifizierung hat ihre eigene Verkaufsseite mit den Schritten zum Beherrschen des Stoffs, dem Plan und dem Preis. Dazu kommen Seiten für den Kurs Marktüberblick, das Abo mit allen Kursen, die Kombis, Über uns, den HP-12C-Kurs und ein Kontaktformular. Insgesamt umfasst die Migration 21 Hauptseiten und mehr als 110 indexierte URLs.",
        "Ich habe mich um Core Web Vitals, technisches SEO, Barrierefreiheit, Animationen mit GSAP und Three.js und das durchgängige Tracking mit GA4, Meta Ads (CAPI) und Google Ads gekümmert, synchronisiert mit Checkout und Verkaufsdatenbank. Die Website nutzt Supabase und Resend, und die Domain läuft über Cloudflare.",
        "Ich bin seit Mai 2026 der Full-Stack-Entwickler des Unternehmens. Der Hub ist das zentrale System des Betriebs, und der MCP-Server, den ich gebaut habe, hat diese Zentrale für KI-Agenten geöffnet und den AI-First-Betrieb vorangetrieben. Heute nutzen die Teams CS, Marketing, Führung/Management und Technologie den MCP täglich, mit mehr als 17 Tsd. Aufrufen. Die Screenshots zeigen die öffentliche Website, nur mit öffentlichen Seiten. Die Hub-Bildschirme und die Lernplattform erscheinen hier nicht.",
      ],
    },
    "t2-blog": {
      summary:
        "Öffentlicher Blog von T2 mit Artikeln und Leitfäden zu Finanzzertifizierungen, Karriere und Markt, mit redaktionellem Highlight, Suche, Filter nach Zertifizierung und angenehmem Lesen auf dem Handy. Ich habe den Blog von WordPress nach Next.js 16 migriert, mit dem Designsystem Midas UI und starkem technischem SEO.",
      points: [
        "Der Blog ist die wichtigste organische Eintrittstür von T2. Er gehört zur Migration von Website, Blog und der Zentrale für kostenlose Materialien nach Next.js und brauchte starkes technisches SEO, angenehmes Lesen auf dem Handy und einen einfachen Ablauf zum Veröffentlichen für das Team.",
        "Die Startseite beginnt mit einem redaktionellen Highlight, der Suche „Was möchtest du lernen?“, der Liste der neuesten Beiträge und einem Artikelraster mit Filter nach Zertifizierung (CPA, CPRO-R, CPRO-I, CFP und ANCORD) und Seitennavigation.",
        "Jeder Artikel hat ein seitliches Inhaltsverzeichnis („Direkt zum Thema“), Autor, Datum und Lesezeit, mit JSON-LD-Schema und Open Graph, damit er bei Google und in sozialen Netzwerken gut aussieht.",
        "Die Beiträge werden im internen Panel von T2 geschrieben und veröffentlicht, und der Blog validiert die Seiten bei Bedarf neu: Ein Artikel ist in Sekunden online und bleibt als statische Seite schnell.",
        "Das Frontend habe ich in Next.js 16 mit Tailwind CSS 4 gebaut, die Beiträge kommen aus Supabase, und GA4 misst jeden Beitrag. Die Screenshots zeigen nur öffentliche redaktionelle Inhalte.",
      ],
    },
    "t2-docs": {
      title: "Kostenlose Lernmaterialien von T2",
      summary:
        "Öffentliches Portal mit kostenlosen Materialien von T2: Excel-Tabellen, PDFs und Aufgabenhefte für CPA, CPRO-R, CPRO-I, CFP und ANCORD, mit Suche und Filtern nach Zertifizierung, Thema und Format. Ich habe die Materialzentrale nach Next.js 16 mit Supabase und dem Designsystem Midas UI migriert.",
      points: [
        "T2 bietet kostenlose Lernmaterialien für alle, die sich auf Zertifizierungen vorbereiten oder den Finanzmarkt üben möchten. Das Portal bündelt alles in einem einzigen Katalog, der leicht zu durchsuchen und bei Google leicht zu finden ist, und gehörte zur selben Migration von Website und Blog nach Next.js.",
        "Jede Karte zeigt das Format (PDF oder Excel-Tabelle), das Thema, die Beschreibung, die Dateigröße und das Veröffentlichungsdatum, mit Buttons zum Öffnen der Datei und einem Link zur Lektion, die das Material erklärt. Es reicht von einem Petrobras-Backtest und einem Black-Scholes-Simulator bis zu Aufgabenheften für den CFP.",
        "Die Filter arbeiten in Echtzeit: Tabs nach Zertifizierung (CPA, CPRO-R, CPRO-I, CFP und ANCORD), Suche nach Titel oder Thema und Auswahl für Thema und Format, mit Button zum Zurücksetzen und einer leeren Ansicht, wenn nichts gefunden wird.",
        "Der Katalog kommt aus Supabase, daher veröffentlicht und aktualisiert das Team die Materialien ohne Deploy. Ich habe das Portal in Next.js 16 mit Tailwind CSS 4 und GSAP gebaut, mit dynamischer Sitemap und robots-Datei für Google und einem Layout, das auf dem Handy gut funktioniert.",
        "Die Materialien sind öffentliche Lerninhalte. Auf dem Portal und in den Screenshots erscheinen keine Daten von Lernenden.",
      ],
    },
    mirante: {
      summary:
        "Mandantenfähiges ERP mit Kassensystem, NF-e (brasilianische elektronische Rechnung) mit SEFAZ-Anbindung, Finanzen mit Kontenabgleich, Lager, Einkauf und K8 Pay für Pix und Boleto. Das größte System, das ich je gebaut habe.",
      points: [
        "Kleine und mittlere Unternehmen verwalten Verkauf, Lager, Einkauf und Finanzen oft in getrennten Tools. Mirante bringt alles in ein System, mit mehreren Firmen und Filialen im selben Konto und einem Standortwechsler oben.",
        "Verkauf: ein Kassensystem mit Zahlung und Abschluss, Aufträge mit Verkäufern und Angebote. Lager mit einem Dashboard der Produkte unter Mindestbestand oder im Minus, Katalog, Preise, Kategorien und Dienstleistungen.",
        "Steuern und Einkauf: Ausstellung und Verwaltung von NF-e mit SEFAZ-Anbindung über ein A1-Zertifikat, ein Panel der eingegangenen Rechnungen mit Bestätigung, Bestellanforderungen mit Freigabe oder Ablehnung und Wareneingang per XML, per NF-e-Schlüssel oder manuell.",
        "Finanzen: Verbindlichkeiten und Forderungen, Öffnen und Schließen der Kasse, Bankkonten mit Kontoauszügen und Abgleich, Anzahlungen, Neuverhandlung von Raten, Kostenstellen und Kontenplan. Außerdem habe ich K8 Pay, das Gateway von K8 Fintech, ins ERP integriert, um per Pix und Boleto zu kassieren.",
        "Verwaltung: ein Dashboard mit KPIs, Umsatz im Jahresvergleich und Verkaufsprognose, ein einziges Register für Kunden, Lieferanten und Mitarbeitende, Benutzer und Berechtigungen, ein exportierbares Audit-Log, globale Suche und Schnellaktionen mit Strg+K sowie anpassbares Theme, Dichte und Animationen.",
        "Ich habe das System bei ByStartup in etwa drei Monaten gebaut. Die Produktidee kam vom Kunden. Prototyp, Produktdesign, Full-Stack-Entwicklung und Infrastruktur lagen bei mir, vom Frontend über die Datenbank und die Integrationen bis zum Deployment. Die Screenshots stammen aus einem Testkonto mit fiktiven Daten.",
      ],
    },
    gatlas: {
      summary:
        "Interaktiver Atlas der Kuriositäten mit echten Daten: der Himmel an jedem Datum, die Erdbeben von heute, die andere Seite der Erde, die Geografie deines Namens und 11 weitere Expeditionen, geführt von einem Kartografen-Kater. Ohne Konto, ohne Datenserver und ohne Tracking.",
      points: [
        "Offene Daten über Himmel, Erde, Leben und menschliche Erinnerung gibt es überall, aber sie liegen in technischen Portalen und beantworten Fragen, die niemand gestellt hat. Gatlas geht den umgekehrten Weg: Jede Expedition beginnt mit einer einfachen Frage, etwa was auf der anderen Seite der Erde liegt oder wie der Himmel an deinem Geburtstag aussah, und antwortet mit Quelle, Abfragedatum und klaren Grenzen.",
        "Es gibt 15 Expeditionen in fünf Bereichen (Universum, Planet, Natur, Geschichte und Menschheit). Darunter: Antes de Mim mit der Welt an deinem Geburtstag; Mesmo Céu, das die Sterne eines Datums rekonstruiert und als Poster in PNG oder SVG ausgibt; Pulso mit den Erdbeben der letzten Stunden auf der Karte; Antípoda; Fronteiras, um die Welt zu sehen, die 1945, 1985 oder 2000 nicht mehr existierte; Xará, die Geografie eines Namens nach der IBGE-Volkszählung; und Gatélite, das Tor zu meinem anderen Satellitenprojekt.",
        "Jede Expedition folgt demselben Ablauf, damit Besucher ihn nur einmal lernen müssen: Frage, minimales Formular, anklickbare Beispiele, Ergebnis mit Einordnung, Methodik und Quellen, Speichern, Teilen und die nächste Expedition. Der Ablauf behandelt Lade-, Leer- und Fehlerzustände, und jede Karte und jedes Diagramm hat eine gleichwertige barrierefreie Tabelle.",
        "Die Seite ist statisch (Next.js-16-Export), und die Abfragen gehen direkt aus dem Browser an offene Quellen: Open-Meteo, USGS, GBIF, IBGE, Wikimedia, Internet Archive, Weltbank und CelesTrak, unter anderem. Positionen von Gestirnen, Mondphasen und der Sternenhimmel werden auf dem Gerät mit astronomy-engine und satellite.js berechnet, und die Karten nutzen d3-geo mit Natural-Earth-Daten.",
        "Es gibt ein lokales Tagebuch mit besuchten Expeditionen, Favoriten und gespeicherten Entdeckungen, mit JSON-Export und -Import, einen reproduzierbaren Teilen-Link (persönliche Daten bleiben standardmäßig außen vor), eine im Browser erzeugte PNG-Karte, globale Suche mit Strg+K und Rücksicht auf reduzierte Bewegung. Das Barrierefreiheits-Panel SeeB, mein anderes Projekt, ist auf jeder Seite eingebunden.",
        "Das Design ist ein offener Himmel mit aufgehender Erde: schmale Schrift, eine Karte mit Eckklammern für jedes Werkzeug, ein Farbpaar pro Bereich und eine Fußzeile mit einem riesigen Kater, dessen Augen dem Cursor folgen. SEO war von Anfang an eingeplant, mit eigenen Metadaten und Open-Graph-Bild für jede Expedition, JSON-LD, Sitemap und Manifest. Ein persönliches Open-Source-Projekt unter MIT-Lizenz.",
      ],
    },
    carretel: {
      summary:
        "Mein eigenes SaaS für Nähwerkstätten: Es erfasst den Zuschnitt, belegt die Lieferung und kassiert per Pix vom Handy aus, auch bei schwachem Empfang. Zweisprachig, auf Portugiesisch und Spanisch.",
      points: [
        "Inhaber von Nähwerkstätten, viele aus der bolivianischen Gemeinschaft in São Paulo, verwalten Zuschnitte, Lieferungen und Zahlungen im Notizbuch und auf WhatsApp. Bei Streit über Menge oder Preis lässt sich nichts beweisen. Carretel löst das mit drei Verben: erfassen, belegen und kassieren.",
        "Erfassen: Ein eingehender Zuschnitt wird mit Foto, per Sprache diktierter Menge und Preis, Größenraster, Frist und Zubehör erfasst, und die Produktion wird nach Person, Arbeitsschritt und Maschine erfasst. Belegen: Ein öffentlicher Link zeigt Fotos, Raster, Betrag und einen Prüfcode, und der Kunde bestätigt per WhatsApp, ohne ein Konto anzulegen. Die Bestätigung speichert Uhrzeit, Browser und IP und bleibt unveränderlich in der Datenbank.",
        "Kassieren: Der Bildschirm zeigt, wer wie viele Tage schuldet, erstellt eine versandfertige WhatsApp-Nachricht mit Pix Copia e Cola und QR-Code (BR Code mit CRC16, im Projekt selbst geschrieben) und akzeptiert volle oder Teilzahlungen. Dazu gibt es eine wöchentliche Abrechnung mit zweisprachiger Quittung, einen Rechner für einen fairen Stückpreis, Datenexport gemäß LGPD und das Löschen des Kontos.",
        "Die App ist offline first: Aktionen landen in einer idempotenten Warteschlange in IndexedDB und werden synchronisiert, sobald das Signal zurück ist, mit Service Worker und Installation als PWA. Sie ist mandantenfähig, mit Isolation pro Werkstatt, getestet gegen ein echtes Postgres.",
        "Abonnements laufen über AbacatePay, mit einem per HMAC-SHA256 validierten Webhook. Die Oberfläche folgt WCAG 2.2 AA, mit großen Touch-Zielen und eingebautem SeeB, und das Projekt hat Tests mit Vitest, Property-Tests mit fast-check und Barrierefreiheitstests mit Playwright und axe.",
        "Es ist mein eigenes Produkt, von der Idee über die Spezifikation und das Design bis zum Code. Es ist im Pre-Launch.",
      ],
    },
    gatelite: {
      summary:
        "Die Erde von heute, von oben gesehen: Wähle einen Ort und sieh das Satellitenbild des Tages, welche Satelliten darüber geflogen sind, wie er sich seit 2000 verändert hat und was gerade in der Nähe passiert. Alles mit offenen NASA-Daten, ohne Login und ohne Datenbank.",
      points: [
        "Der Name verbindet gato (Katze) und satélite (Satellit). Die Satellitenbilder der NASA sind offen, aber auf technische Portale verstreut. Gatélite bündelt sie auf einer Website, gemacht für alle, die ihr Viertel, ihre Stadt oder den ganzen Planeten von oben sehen wollen.",
        "Erkunden: ein Globus mit dem täglichen Mosaik der NASA-Satelliten (VIIRS und MODIS), Landsat und Sentinel mit 30 m, Infrarot, Nachtlichter, Temperatur und Rauch. Wenn der Zoom über das hinausgeht, was das Tagesbild zeigen kann, wechselt die Karte von selbst zu einer hochauflösenden Ebene, auf der man Häuser, Blöcke und den Cristo Redentor sieht. Die ganze Ansicht steckt in der URL.",
        "Der Tab Wetter zeigt die letzten 14 Tage des Ortes nebeneinander und schätzt die Bewölkung jedes Tages anhand der Bildfarbe, mit Sonnenauf- und -untergang. Überflüge von 14 Satelliten in den letzten und nächsten 24 Stunden werden im Browser berechnet, mit SGP4 in einem Web Worker. Außerdem gibt es einen Zeitraffer desselben Tages im Jahr seit 2001 und ein Vorher-Nachher mit verschiebbarem Vorhang.",
        "Der Planet jetzt: eine Weltkarte mit Tag und Nacht in Echtzeit, Stadtlichtern, der Live-Satellitenflotte, aktiven Naturereignissen (Brände, Stürme, Vulkane und Eisberge) und Fotos der EPIC-Kamera, aufgenommen aus 1,5 Millionen km Entfernung.",
        "Kein Konto, keine Datenbank: Die URL speichert die Ansicht, das Gerät die gespeicherten Orte, und der Server cacht nur die externen APIs. Die Domäne (Umlaufbahnen, Wolken, Sonne und Ereignisse) besteht aus reinen Regeln, getestet mit Vitest. Es ist ein Open-Source-Privatprojekt unter MIT-Lizenz und ohne offizielle Verbindung zur NASA.",
        "Es ist außerdem Expedition 15 von Gatlas, meinem Atlas der Kuriositäten, und das Repository hat einen einzigen Befehl (verificar), der Typprüfung, Tests und Build ausführt.",
      ],
    },
    "merry-office": {
      summary:
        "Ein virtuelles 2D-Büro auf einem Piratenschiff, in dem ich meine Agenten live bei der Arbeit sehe: die Claude-Code-Sitzungen und die Bots meines Teams. Jede Figur zeigt ihre aktuelle Aktion in einer Sprechblase, und der Himmel folgt der Uhrzeit von São Paulo.",
      points: [
        "Ich nutze mehrere KI-Agenten gleichzeitig und wollte auf einem einzigen Bildschirm sehen, wer arbeitet, wer fertig ist und wer mich braucht. Merry Office macht daraus ein seitlich aufgeschnittenes Schiff wie ein Puppenhaus: Jeder Bot hat seinen Raum, jedes Claude-Code-Projekt wird ein kleines Boot, das daneben segelt, und jede Sitzung wird ein Besatzungsmitglied darauf.",
        "Jede Figur zeigt in einer Sprechblase, was sie gerade tut, mit einem animierten Zustand: arbeitet, denkt nach, wartet auf dich, Fehler, untätig oder fertig. Die Claude-Code-Sitzungen kommen über Hooks (PreToolUse, PostToolUse, Notification, Stop und SubagentStop), und der Status der entfernten Bots kommt über einen Cloudflare Worker.",
        "Der Umschalter in der Ecke wechselt zwischen drei Ansichten: Schiff, Board und Liste. Das Board hat eine Spalte pro Zustand, vom dringendsten bis zu den untätigen, und die Liste ist eine Tabelle, die nach Name, Ort, Zustand oder Zeit sortiert. Beide haben Filter und eine Suche nach Name, Boot oder Aktion.",
        "Wenn eine Sitzung um Erlaubnis bittet, erscheint die Anfrage im Panel mit dem Befehl und den Schaltflächen Genehmigen und Ablehnen. Wenn ich nicht antworte, geht die Anfrage zurück an das Terminal von Claude Code. Das Panel jeder Sitzung zeigt außerdem die zuletzt genutzten Werkzeuge, Fehler und kurze Ausschnitte der Anfragen und Antworten.",
        "Die Taste M öffnet das Logbuch mit der Tagesübersicht: erledigte Aufgaben, Claude-Sitzungen, aktive Bots und wer mich braucht. Der Tab-Titel zeigt, wie viele warten, und eine Glocke meldet mit Ton und Benachrichtigung, wenn jemand zu warten beginnt oder einen Fehler hat. Der Himmel folgt der Uhrzeit von São Paulo, mit Sonnenuntergang, Sternen und nachts leuchtenden Laternen.",
        "Das Frontend ist React 19 mit PixiJS, und der lokale Server nutzt Hono mit SSE für Echtzeit. Die gesamte Grafik ist in Code gezeichnet. Es läuft nur auf localhost, ohne Telemetrie, und lässt sich mit Docker starten. Die Screenshots stammen aus dem Demo-Modus mit Beispieldaten. Es ist ein persönliches Open-Source-Projekt unter MIT-Lizenz.",
      ],
    },
    insightdesk: {
      summary:
        "Fallstudie aus dem Studium, im Fach Grundlagen des Projektmanagements: die Planung eines digitalen Produkts mit generativer KI, das Kundenservice-Gespräche liest und die wichtigsten Themen aufzeigt, mit Lean Canvas, Roadmap und Risikomatrix.",
      points: [
        "Die Aufgabe war, ein Produkt mit generativer KI zu planen, nicht zu programmieren, für einen Kunden mit Tausenden von Support-Tickets, Chats und E-Mails, der die kritischen Themen nicht priorisieren und keine schnellen Aktionspläne erstellen kann.",
        "Der Vorschlag ist InsightDesk: Jede Woche schickt das Team die Service-Gespräche als CSV und bekommt die wichtigsten Themen nach Priorität zurück, mit 3 echten Beispielen und einer vorgeschlagenen Maßnahme für jedes. Die KI schlägt vor, der Mensch entscheidet.",
        "Die Planung folgt dem Entscheidungsweg einer Führungskraft: Problem und Wert im Lean Canvas, Zuschnitt des MVP mit MoSCoW-Priorisierung, Roadmap mit 3 Phasen über 16 Wochen und Entscheidungstoren, Lebenszyklus von der Entdeckung bis zur Weiterentwicklung und eine Matrix der Projekt- und KI-Risiken mit Minderung, Notfallplan und Verantwortlichen.",
        "Die zentrale Entscheidung war, die Qualität der KI mit echten Daten zu prüfen, bevor gebaut wird, denn das größte Risiko ist nicht die Programmierung, sondern dass die KI nicht zuverlässig genug ist, damit das Team auf ihrer Basis handelt.",
        "Die Tafeln wurden auf einer GitHub-Pages-Website veröffentlicht, zusammen mit dem Theoriedokument und dem MVP-Dokument. Alle Zahlen sind Planungsschätzungen, keine gemessenen Ergebnisse.",
      ],
      alts: [
        "Lean Canvas von InsightDesk mit der Produktvision auf einer Seite",
        "Visuelle Roadmap von InsightDesk mit 3 Phasen über 16 Wochen",
        "Risikomatrix von InsightDesk mit 6 Risiken und 6 Verantwortlichen",
        "Startseite von InsightDesk mit Links zu den Tafeln und Dokumenten",
      ],
    },
    "unicorp": {
      summary:
        "Website einer Schule für Kurse im Gesundheitsbereich in São Paulo, mit den 29 Kursen, dem Praktikum, Erfahrungsberichten, Standorten und der Voranmeldung. Ein Projekt, das nur zu Studienzwecken entwickelt wurde: Es ist nicht die offizielle Website von Unicorp und hatte keinen kommerziellen Zweck. Alle Bildrechte liegen vollständig bei der Schule (Unicorp).",
      notice:
        "Projekt, das nur zu Studienzwecken entwickelt wurde. Es ist nicht die offizielle Website von Unicorp und hatte keinen kommerziellen Zweck. Alle Bildrechte liegen vollständig bei der Schule (Unicorp).",
      points: [
        "Dieses Projekt wurde nur zu Studienzwecken entwickelt. Es ist nicht die offizielle Website von Unicorp und hatte keinen kommerziellen Zweck. Alle Bildrechte, Fotos, das Logo und weitere visuelle Materialien liegen vollständig bei der Schule (Unicorp).",
        "Die Website stellt die Schule vor und führt Besucher zur Voranmeldung. Die Startseite beginnt mit der Überschrift Kurse im Gesundheitsbereich mit garantiertem Praktikum und den Schaltflächen Voranmeldung starten und Die 29 Kurse ansehen, mit Abkürzungen zum Sekretariat über WhatsApp.",
        "Im Kursbereich kann man nach Art filtern (technisch, beruflich, Weiterbildung und Erwachsenenbildung) oder nach Namen suchen, und jeder Kurs hat eine eigene Seite mit Format, Standort, Klassenfoto und dem Weg zur Voranmeldung.",
        "Weiter unten folgen das garantierte Praktikum im Gesundheitsbereich mit Fotos der Klassen, der Abschnitt über die Schule, Erfahrungsberichte von Schülern, die Standorte in São Paulo, João Pessoa und Rio Branco und die häufigen Fragen.",
        "Die Voranmeldung 2027 hat ein Formular mit Name, WhatsApp, E-Mail, gewünschtem Kurs und bevorzugter Schicht, das die Nachricht erstellt, mit der das Sekretariat den Platz über WhatsApp bestätigt.",
        "Ich habe die Website mit Next.js 16, React 19, TypeScript und Tailwind CSS 4 gebaut und auf Vercel veröffentlicht, mit einem Layout für Handy und Computer.",
      ],
    },
    "helena-duarte": {
      summary:
        "Website einer fiktiven Lehrerin für Portugiesisch, Aufsatzschreiben, Englisch und Latein, mit animiertem Maskottchen, Tag- und Nachtdesign und Audio in sechs Sprachen.",
      points: [
        "Projekt für akademische Zwecke und zum Lernen. Es ist die Website einer fiktiven Privatlehrerin, Profª Helena Duarte, die Portugiesisch, Aufsatzschreiben, Englisch und Latein unterrichtet.",
        "Die Seite hat einen animierten Einstieg, in dem das Maskottchen Cachola einen Garten gießt, eine Schaltfläche zum Wechseln zwischen Tag und Nacht, einen Sprachenbereich mit Audioaussprache (Portugiesisch, Englisch, Norwegisch, Schwedisch, Latein und Altgriechisch) und eine Aufsatzkorrektur nach den fünf Kompetenzen des Enem.",
        "Im Footer ist das Maskottchen auf einem Canvas mit Tausenden von Haaren gezeichnet.",
        "Das Kontaktformular prüft die Eingaben und zeigt eine Bestätigung an, dient aber nur zur Demonstration und verschickt keine Nachrichten. Die Fotos der Lehrerin sind illustrativ und zeigen eine fiktive Person.",
      ],
      alts: [
        "Startseite von Profª Helena Duarte im Tagdesign, mit einem illustrativen Porträt der Lehrerin und dem Maskottchen Cachola",
        "Startseite von Profª Helena Duarte im Nachtdesign, mit dunklem Hintergrund und Sternen",
        "Sprachenbereich mit der Aussprache desselben Wortes in sechs Sprachen",
        "Aufsatzbereich mit einem nach den fünf Kompetenzen des Enem korrigierten Text",
        "Bereich über die Lehrerin, der die fiktive Lehrerin vorstellt",
        "Footer mit dem Maskottchen Cachola, auf einem Canvas mit Tausenden von Haaren gezeichnet",
      ],
    },
    diamond: {
      summary:
        "Studienwebsite in Webflow für DIAMOND, eine fiktive Agentur für Design, Marke und Technologie. Das Motto lautet: Wir schleifen Ideen, bis sie zu Marken von hohem Wert werden. Ein akademisches Projekt ohne echten Kunden.",
      points: [
        "Dieses Projekt wurde nur zu Studienzwecken entwickelt. DIAMOND ist eine fiktive Agentur für Design, Marke und Technologie, und die Website hatte keinen kommerziellen Zweck.",
        "Die Startseite öffnet im dunklen Thema, mit der Überschrift Wir schleifen Ideen, bis sie zu Marken von hohem Wert werden, dem Menü Leistungen, Arbeiten, Über uns, Blog und Kontakt und der Schaltfläche Angebot anfordern.",
        "Die Abschnitte zeigen, was das Studio macht, eine Auswahl an Arbeiten, die Über-uns-Seite mit Zahlen und Unterschieden, das Design-Tagebuch und den Kontakt mit dem Band Lass uns reden. Das Popup Erzähl uns deine Idee fragt nach Name, Telefon, E-Mail und dem Projekt.",
        "Es gibt eine eigene 404-Seite mit dem Hinweis Seite nicht gefunden und der Schaltfläche Zurück zur Startseite. Die Fußzeile macht klar, dass es ein fiktives Studienprojekt ist.",
        "Ich habe die Website in Webflow mit Webflow CMS gebaut, ausgehend von der Vorlage Nutshell von elemis, angepasst im dunklen Thema #12181A mit den Schriften Urbanist und Playfair Display.",
        "Jeder neue Lead löst eine E-Mail-Warnung aus und geht per Webhook an Google Apps Script, das den Kontakt in Google Sheets mit Status Neu, Notizen und Herkunft speichert.",
      ],
    },
    "rogue-one": {
      summary:
        "Interaktive Star-Wars-Website in WordPress für die Prüfung im Fach GCW an der ETEC Parque Belém. Das Thema ist Rogue One, von der Rebellion zur Macht, mit Quiz, 3D-Modell von R2-D2, Figuren, Zeitleiste, Artikeln und Soundtrack.",
      points: [
        "Rogue One Project ist eine thematische Star-Wars-Website, gebaut in WordPress für die Prüfung im Fach GCW an der ETEC Parque Belém. Die Idee ist, Design, multimediale Inhalte und Fandom in einem Erlebnis zu verbinden, für alle, die über die Oberfläche der Macht hinausgehen wollen.",
        "Die Startseite öffnet mit dem Aufruf Erkunde das Star-Wars-Universum über einer Collage der Saga, und der Player des Soundtracks Battle of the Heroes sitzt in der Ecke.",
        "Im Abschnitt Über uns erscheint das 3D-Modell von R2-D2. Der Abschnitt Stimmen der Galaxis stellt Anakin Skywalker, Luke Skywalker, Cassian Andor und Ahsoka Tano vor.",
        "Die Seite Universum bringt die galaktische Zeitleiste, beginnend mit Star Wars: Abenteuer der jungen Jedi. Das Quiz fragt nach Planeten, Jedi-Meistern und der Serie Andor.",
        "Das Holocron sammelt Artikel wie Tales of the Empire und die Geschichte von Ahsoka Tano. Das Menü führt auch zu Quiz, Universum, Holocron und Kontakt.",
      ],
    },
    "fireflies-of-hope": {
      summary:
        "Akademischer Blog an der ETEC Parque Belém, die erste Erfahrung mit WordPress. Ein einladender Raum für echte Geschichten über das Überwinden von Depression und emotionalen Schwierigkeiten, mit dem Motto Wege erhellen, Hoffnung teilen.",
      points: [
        "The Fireflies of Hope entstand an der ETEC Parque Belém als erste praktische Erfahrung mit WordPress. Die Website ist ein sicherer Raum für Geschichten vom Überwinden, für Reflexion und emotionale Unterstützung.",
        "Die Startseite öffnet mit der Überschrift Wege erhellen, Hoffnung teilen und einer Illustration von Glühwürmchen in der Dämmerung. Das Menü führt zu Berichten, Materialien, Über uns und Kontakt.",
        "Der Bereich der Berichte zeigt Texte wie Die Kraft der Resilienz, Meer der Gedanken und Neuanfänge, mit klarem Lesen und Karten in zwei Spalten.",
        "Jeder Bericht öffnet eine eigene Seite, mit Titelbild und dem laufenden Text. Die Seite Über uns erzählt die Geschichte und den Zweck des Projekts.",
        "Der Abschnitt Eine Quelle der Hoffnung fasst die Plattform zusammen: Geschichten teilen und lesen, sich mit Menschen verbinden, die den Weg verstehen, und Ressourcen für die psychische Gesundheit finden. Der Fokus lag auf einladender Navigation, Auswahl der Berichte und Unterstützungsmaterial.",
      ],
    },
    gatoterra: {
      summary:
        "Ein unabhängiges Umweltobservatorium für Brasilien: die aktuellen Brandherde, Entwaldungswarnungen, der Rauch, der deine Gemeinde erreicht, und das Gedächtnis des Waldes, mit offenen Daten und der Quelle jeder Zahl im Blick, geführt von einer Wächterkatze. Kein Konto, kein Datenserver und kein Tracking.",
      points: [
        "Daten zu Feuer, Entwaldung, Luft und Biodiversität in Brasilien sind öffentlich, liegen aber in technischen Portalen von INPE, IBGE und NASA. Gatoterra macht daraus Erlebnisse, die jeder versteht, ohne die Sorgfalt derer zu verlieren, die die Daten erheben: Jede Zahl zeigt Quelle, Zeitraum, Einheit und das, was sie nicht aussagt.",
        "Es gibt 18 Erlebnisse in fünf Bereichen. Monitor: Terra em Chamas mit den Brandherden der letzten Stunden, Para Onde Vai a Fumaça?, ein Brandpanorama, DETER-Warnungen und die Brandgeschichte seit 2003. Gedächtnis: O Que Já Foi Verde, Relógio da Floresta, Memória da Terra mit PRODES nach Biom, Bundesstaat und Gemeinde, und das Arquivo de Cicatrizes. Territorien: die sechs Biome, Meu Território, A Dimensão da Perda und Água que permanece. Leben: Habitantes Esquecidos, A Natureza Resiste und fragmentierte Wälder. Und Wissenschaft mit Methodik, Quellen, Glossar und einem Datenlabor in CSV und JSON.",
        "Es gilt ein wissenschaftlicher Vertrag, den keine Seite bricht: fehlende Daten sind nicht null, ein Brandherd ist kein Waldbrand, eine Warnung ist keine Jahresrate, ein Biom ist nicht Amazônia Legal, und Schätzungen tragen ein Schätzungssiegel. Jedes Erlebnis hat Quelle, Zeitraum, Methode, Fehlerzustand und eine barrierefreie Alternative.",
        "Die Seite ist statisch (Next.js-16-Export): Abfragen gehen direkt vom Browser an INPE (Queimadas und TerraBrasilis), IBGE, Open-Meteo, NASA und GBIF, und lange Zeitreihen werden per Skript aggregiert und als JSON veröffentlicht. Die Karten nutzen d3-geo, mit Brasilien, den Bundesstaaten und Biomen vorprojiziert als SVG. Es gibt kein Konto, keinen Datenserver, keine Werbung und kein Tracking, und die Seite fragt nie nach deinem Standort.",
        "Das Design ist ein Wald, der sich öffnet: Die Startseite beginnt mit einer stillen Landschaft im Nebel, und beim Scrollen wächst ein Fenster lebendigen Waldes, bis es den Bildschirm füllt. Die Inhalte liegen auf Papierblättern über einem nachtgrünen Rahmen, und im Footer steht die Wächterkatze auf einer gepunkteten Bergkette mit ziehendem Nebel, dieselbe Silhouette wie bei Gatlas und Gatélite, mit einem Spross auf dem Kopf.",
        "Es vervollständigt die Gatolab-Trilogie: Gatélite beobachtet, Gatlas entdeckt und Gatoterra bewahrt. Das Barrierefreiheits-Panel SeeB, mein anderes Projekt, ist eingebaut, der Code nutzt striktes TypeScript mit Tests über node --test, und es ist ein persönliches Open-Source-Projekt unter MIT-Lizenz.",
      ],
    },
    cresce: {
      summary:
        "Verwaltungs-SaaS für Kleinst- und Kleinunternehmen. Ich habe das Produkt in Next.js 16 neu geschrieben und die Infrastruktur zu Neon und Vercel verlegt.",
      points: [
        "Das SaaS Cresce+ organisiert Lager, Verkauf, Aufgaben und Team von Kleinst- und Kleinunternehmen. Die vorherige Version war auf Azure, Railway und Hostinger verteilt, teuer im Betrieb und schwer weiterzuentwickeln.",
        "Ich habe die Anwendung als Full-Stack-Next.js-16-App mit App Router und Tailwind CSS neu geschrieben, mit Authentifizierung und Zahlungen über Mercado Pago.",
        "Ich habe die Datenbank zu Neon PostgreSQL und die Anwendung zu Vercel migriert und die Domain zentralisiert.",
        "Außerdem habe ich die Unternehmenswebsite der Beratung gebaut, die eine eigene Karte hat.",
      ],
    },
    xerox: {
      summary:
        "Produktionssystem für Copyshops, das Papierkassenzettel und Tabellen durch digitale Erfassung, automatisches Lager und Berichte in Excel und PDF ersetzt hat.",
      points: [
        "In vielen Copyshops wird jeder Auftrag auf einem Papierzettel notiert und am Ende des Tages in einer Tabelle addiert. Das führt zu Fehlern, verlorener Historie und keiner Lagerkontrolle. Xerox Manager ersetzt diesen Ablauf durch ein einfaches, nachvollziehbares Echtzeitsystem.",
        "Der Mitarbeiter gibt den Produktcode ein, Name und Preis füllen sich von selbst. Er passt Menge und Preis an, bestätigt, und der Bestand sinkt automatisch. Änderungen und Löschungen sind nur am selben Tag erlaubt.",
        "Der Admin verwaltet Mitarbeitende, Produkte und Lager, mit Warnung bei niedrigem Bestand und manueller Korrektur, und erstellt Berichte nach Zeitraum mit Produktion pro Mitarbeiter und Lagerverbrauch, exportiert nach Excel mit drei Tabs und als PDF.",
        "Sicherheit wurde sorgfältig behandelt: Passwörter mit bcrypt, JWT-Sessions in einem httpOnly-Cookie mit einer widerrufbaren Session-Tabelle, Berechtigungsprüfung in jeder Server Action und mit Zod validierte Filter.",
        "Es ist eine Demoversion, die derselben Logik folgt wie das System in Produktion. Ich habe alles gebaut, von der Datenbank bis zur Oberfläche, mit integriertem SeeB.",
      ],
    },
    somnus: {
      summary:
        "App zum Erfassen der Schlafstunden und Erkennen von Mustern: Durchschnitt, beste und schlechteste Nacht und Verlaufsdiagramme, mit Konto pro Person und eingebauter Barrierefreiheit.",
      points: [
        "Wer besser schlafen will, braucht einfache, regelmäßige Daten, keine Apps voller ungenutzter Funktionen. Somnus macht eine Sache gut: geschlafene Stunden erfassen und auswerten.",
        "Der Ablauf ist direkt: anmelden, die Nacht erfassen und die Auswertung sehen. Das Dashboard zeigt Schlafdurchschnitt, beste und schlechteste Nacht, die komplette Historie und Verlaufsdiagramme.",
        "Die Authentifizierung nutzt Clerk, und jede Person sieht nur ihre eigenen Daten. Das Backend läuft auf Next.js Server Actions, durchgehend typisiert mit Prisma und PostgreSQL auf Neon.",
        "Barrierefreiheit war von Anfang an Pflicht, mit integriertem SeeB. Ich habe das Projekt allein umgesetzt, von der Datenbank bis zum Deployment auf Vercel.",
      ],
    },
    bicus: {
      summary:
        "App für lokale Dienstleistungen, Produkte, Vermietungen und Geschäfte, mit Karte, Chat und hervorgehobenen Anzeigen, bezahlt per Pix, Karte oder Boleto. Im App Store, bei Google Play und im Web.",
      points: [
        "Bicus bringt Dienstleistungen, Produkte, Vermietungen und Geschäfte der Stadt in eine App, mit Suche nach Entfernung und verifizierten Anbietern.",
        "Die App zeigt Anzeigen auf einer Karte, mit Standortwahl und Adresssuche, und hat einen integrierten Chat, um direkt mit dem Anbieter zu klären.",
        "Anbieter können eine Anzeige hervorheben. Die Zahlung läuft über Mercado Pago, per Pix, Karte oder Boleto, und die Hervorhebung aktiviert sich nach der Bestätigung von selbst. Die App empfängt oder speichert keine Kartendaten.",
        "Eine einzige Expo- und React-Native-Codebasis erzeugt die iOS- und Android-Apps und die Webversion. Die Produktidee kam vom Kunden. Prototyp, Produkt, Full-Stack-Entwicklung und Infrastruktur lagen bei mir.",
      ],
    },
    apertou: {
      summary:
        "Marktplatz, über den stationäre Geschäfte per Handy verkaufen, mit App, Händlerpanel und Admin-Panel. Pix oder Karte, automatische Aufteilung pro Geschäft und Bestellungen zum Anprobieren vor dem Kauf.",
      points: [
        "Geschäfte im Viertel verlieren Umsatz, weil sie nicht auf dem Handy der Kunden sind, und ein eigener Onlineshop ist teuer. Apertou Comprou bringt diese Geschäfte in einen lokalen Marktplatz, mit Lieferung nach Hause oder Abholung im Laden.",
        "Kunden kaufen über App oder Website, sprechen im Chat mit dem Geschäft und können Artikel zum Anprobieren anfordern, bevor sie bezahlen, mit einer Probe-Bestellung. Bezahlt wird per Pix oder Karte.",
        "Jedes Geschäft hat ein Empfängerkonto bei Pagar.me, und der Betrag jedes Verkaufs wird automatisch aufgeteilt und auf das Bankkonto des Händlers überwiesen. Das Panel führt durch die Bankdaten und verhindert, dass das Geschäft live geht, bevor alles vollständig ist.",
        "Das Produkt hat drei Teile: die Kunden-App, das Händlerpanel und den Marktplatz-Admin mit Auswertungsdiagrammen. Die Idee kam vom Kunden. Ich habe Prototyp, Produkt, Full-Stack-Entwicklung und Infrastruktur gemacht.",
      ],
    },
    junto: {
      summary:
        "App und Website, um offene Lauftreffs in deiner Nähe zu finden, erstellt von echten Menschen. Man sieht, wer kommt, sagt zu und erstellt eigene Läufe. Im Web, bei Google Play und im App Store.",
      points: [
        "Allein laufen demotiviert, und Verabredungen im Gruppenchat klappen nicht immer. Junto zeigt offene Läufe in deiner Nähe, erstellt von echten Menschen. Das Versprechen des Produkts: Finde jemanden, lauft zusammen.",
        "Man sieht, wer kommt, sagt zu, tritt dem Chat des Laufs bei, checkt am Treffpunkt ein und erstellt eigene Läufe mit Ort, Tag und Tempo. Läufe erscheinen nach Viertel und Uhrzeit, mit einem Filter für Läufe nur für Frauen. Die App ist kostenlos, ohne Karte.",
        "Die Seite behandelt die Sicherheit beim Treffen: verifizierte Identität, offene Liste der Zusagen, Live-Tracking mit einer Vertrauensperson, automatischer Check-out und Notfallknopf. Laufgruppen und Trainingsteams haben eine Seite, einen Kalender und offene Läufe. Die Beta ist in Rio de Janeiro geöffnet.",
        "Im App Store und bei Google Play heißt die App „junto: companhia para correr“. Die Produktidee kam vom Kunden. Prototyp, Produkt, Full-Stack-Entwicklung und Infrastruktur waren meine Arbeit.",
      ],
    },
    voxx: {
      summary:
        "Website der Agência Voxx, einer Digitalmarketing-Agentur in Itapetininga, mit Animationen in Framer Motion und einem Kontaktformular, das E-Mails versendet.",
      points: [
        "Die Agentur brauchte eine Website, die ihre Arbeit mit derselben visuellen Qualität zeigt, die sie ihren Kunden liefert, ohne auf dem Handy schwer zu sein.",
        "Die Seite stellt Planung, Social Media, visuelle Identität und bezahlten Traffic vor, mit Einstiegs- und Scroll-Animationen in Framer Motion.",
        "Ich habe sie in Next.js 16 mit App Router, Tailwind CSS und Google-Schriften (Besley und DM Sans) gebaut. Das Formular versendet E-Mails über Resend mit Nodemailer, und Google Analytics kommt über @next/third-parties.",
      ],
    },
    jotape: {
      summary:
        "Onlineshop für Original-Uhren, als Freelance-Auftrag umgesetzt: Katalog nach Marke, Suche, Bezahlung per Pix oder Karte über Mercado Pago, Bestellverfolgung und WhatsApp.",
      points: [
        "Ein Geschäft für Original-Uhren, das einen eigenen Onlineshop brauchte, in dem Kunden selbstständig und jederzeit kaufen.",
        "Der Katalog ist nach Marken geordnet, mit Suche, Produktseiten und Warenkorb. Bezahlt wird direkt auf der Website, per Pix oder Kreditkarte, abgewickelt über Mercado Pago.",
        "Kunden verfolgen ihre Bestellung auf der Website und sprechen per WhatsApp mit dem Geschäft. Der Shop lässt sich auch als App aufs Handy installieren. Die Idee zum Shop kam von mir, und ich habe den Rest übernommen: Prototyp, Produkt, Full-Stack-Entwicklung und Infrastruktur.",
      ],
    },
    econverse: {
      summary:
        "Technischer Test aus einem Bewerbungsverfahren für eine Front-End-Entwicklerstelle: ein Produktschaufenster von Econverse, das eine externe API nutzt, mit Kategorie-Tabs, Karussell und Detailfenster mit Mengensteuerung.",
      points: [
        "Der Test verlangte ein Schaufenster, das dem Layout von Econverse treu bleibt und die Produkte aus einer externen API lädt. Ich habe es mit React, TypeScript und Vite gebaut und mit Sass gestaltet.",
        "Die Produkte kommen über Axios aus der API, und die Antwort wird mit Zod geprüft, bevor sie auf dem Bildschirm erscheint. TanStack Query übernimmt die Anfragen und speichert die Daten 5 Minuten im Cache.",
        "Das Schaufenster „Produtos relacionados“ hat Kategorie-Tabs und ein Karussell. Ein Klick auf ein Produkt öffnet ein Fenster mit Foto, Preis, Beschreibung, Mengensteuerung und Kaufbutton.",
        "Das Layout ist responsiv, und die Seite achtet auf Barrierefreiheit mit ARIA, Tastaturnavigation und semantischem HTML.",
      ],
      alts: [
        "Startseite des Econverse-Schaufensters mit dem Black-Friday-Banner und den Kategorien",
        "Schaufenster mit verwandten Produkten, Handy-Karten, Preisen und Ratenzahlung",
        "Fenster mit Produktdetails, Mengensteuerung und Kaufbutton",
      ],
    },
    seeb: {
      summary:
        "Open-Source-Widget und -Erweiterung für Barrierefreiheit, entstanden in meinem Abschlussprojekt. Mit einer Zeile Script bekommt jede Website Kontrast, Farbenblindheitsfilter, Vorlesefunktion und mehr, ohne Daten zu sammeln.",
      points: [
        "Viele Menschen mit Sehschwäche, Farbenblindheit oder ADHS stoßen beim Lesen im Web auf Hürden, und die meisten Websites bieten keinerlei Anpassung. SeeB begann als kostenlose Chromium-Erweiterung und wurde auch zu einem Widget, das jede Website mit einer Zeile einbinden kann.",
        "Das Panel vereint Filter für Protanopie, Deuteranopie, Tritanopie und Monochrom, hohen Kontrast, Farbumkehr und Dunkelmodus, größere Schrift, Abstände, fette Schrift, unterstrichene und hervorgehobene Links, Leselineal und Lesefokuslinie, Helligkeit und Sättigung, Ausblenden von Bildern, Stoppen von Animationen, Hervorhebung des Tastaturfokus, einen großen Cursor und eine Vorlesefunktion mit Wahl von Stimme und Tempo.",
        "Das Widget wird per CDN über Cloudflare Pages ausgeliefert, sodass jede Verbesserung bestehende Nutzer sofort erreicht. Die öffentliche Dokumentation zeigt die Einbindung in reinem HTML, Vite, Vue, Angular und Next.js mit App Router, inklusive der SSR- und Hydration-Details, die ich selbst beim Einbinden in Next.js-Projekte gelöst habe.",
        "Die Erweiterung nutzt Manifest V3, fragt nur die Berechtigungen storage und activeTab an und ist im Chrome Web Store. Es wird nichts gesammelt: Die Einstellungen bleiben im Browser.",
        "Heute ist SeeB in meine Projekte eingebaut, etwa Carretel, Xerox Manager, Somnus, Giz, Velory, das Excel-Dashboard, Agência Voxx und die Unternehmenswebsite von Cresce+ Futuro. Ich habe den technischen Teil des Abschlussprojekts an der ETEC Parque Belém umgesetzt und pflege es weiter als offenes Projekt auf GitHub.",
      ],
    },
    "domlayers-3d": {
      summary:
        "Erweiterung für Chrome und Firefox, die jede Seite als 3D-Ebenen öffnet, z-index-Probleme findet, erklärt, warum ein Element hinter einem anderen liegt, und die CSS-Korrektur direkt auf der Seite testet.",
      points: [
        "Man setzt z-index: 9999 und das Element liegt trotzdem hinten. DOMLayers 3D ist entstanden, um genau das zu lösen: Es öffnet die Seite als Stapel von 3D-Ebenen und zeigt, was was verdeckt.",
        "Die Erweiterung findet die Fehler selbst, etwa einen z-index, der in einer Box gefangen ist, einen z-index ohne Wirkung oder ein Menü, das durch overflow abgeschnitten wird, und erklärt jeden in einem Satz, zum Beispiel: „Der z-index 9999 von #period-menu gilt nur innerhalb von #toolbar“.",
        "Sie schlägt das CSS für die Korrektur vor und testet es auf der Seite: Sie wendet es an, macht einen neuen Screenshot, prüft, ob es funktioniert hat, und lässt einen das CSS kopieren oder rückgängig machen. Sie warnt auch vor Nebenwirkungen und sagt, was sonst noch den Platz wechseln würde.",
        "In 3D kann man drehen, zoomen, von oben oder von der Seite schauen und nach Stapelkontext filtern, mit Tastenkürzeln. Beim Schließen verschwindet die Erweiterung, ohne Spuren zu hinterlassen.",
        "Gebaut mit TypeScript, Three.js und WebExtensions, mit WXT, und mit Tests in Vitest und Playwright. Sie läuft zu 100 % lokal: keine Netzwerkanfragen, und der Screenshot des Tabs wird beim Schließen verworfen. Sie ist Open Source unter der MIT-Lizenz und hat eine eigene Website mit einer Demo, die man ohne Installation ausprobieren kann.",
      ],
      alts: [
        "Website von DOMLayers 3D mit dem Titel „Dein z-index funktioniert nicht. Sieh, warum.“",
        "Demo von DOMLayers 3D mit der Seite in Ebenen und der Liste der 4 gefundenen Probleme",
        "z-index-Problem im Seitenbereich erklärt, mit dem CSS der vorgeschlagenen Korrektur",
        "Korrektur im Test: Das Menü liegt jetzt vor den Karten und das CSS kann kopiert werden",
        "Seitenansicht der Ebenen nach der getesteten Korrektur",
      ],
    },
    giz: {
      title: "GIZ, KI-Assistent",
      summary:
        "KI-Agent, der ein kurzes Briefing erhält und die Texte für WhatsApp, Instagram und E-Mail schreibt. Er schützt personenbezogene Daten, bevor er das Modell aufruft, und veröffentlicht nur mit menschlicher Freigabe.",
      points: [
        "Projekt für die Challenge „Seu Primeiro Agente de IA“ (Dein erster KI-Agent). Giz ist eine fiktive Fitnessstudio-Kette, deren Team viel Zeit mit Ankündigungen und Kampagnen für jeden Kanal verliert.",
        "Der Agent arbeitet in vier Schritten. Zuerst maskiert der Server CPF (brasilianische Steuernummer), Telefon, E-Mail und Kartennummern, bevor irgendetwas an das Modell geht. Dann versteht er die Anfrage, schreibt und überprüft. Am Ende liest, bearbeitet und genehmigt ein Mensch. Nichts wird von selbst veröffentlicht.",
        "Die Modellschritte nutzen Persona, Meta-Prompting, Few-Shot und Verifizierung durch Fragen, mit JSON-Ausgabe, um einen Schritt an den nächsten zu ketten, und einer anderen Temperatur je Aufgabe (0,2 für Triage und Review, 0,8 fürs Schreiben).",
        "Der Text des Mitarbeiters kommt abgegrenzt an und wird als Daten behandelt, um Prompt Injection zu verhindern. Der Markenleitfaden verbietet, körperliche Ergebnisse zu versprechen, Gesundheitsratschläge zu geben und Informationen zu erfinden.",
        "Das Backend besteht aus Node.js-Serverless-Funktionen auf Vercel mit NDJSON-Streaming-Antworten. Das Frontend ist HTML, CSS und JavaScript-Module, ohne Framework. Das Modell ist Gemini 3.5 Flash-Lite, mit gemini-flash-lite-latest als Fallback.",
      ],
    },
    profundo: {
      summary:
        "Meine Seite, die ein gewöhnliches Foto in eine interaktive 3D-Szene verwandelt. Die KI schätzt die Tiefe im Browser selbst, und du siehst das Foto in den Modi Parallax, Relevo, Pontos und Mapa. Das Foto bleibt auf dem Gerät.",
      points: [
        "Profundo ist mein Projekt: eine statische Seite, die ein Foto nimmt und eine 3D-Szene baut, die du drehen, beleuchten und weichzeichnen kannst. Sie ist live unter imgprofundo.vercel.app, mit offenem Code auf GitHub und MIT-Lizenz.",
        "Die Tiefe kommt vom Modell Depth Anything V2 Small, das im Browser läuft, auf der GPU über WebGPU oder auf dem Prozessor über WebAssembly. Wenn du den Freisteller anforderst, trennen ORMBG oder MODNet das Motiv. Die Karte wird entlang der Fotokanten hochskaliert, und was hinter dem Objekt verborgen war, wird mit einem absichtlich unscharfen Hintergrund gefüllt.",
        "Es gibt vier Arten, dasselbe Foto zu sehen: Parallax folgt dem Blick, Relevo lässt dich herumgehen, Pontos löst jedes Pixel im Raum und Mapa zeigt, was die KI sieht, mit Näherem heller und Fernerem dunkler.",
        "Du kannst den Fokuspunkt wählen, das Licht ziehen, einen Titel in die Szene schreiben, das Motiv freistellen und PNG, Video, GLB oder die Tiefenkarte exportieren. Ein Logo oder transparentes PNG wird aus dem eigenen Umriss zum festen Körper, ohne durch die KI zu gehen.",
        "Es gibt kein Backend, kein Konto, keine Cookies und keine Analytics. Das Foto verlässt das Gerät nie. Das Modell lädt einmal, 27 bis 50 MB je nach Grafikkarte, bleibt im Cache und läuft danach offline. Gebaut mit TypeScript, Vite, Three.js und GLSL-Shadern.",
      ],
    },
    "neon-pulse": {
      summary:
        "Rhythmus-Survival direkt im Browser. Du greifst an und weichst im Takt aus, um die Punkte zu vervielfachen, während der Soundtrack live erzeugt wird und die Gegner im Takt kommen. Eine Partie dauert drei Minuten und hat unterwegs einen Boss.",
      points: [
        "Neon Pulse ist ein Rhythmus-Survival-Spiel für den Browser, ohne Anmeldung. Die Idee ist einfach und süchtig machend: den Takt zu treffen zählt mehr, als nur zu überleben.",
        "Du bewegst dich mit WASD, den Pfeiltasten oder der Maus, löst den Puls mit Leertaste oder Klick aus und machst einen Dash mit Umschalt oder der rechten Maustaste. Den Takt zu treffen lässt die Welle explodieren und bringt den Hinweis PERFEKT.",
        "Es gibt vier Strecken, jede mit eigenem Tempo, eigener Regel und eigenem Boss: Boate, mit 122 BPM, auf dem klassischen Boden; Patins, mit 112 BPM, auf Eis, wo du und die Gegner rutschen; Cratera, mit 130 BPM, mit Platten, die heiß werden und im Takt platzen; und Vinil, mit 126 BPM, die sich dreht und alle mitnimmt. Die Bosse sind Metrônomo, Globo, Paredão und Cassete.",
        "Vier Roboter zur Auswahl: Bipe, ausgewogen und mit fünf Leben; Bumbo, langsam und mit der größten Welle; Faísca, sehr schnell und zerbrechlich; und Vitrola, der schon mit drehenden Scheiben startet. Jede Strecke hat eigene Musik und eine eigene Bestenliste.",
        "Gebaut mit PixiJS 8 und Web Audio, gebündelt mit Vite. Grafik und Sounds entstehen im Code, und die Musik kommt aus Oszillatoren, ohne Audiodateien. Rekorde und Fortschritt bleiben auf dem Gerät gespeichert.",
      ],
      alts: [
        "Startbildschirm von Neon Pulse, mit der Wahl von Strecke und Roboter und dem Roboter Bipe",
        "Partie auf Level 1, mit zwei Hinweisen PERFEKT! nach einem Treffer im Takt",
        "Pulswelle, die Gegner im Takt trifft, über den leuchtenden Feldern der Strecke",
        "Dash mit blauer Spur über eine Strecke voller Gegner",
        "Arena umringt von Gegnern, mit Timing-Hinweisen und dem Rand der Strecke",
      ],
    },
    "voo-de-papel": {
      summary:
        "Ein Papierflugzeug zwischen sechzehn schwebenden Inseln bei Sonnenuntergang. Im freien Flug gibt es keine Uhr, nur Inseln zum Abstempeln im Pass. In den sechs Parcours gibt jeder durchflogene Ring Sekunden zurück.",
      points: [
        "Voo de Papel ist ein 3D-Flugspiel im Browser, mit Papieroptik und Low-Poly-Inseln. Vor dem Start wählst du den Modus und die Faltung des Flugzeugs.",
        "Im freien Flug gibt es keine Uhr: der Pass hält die besuchten Inseln fest, von 0 bis 16. In den sechs Parcours, etwa Ronda das Ilhas, Laço do Vento und Pico e Abismo, hält das Durchfliegen der Ringe in der richtigen Reihenfolge die Zeit.",
        "Drei Parcours haben eigenes Wetter: Correio Noturno verteilt Laternen zum Einsammeln, Aviso de Chuva bläst Böen von der Seite, und Encomenda Gelada stellt Drachen in den Weg.",
        "Es gibt vier Faltungen, jede mit eigenem Flug: Clássico, ausgewogen; Flecha; Planador; und Andorinha. Du steuerst mit Maus, WASD oder den Pfeiltasten, und der Puster, mit Leertaste oder Klick, beschleunigt das Flugzeug.",
        "Gebaut mit Three.js und gebündelt mit Vite. Die Geometrie der Inseln, die Grafik und die Sounds entstehen im Code, in etwa 40 Draw Calls. Rekorde und Fortschritt bleiben auf dem Gerät gespeichert.",
      ],
      alts: [
        "Startbildschirm von Voo de Papel, wie ein Umschlag, mit freiem Flug, den sechs Parcours und den vier Flugzeugen",
        "Ronda das Ilhas, mit dem Papierflugzeug vor den Ringen zwischen den schwebenden Inseln",
        "Papierflugzeug fliegt durch einen großen Ring zwischen den Inseln, mit Ballons am Himmel",
        "Flug zwischen den Inseln bei Sonnenuntergang, mit der Spur des Flugzeugs und dem nächsten Ring voraus",
        "Flugzeug gleitet zwischen Inseln mit Bergen und Bäumen, mit 30 Punkten und dem zweiten Ring des Parcours",
      ],
    },
    "alquimia-de-bolso": {
      summary:
        "Eine Pixel-Art-Sandbox mit 27 Elementen, die fallen, brennen, gefrieren, sprießen, explodieren und miteinander reagieren. Es gibt 14 Karten zum Austoben, 16 Herausforderungen und ein Notizbuch mit 28 Reaktionen zum Entdecken.",
      points: [
        "Alquimia de Bolso ist ein Element-Simulationsspiel im Browser. Du schüttest Materialien auf die Werkbank und schaust, was passiert, wenn sie aufeinandertreffen.",
        "Die Palette bietet Sand, Wasser, Feuer, Lava, Eis, Schießpulver, Säure, Pflanze, Metall, Öl, Rakete und mehr. Pinsel, Linie, Block und Eimer helfen beim Aufbau der Szene, mit Rückgängig, Pause, Einzelschritt, Tempo, Wind und dem Umdrehen der Werkbank.",
        "Die 14 Karten wechseln die Kulisse, von Vulcão tampado und Ilha do tesouro bis Noite de festa und Bolo de aniversário. Die 16 Herausforderungen stellen Ziele wie Chuva no copo, Jardim vertical und Destilaria.",
        "Das Notizbuch hält die entdeckten Reaktionen fest, etwa Wasser und Lava, die zu Stein und Dampf werden, oder Quecksilber und Lava, die zu Gold werden. Was noch nicht gesehen wurde, bleibt als noch nicht beobachtet markiert.",
        "Gebaut mit Canvas 2D und einem zellulären Automaten in einem Uint8Array, ohne Bibliotheken, gebündelt mit Vite. Grafik und Sounds entstehen im Code. Der Fortschritt bleibt auf dem Gerät gespeichert.",
      ],
      alts: [
        "Startwerkbank von Alquimia de Bolso, mit der Elementpalette, einem Lava-Vulkan und einem Brunnen",
        "Raketen explodieren auf der Karte Noite de festa, mit der neuen Reaktion von Feuer und Öl",
        "Lava läuft über Ilha do tesouro, mit der neuen Reaktion von Sand und Lava zu Glas",
        "Kartenbildschirm mit den 14 Kulissen zur Auswahl",
        "Reaktionsnotizbuch mit 7 von 28 eingetragenen Reaktionen",
        "Herausforderungsbildschirm mit den 16 Herausforderungen und ihren Sternen",
      ],
    },
    "turno-zero": {
      summary:
        "Tägliches Puzzle auf einem 5×5-Feld. Jeder Zug schiebt alle Teile auf einmal, und der Strahl muss die Steckdose erreichen, bevor die Züge ausgehen.",
      points: [
        "Turno Zero ist ein Lichtpuzzle auf einer Raumstation, mit einer Astronautenkatze, die schläft, bis das Licht zurückkommt. Ziel ist es, den Strahl innerhalb des Zuglimits zur Steckdose zu führen.",
        "Der Spiegel lenkt den Strahl um 90° ab, die Batterie muss vom Strahl durchquert werden, der Schalter geht jeden Zug an und aus, und die Wand blockiert alles. Bei jedem Zug gleiten alle Teile gemeinsam, bis sie auf etwas treffen.",
        "Der Tagesmodus bringt eine Herausforderung pro Tag. Der Endlosmodus führt durch fünf Sektoren der Station: Base Lunar, Estufa, Mina de Gelo, Duna Vermelha und Parque Orbital.",
        "Jeder Sektor bringt etwas Neues, etwa das Windrad, das sich jeden Zug dreht, das verschraubte Prisma und das Portalpaar. Jede geschaffte Phase bringt ein Wappen ins Album, und ein Tippen auf das Wappen spielt die Phase erneut.",
        "Gebaut mit Canvas 2D, ohne Bibliotheken, gebündelt mit Vite. Regeln, Generator und Löser sind vom Bildschirm getrennt, und jede erzeugte Phase wird gelöst, bevor sie erscheint. Es gibt Rückgängig, Wiederholen, Neustart und Tipp.",
      ],
      alts: [
        "Auftakt von Turno Zero, mit den Regeln von Spiegel, Batterie, Schalter und Wand",
        "Tageszug auf der Base Lunar, mit dem von zwei Spiegeln zur Steckdose gelenkten Strahl",
        "Strahl quert das Feld nach einem Zug, der die Teile verschoben hat",
        "Feld mit Spiegeln und Wänden, mit dem Strahl, der bis zum Rand steigt",
        "Endlosmodus, Aufwärmphase 1 auf der Base Lunar",
      ],
    },
    "traco-firme": {
      summary:
        "Du hast drei Sekunden, um freihändig das fehlende Teil jedes Bauwerks zu zeichnen. Danach entscheidet die Physik, ob die Zeichnung taugt.",
      points: [
        "Traço Firme ist ein Zeichen- und Physikspiel im Browser. Fünf Bauwerke warten auf das fehlende Teil, und die komplette Inspektion geht durch alle und schließt mit einem Durchschnitt.",
        "Bei Roda muss der Eierwagen ankommen, ohne etwas zu zerbrechen. Bei Ponte bringt der Lastwagen ein Klavier auf die andere Seite. Bei Contrapeso musst du das Wasserschwein, den Amboss oder den Kühlschrank ausbalancieren.",
        "Bei Telhado kommt Hagel, und das Wasserschwein schläft. Bei Tobogã trägt das Wasserschwein einen Schwimmring, und das Becken liegt unten.",
        "Am Ende jedes Versuchs zeigt ein Bericht die Note und die Kriterien, etwa die überdeckte Spannweite und den oben abgefangenen Hagel, mit der Option, neu zu zeichnen oder die Karte herunterzuladen.",
        "Gebaut mit Canvas 2D und Matter.js, gebündelt mit Vite. Die Physik der fünf Versuche und die Notenberechnung sind vom Bildschirm getrennt, und Grafik und Sounds entstehen im Code.",
      ],
      alts: [
        "Startbildschirm von Traço Firme, mit den fünf Bauwerken: Roda, Ponte, Contrapeso, Telhado und Tobogã",
        "Lastwagen mit dem Klavier fährt über die gezeichnete Brücke über dem Fluss",
        "Hagel fällt auf das gezeichnete Dach, darunter schläft das Wasserschwein",
        "Wasserschwein mit Schwimmring rutscht die gezeichnete Rutsche hinunter zum Becken",
        "Eierwagen fährt auf den gezeichneten Rädern",
        "Bericht des Dachversuchs, mit der Note 75,0 % und der überdeckten Spannweite",
      ],
    },
    "steal-a-boo": {
      summary:
        "Sozialer Simulator für Roblox auf einem nächtlichen Jahrmarkt, für bis zu 8 Spieler: Fang Boos, bau deine Basis aus, erzeuge Cash, bestiehl deine Freunde und verteidige, was dir gehört. Mit KI gemacht, zum Spaß.",
      points: [
        "Ein persönliches Experiment, um Roblox-Spieleentwicklung mit einem professionellen Workflow zu lernen, mit KI als Unterstützung.",
        "Man fängt Boos in 7 Seltenheitsstufen und stellt sie in die Basis, um Cash pro Sekunde zu erzeugen. Man trainiert Tempo und Wurfkraft und baut bis zu 6 Etagen.",
        "Man kann Basen mit offenem Tor bestehlen und sich mit komischen Schreckmomenten verteidigen. Es gibt Rebirth, eine tägliche Truhe und eine Rangliste. Die Schreckmomente sind harmlos, für alle Altersgruppen.",
        "Der Code lebt außerhalb von Studio, in Luau, versioniert in Git, synchronisiert mit Rojo, Pakete über Wally und Spielerdaten gespeichert mit ProfileStore.",
      ],
    },
    "67-noites": {
      summary:
        "Koop-Survival für 1 bis 5 Spieler in einem Terreiro (Kultstätte der Umbanda) tief im Wald: Halte den Kessel am Brennen und überlebe 67 Nächte bis zum Showdown mit Zé Pilintra. Mit KI gemacht, zum Spaß.",
      notice:
        "Dieses Spiel ist ein fiktionales Werk, gemacht mit vollem Respekt vor der Umbanda und der afrobrasilianischen Kultur, ohne Absicht zu beleidigen. Die Entitäten erscheinen als Wächter, die den Spieler prüfen, und das Spiel gibt keine echten Rituale, Gesänge oder Gebete wieder. Der Humor liegt in den Situationen des Spiels, nie in der Religion.",
      points: [
        "Ein persönliches Koop-Survival-Experiment auf Roblox, gemacht mit Hilfe von KI und mit vollem Respekt vor der Umbanda und der afrobrasilianischen Kultur.",
        "Jede Nacht verteidigt die Gruppe den Kessel gegen Angriffe und trifft auf vier Entitäten, die als Wächter erscheinen und den Spieler prüfen. Der Kampf ist einfach, mit Combos, Ausweichen und Parieren.",
        "Die Karte hat Biome wie den Terreiro, den Steinbruch und die Hütte im Wald.",
        "Der Code ist Luau, versioniert mit Rojo und Wally, Daten gespeichert mit ProfileStore, Linting mit Selene, Formatierung mit StyLua und Skripte mit Lune. Das README verzeichnet 646 Balance-Tests.",
      ],
    },
    offscope: {
      summary:
        "Online-Ego-Shooter für Roblox mit Fokus auf No-Scopes: ein Sniper, ein Messer, drei Karten, Ranked mit ELO und ein Server, der jeden Schuss validiert. Mit KI gemacht, zum Spaß.",
      notice: "Mild, 16+, leichte Gewalt, kein Blut",
      points: [
        "Ein persönliches Projekt, um Netcode und kompetitive Spiele zu lernen, gemacht mit Hilfe von KI (Claude Code).",
        "Modi Duell 1v1 und Duos 2v2, casual und ranked mit ELO, dazu Teams 4v4 und Jeder gegen jeden für 8 Spieler. Am Ende einer Runde wählt eine 20-Sekunden-Abstimmung die nächste Karte.",
        "Der Server entscheidet jeden Schuss. Der Client sendet die Absicht mit einem deterministischen Seed, und der Server rekonstruiert die Richtung, spult die Hitboxen zurück (Lag Compensation mit 30 Hz, bis zu 0,45 s) und bestätigt den Treffer. Das Messer tötet mit einem Treffer von hinten.",
        "Drei Karten komplett in Code gebaut, mit echtem Terrain über WriteVoxels: Cais 09, ein Hafen im Morgengrauen, Avenida 11, die Innenstadt bei Nacht, und Posto 47, in den Bergen. Waffe, Arme und Messer sind aus Parts zusammengesetzt und in Code animiert, und die 22 Sounds und die Texturen werden ebenfalls im Repository erzeugt.",
        "Kosmetik ist rein visuell, ohne Lootboxen und ohne Pay-to-win, mit einem täglichen Shop, der auf allen Servern gleich ist, und Käufen, die erst nach dem Speichern in ProfileStore bestätigt werden. Das README zählt 13,5k Zeilen Luau, und die CI führt bei jedem Push rojo build, Typprüfung mit luau-lsp und Selene aus.",
      ],
    },
    mapinion: {
      summary:
        "Mobile App zum Entdecken und Empfehlen von Orten, mit Foto, Bewertung von 1 bis 5 und Kommentar, und einem Feed mit den Empfehlungen anderer. Ich habe App und API gebaut.",
      points: [
        "Ortsempfehlungen gehen oft in Gruppenchats verloren. Mapinion hält alles in einem Feed: Man postet den Ort mit Foto, Bewertung und Kommentar und verfolgt, was andere empfehlen.",
        "Die React-Native-App mit Expo und Expo Router hat Login, Registrierung und drei Tabs: Feed, neue Empfehlung und Profil. Die Session liegt in Zustand mit AsyncStorage, und das Foto kommt über Expo Image Picker aus der Galerie.",
        "Im eigenen Profil kann man seine Empfehlungen sehen, bearbeiten und löschen.",
        "Die API ist auch von mir: Node.js mit Express, MongoDB mit Mongoose, Passwörter mit bcrypt, Login mit einem 15-Tage-JWT und Bilder auf Cloudinary. Der Feed ist paginiert, der Avatar wird von DiceBear erzeugt, und ein Cron hält den Server wach.",
      ],
    },
    readflow: {
      summary:
        "Mobile App für die eigene Leseliste: Man fügt Bücher hinzu, markiert sie als gelesen und entfernt, was man nicht mehr will. Die Daten liegen in Supabase und werden in Echtzeit aktualisiert.",
      points: [
        "ReadFlow ist eine App zur Leseverwaltung, gebaut mit React Native, Expo und TypeScript.",
        "Auf dem Hauptbildschirm tippt man den Buchtitel ein und fügt ihn zur Liste hinzu. Jedes Buch kann als gelesen oder ungelesen markiert werden, und gelesene Bücher erscheinen durchgestrichen und grün. Man kann ein Buch auch aus der Liste entfernen.",
        "Das Backend ist Supabase, das die Bücher speichert und Änderungen in Echtzeit synchronisiert, sodass die Liste auf allen Geräten gleich bleibt.",
      ],
      alts: [
        "ReadFlow-Bildschirm mit der Leseliste, dem Feld zum Hinzufügen eines Buches und gelesenen Büchern in Grün",
      ],
    },
    "fullstack-spotify": {
      summary:
        "Lernprojekt aus dem Kurs Jornada Fullstack: eine Spotify-Simulation mit beliebten Künstlern und Songs, einer Seite für jeden Künstler und einem Player, die eine eigene API mit Node.js, Express und MongoDB nutzt.",
      points: [
        "Das Ziel war, eine Spotify-ähnliche Anwendung von Anfang bis Ende zu bauen, mit Frontend, Backend und Datenbank.",
        "Die Startseite zeigt beliebte Künstler und Songs, mit der Möglichkeit, mehr anzuzeigen. Jeder Künstler hat eine eigene Seite mit den beliebtesten Songs und ihrer Dauer, und ein Player spielt die Titel ab.",
        "Das Frontend nutzt React mit Vite, React Router und Axios. Das Backend ist eine eigene API in Node.js mit Express, die Künstler und Songs aus MongoDB holt.",
      ],
      alts: [
        "Startseite von Fullstack Spotify mit beliebten Künstlern und Songs",
        "Vollständige Liste der beliebten Künstler",
        "Liste der beliebten Songs",
        "Seite des Künstlers Henrique & Juliano mit den beliebten Songs und dem Player",
      ],
    },
    "excel-dashboard": {
      title: "Excel-Verkaufsdashboard",
      summary:
        "Technischer Test: Man lädt eine Verkaufstabelle hoch, und die App bereinigt die Daten und baut ein Dashboard mit Kennzahlen, vier Diagrammen, Filtern und einer vollständigen Tabelle, alles im Browser.",
      points: [
        "Echte Verkaufstabellen kommen mit leeren Zeilen, unterschiedlich geschriebenen Kategorien und Monaten in uneinheitlichen Formaten. Die Herausforderung war ein nützliches Dashboard ganz ohne Backend.",
        "Die App liest das erste Blatt der .xlsx- oder .xls-Datei mit SheetJS, verwirft Zeilen ohne Kategorie, Produkt oder Umsatz und normalisiert Kategorien und Monate.",
        "Das Dashboard zeigt Gesamtumsatz, Bestellungen und durchschnittlichen Bonwert sowie vier Diagramme in Recharts: Verkäufe nach Kategorie, Verkäufe nach Monat, Menge nach Monat und die Top 5 Produkte nach Umsatz.",
        "Die Filter für Kategorie und Monat speisen eine Tabelle mit Sortierung, Paginierung, Echtzeitsuche und 10, 25, 50 oder 100 Einträgen pro Seite. SeeB ist in index.html eingebunden.",
      ],
    },
    "bystartup-web-qa": {
      summary:
        "Ein Skill, mit dem KI-Agenten wie Claude Code und Gemini CLI E2E-Tests mit Playwright in Webanwendungen erzeugen, ausführen und reparieren. Entstanden in den Bystartup Labs.",
      points: [
        "End-to-End-Tests zu schreiben und zu pflegen kostet Zeit und wird oft aufgeschoben. Der Skill übergibt diese Arbeit dem KI-Agenten, mit klaren Regeln.",
        "Der Agent liest die Frontend-Dateien, findet Buttons, Formulare, Navigation, API-Aufrufe sowie Fehler-, Lade- und Erfolgszustände und schreibt die Tests in testes/[feature].e2e.test.ts, wobei er den Ordner anlegt, wenn es ihn nicht gibt.",
        "Dann führt er die Tests aus, wiederholt sie, repariert, was fehlgeschlagen ist, und aktualisiert alte Tests, ohne die bereits funktionierende Abdeckung zu verlieren.",
        "Er erkennt Logins mit JWT, Cookies, localStorage, NextAuth, Clerk, Firebase Auth und Auth0, speichert die Session und erzeugt Szenarien für Handy, Tablet und Desktop, mit semantischen, barrierefreien Selektoren.",
        "Er funktioniert mit React, Next.js, Vue, Angular und anderen Weboberflächen. Ich habe den Skill im internen Innovationsprogramm von ByStartup entwickelt.",
      ],
    },
    "iran-tapetes": {
      summary:
        "Link-in-Bio-Seite für Iran Tapetes Orientais, ein Teppichgeschäft in Jardins, São Paulo: WhatsApp, Onlineshop, Instagram, Karte und Öffnungszeiten in einem Premium-Look.",
      points: [
        "Das Geschäft brauchte einen Link in Bio, der zu den Teppichen passt, die es verkauft, mit allem, was Kunden suchen, nur einen Tipp entfernt.",
        "Die Seite vereint WhatsApp, den Onlineshop, Instagram, E-Mail, die Karte des Ladens und die Öffnungszeiten.",
        "Sie ist mobile first, mit animiertem Verlauf, Glassmorphism und einem CSS-Grid-Layout, einer eingebetteten Google-Karte und einem Manifest mit Icons für den Startbildschirm.",
      ],
    },
    "pizzaria-relampago": {
      summary:
        "Link-in-Bio-Seite für die Pizzaria Relâmpago, eine handwerkliche Pizzeria in Itu (SP), die direkt zur Online-Bestellung, zu WhatsApp, Social Media und zur Karte führt.",
      points: [
        "Das Ziel war einfach: Wer von Instagram kommt, soll mit einem Tipp bestellen können.",
        "Der Bestellbutton sticht hervor, gefolgt von WhatsApp, Instagram, Facebook und der Karte mit Adresse.",
        "Ich habe sie in reinem HTML und CSS gebaut, ohne Framework und Abhängigkeiten, damit sie auf dem Handy fast sofort lädt. Der Hintergrund wird über eine CSS-Variable gewechselt.",
      ],
    },
    linkbio: {
      summary:
        "Meine Link-in-Bio-Seite mit meiner visuellen Identität: Portfolio, LinkedIn, GitHub, E-Mail und die Musik, die ich höre, mit Spotify-Einbettungen.",
      points: [
        "Sie vereint eine Vorstellungskarte mit Foto, einen hervorgehobenen Satz und die Links zu meinem Portfolio, LinkedIn, GitHub, Spotify und E-Mail.",
        "Sie folgt der Identität meines Banners, mit Unbounded und Montserrat Black Italic, Gelb und Orange auf dunklem Hintergrund. Grün erscheint nur in den Spotify-Teilen, die Lieblingsplaylists und -alben direkt auf der Seite zeigen.",
        "HTML und CSS mit Variablen, Flexbox und Animationen, Open-Graph-Metadaten und ein Manifest.",
      ],
    },
    "epic-musical": {
      summary:
        "Fan-Landingpage für Epic: The Musical, mit interaktiven Abschnitten, GSAP-Scroll-Animationen, einem Spotify-Album-Karussell und einem FAQ.",
      points: [
        "Ein persönliches Projekt, um Animation und visuelles Storytelling auf einer langen Seite zu üben.",
        "Das Layout nutzt Flexbox, Grid und Farbvariablen, mit dem Haupt-Breakpoint bei 768px.",
        "GSAP 3 mit ScrollTrigger steuert die Einstiege und Scroll-Effekte. Die Alben kommen über die Spotify-Einbettung, und die Icons stammen aus Font Awesome und Material Symbols.",
      ],
    },
    moviesearch: {
      summary:
        "Filmsuche, die die TMDb-API nach Titel abfragt und die Ergebnisse als Karten mit Poster, Jahr und Titel zeigt, mit Ladeanzeige und Hinweis, wenn nichts gefunden wird.",
      points: [
        "MovieSearch ist ein Lernprojekt mit React und Vite, um den Umgang mit APIs und Oberflächenzuständen zu üben.",
        "Man tippt den Titel ein, und die Suche bringt die Filme von TMDb in einem Raster aus Karten mit Poster, Erscheinungsjahr und Name.",
        "Während die Filme geladen werden, erscheint eine Ladeanzeige. Wird kein Film gefunden, weist die Seite darauf hin.",
      ],
      alts: [
        "Startseite von MovieSearch mit hervorgehobenen Filmen",
        "Suchergebnis für Duna mit den Filmplakaten",
        "Suchergebnis für Batman",
      ],
    },
    "dune-landing-page": {
      summary:
        "Landingpage zum Film Dune, mit Liebe für ein Universum gemacht, von dem ich ein großer Fan bin. Sie zeigt Paul Atreides' Reise auf Arrakis, mit Trailer, Zitaten aus dem Film und den wichtigsten Schauspielern und Figuren.",
      points: [
        "Dune ist eines meiner Lieblings-Franchises, und diese Landingpage war eine Möglichkeit, diese Leidenschaft mit dem Lernen von Tailwind CSS zu verbinden.",
        "Der Einstieg zeigt „O Destino de Arrakis“, mit dem Button zum Ansehen und einem Zitat von Paul Atreides. Weiter unten zeigt die Seite eine Landschaft von Arrakis und stellt die Schauspieler und ihre Figuren vor, etwa Timothée Chalamet, Florence Pugh, Jessica Chastain und Zendaya.",
        "Ich habe sie mit HTML, Tailwind CSS und Flowbite-Komponenten wie Karten, Buttons und Modals gebaut. Die Seite ist responsiv und passt sich Desktop, Tablet und Handy an.",
      ],
      alts: [
        "Einstieg der Dune-Landingpage mit „O Destino de Arrakis“ und einem Zitat von Paul Atreides",
        "Abschnitt „Explorando as Dunas de Arrakis“ mit dem Bild einer Menschenmenge in der Wüste",
        "Abschnitt „Conheça os atores“ mit Timothée Chalamet, Florence Pugh, Jessica Chastain und Zendaya",
      ],
    },
    sandman: {
      summary:
        "Landingpage inspiriert von Sandman, der Comicreihe von Neil Gaiman, mit Bildkarussell, einem Abschnitt über die Handlungsbögen, Tabs mit den Figuren des Traumreichs und Kontaktformular.",
      points: [
        "Die Seite stellt das Traumreich mit einem dunklen Look und Schriften vor, die an die Comics erinnern.",
        "Oben gibt es ein Bildkarussell, und das Menü führt zu den Abschnitten Sobre o Reino, Arcos Narrativos, Figuras Oníricas und Contato.",
        "Unter Figuras Oníricas trennen interaktive Tabs Os Perpétuos, Aliados e Inimigos und Habitantes e Artefatos do Sonhar, mit Profilen von Figuren wie Morpheus, Desire, Delirium und Death.",
        "Ich habe sie mit HTML, CSS und Bootstrap 5 gebaut, mit Bootstrap Icons, und das Layout ist responsiv.",
      ],
      alts: [
        "Karussell der Sandman-Landingpage mit Morpheus, der die Treppe zur Burg des Traumreichs hinaufsteigt",
        "Karussell der Sandman-Landingpage mit Morpheus vor dem Mond",
        "Abschnitt Figuras Oníricas mit den Figuren-Tabs und dem Kontaktformular",
      ],
    },
    "hollow-knight": {
      summary:
        "Landingpage über Hollow Knight, mit der dunklen Atmosphäre des Spiels, Abschnitten über Hallownest, einer Karte, einer Bildergalerie und einer Anmeldung für Neuigkeiten.",
      points: [
        "Die Idee war, das dunkle und mystische Wesen des Hollow-Knight-Universums auf einer einzigen Seite einzufangen.",
        "Der Einstieg lädt dazu ein, sich auf die Reise nach Hallownest zu begeben. Danach folgen die Vorstellung des Spiels, die Karte von Hallownest, die Bildergalerie und ein Abschnitt zur Anmeldung für Neuigkeiten.",
        "Ich habe sie mit HTML und CSS gebaut, mit einem Navigationsmenü für Início, Sobre, Mapa, Galeria und Contato.",
      ],
      alts: [
        "Einstieg der Hollow-Knight-Landingpage mit „Embarque na jornada de Hallownest“",
        "Abschnitte über das Spiel und die Karte von Hallownest",
        "Bildergalerie von Hollow Knight",
        "Galerie und Anmeldebereich für Neuigkeiten aus Hallownest",
      ],
    },
    velory: {
      summary:
        "Abschlussprojekt des Front-end-Engineer-Programms von EBAC: eine Restaurant-Lieferapp in React, TypeScript und Redux Toolkit, mit Warenkorb und vierstufigem Checkout. Die Daten sind fiktiv und die Zahlung ist simuliert.",
      points: [
        "Die Abschlussaufgabe des Kurses war, alles Gelernte in einem kompletten Produkt zu vereinen. Ich habe Velory gebaut, eine Liefer-SPA mit dunklem Look, großen Bildern pro Restaurant und responsivem Layout, vom Handy bis zum Desktop.",
        "Die Startseite listet sechs fiktive Restaurants mit Kategorie, Bewertung, Beschreibung und Hervorhebungs-Badge. Jedes öffnet eine eigene Seite mit dem Titelbild und den Gerichten der Speisekarte, und ein Modal zeigt Beschreibung, Portion und Preis jedes Gerichts.",
        "Der Warenkorb lebt im Redux Toolkit: hinzufügen, entfernen, öffnen und schließen, mit Zähler und Summe, die oben und im Seitenpanel immer aktuell sind.",
        "Der Checkout hat vier Schritte im selben Panel: Warenkorb prüfen, Lieferdaten, Zahlungsdaten und Bestellbestätigung. Es ist eine Simulation: Die Felder werden weder validiert noch an einen Server gesendet.",
        "Das Routing nutzt React Router, das Styling styled-components, und das Projekt läuft auf Vite. Die Restaurants kommen aus einer Datendatei im Front-end selbst, ohne API. Das Barrierefreiheits-Widget SeeB, mein anderes Projekt, ist in die Seite eingebettet.",
      ],
    },
    matemagika: {
      summary:
        "Mathe-Lern-App, entstanden als Gruppenarbeit in der Schule: Sie löst Gleichungen ersten und zweiten Grades Schritt für Schritt und macht lineare Interpolation mit Diagramm.",
      points: [
        "Die Aufgabe verlangte ein Werkzeug, das beim Lernen von computergestützter Mathematik hilft.",
        "Die Berechnung zeigt die Lösungen und den Rechenweg. Bei einer Gleichung ersten Grades bleibt der Koeffizient a leer oder null.",
        "Die Interpolation nimmt Punktpaare und zeichnet die Gerade mit Chart.js. Die Seite macht deutlich, dass es eine Gruppenarbeit ist.",
      ],
    },
    "marina-kamiya": {
      title: "Cresce+ Futuro, Unternehmenswebsite",
      summary:
        "Landingpage der Beratung Cresce+ Futuro unter der Leitung von Marina Kamiya, über weibliches Unternehmertum, Technologie und KI in der Geschäftswelt.",
      points: [
        "Die Beratung brauchte eine eigene Website, getrennt vom SaaS, um ihre Arbeit und Programme vorzustellen.",
        "Ich habe sie in HTML, CSS und JavaScript gebaut, mit Scroll-Animationen in GSAP und ScrollTrigger und Icons von Font Awesome.",
        "SeeB ist eingebaut, wie in allen meinen neueren Projekten.",
      ],
    },
    portfolio: {
      title: "Portfolio",
      summary:
        "Diese Website: Projekte mit Filtern und einem Dialog mit Galerie, Dunkelmodus, PWA, vollständiges SEO und Sorgfalt bei Barrierefreiheit und Performance.",
      points: [
        "Ich wollte ein Portfolio, das meine Arbeit so zeigt, wie ich Produkte baue: schnell, barrierefrei und detailliert.",
        "Das Raster ordnet die Arbeiten nach Typ, mit großen Karten im Zickzack, und jedes Projekt öffnet einen Dialog mit Galerie, Stack und Links. Bilder laden erst, wenn sie im Bild erscheinen.",
        "Das helle oder dunkle Theme nutzt next-themes. Metadaten, Open Graph, Sitemap, robots und strukturierte Daten decken SEO ab, und die Website ist eine PWA mit Manifest, Icons und einem Service Worker mit Offline-Seite.",
        "Das Kontaktformular versendet die E-Mail direkt, die Animationen nutzen Motion, und SeeB ist eingebaut.",
      ],
    },
  },
  experiences: [
    {
      role: "Mitgründer & CTO",
      period: "Okt. 2026 bis heute",
      mode: "Remote",
      summary:
        "Mitgründer und verantwortlich für die technologische Ausrichtung von Coach Up, einer White-Label-SaaS-Plattform für die Verwaltung von Fitnessstudios und Personal Trainern, mit Fokus auf Digitalisierung und Vereinfachung von Prozessen. Jedes Studio und jeder Trainer bietet den Mitgliedern eine App mit eigener Marke an, direkt aus dem Browser installierbar (PWA).",
      more: [
        "Ich arbeite an der Definition der Systemarchitektur, der Auswahl der Technologien, der Planung der Funktionen und der Entwicklung des Produkts, vom Prototyp bis zur Produktion.",
      ],
      didLabel: "Hauptaufgaben:",
      did: [
        "Entwicklung und Planung der Full-Stack-Architektur der Plattform mit Next.js, Node.js und TypeScript.",
        "Datenmodellierung, Authentifizierung und Speicherung mit Supabase.",
        "Entwicklung der Lösungen für Mitgliederverwaltung, Trainingsplanung und -verordnung, Erfassung von Sätzen und Gewichten sowie Leistungskennzahlen.",
        "White-Label-Struktur, damit jedes Studio und jeder Trainer die Plattform mit der eigenen visuellen Identität nutzt.",
        "Planung von Infrastruktur, Cloud-Speicher und Anwendungssicherheit mit Cloudflare.",
        "Festlegung der Technologie-Roadmap und Weiterentwicklung des Produkts.",
        "Recherche zu neuen Technologien und Innovationsmöglichkeiten.",
      ],
      closing:
        "Ziel des Projekts ist es, die Verwaltung von Fitnessstudios und Personal Trainern effizienter, zugänglicher und zentraler zu machen und den Mitgliedern eine Betreuung zu bieten, die auch außerhalb des Studios weitergeht.",
    },
    {
      role: "Full-Stack-Entwickler",
      period: "Mai 2026 bis heute",
      mode: "Remote",
      summary:
        "Ich bin seit Mai 2026 Full-Stack-Entwickler bei T2 Educação. Ich baue die Website in Next.js, das eigene Designsystem, die interne Plattform für Betrieb, CRM und Automatisierung und das Funnel-Tracking. Der Hub ist das zentrale System des Betriebs, und der MCP-Server, den ich gebaut habe, hat diese Zentrale für KI-Agenten und einen AI-First-Betrieb geöffnet. Ich kam als Frontend-Entwickler und wechselte einen Monat später zu Full Stack, mit der Technologie des Unternehmens in meiner Verantwortung.",
      did: [
        "Ich habe die wiederkehrenden SaaS- und Infrastrukturkosten um mehr als R$ 100 Tsd. pro Jahr (etwa R$ 8,6 Tsd. pro Monat) gesenkt, indem ich bezahlte Tools für Website, Automatisierung und E-Mail-Marketing durch eigenen Code und eigene Architektur ersetzt habe.",
        "Ich habe Unternehmenswebsite, Blog und die Zentrale für kostenlose Materialien von Framer und WordPress nach Next.js und React migriert, mit dem eigenen Designsystem Midas UI: 21 Hauptseiten und mehr als 110 indexierte URLs.",
        "Ich habe die Architektur des Hubs weiterentwickelt, des zentralen Systems des Betriebs in Produktion mit PostgreSQL und Supabase: mehr als 68 Tsd. Kontakte, mehr als 670 API-Routen, mehr als 120 Bildschirme und 200 Tabellen, mit eigener E-Mail-Marketing-Engine und automatisierten WhatsApp- und E-Mail-Strecken. Ich habe den MCP-Server (Model Context Protocol) gebaut, der diese Zentrale für KI-Agenten geöffnet und den AI-First-Betrieb des Unternehmens vorangetrieben hat. Heute nutzen alle Teams — CS, Marketing, Führung/Management und Technologie — den MCP täglich, um Daten abzufragen und Prozesse direkt über den Hub zu steuern, mit mehr als 17 Tsd. Aufrufen.",
        "Ich habe durchgängiges Tracking mit GA4, Meta Ads (CAPI) und Google Ads umgesetzt, synchronisiert mit Checkout und Verkaufsdatenbank, sowie eine eigene Automatisierung zur Rückgewinnung abgebrochener Warenkörbe, mit mehr als R$ 21 Tsd. an zurückgewonnenen Käufen in den ersten Tests in Produktion.",
      ],
      resultValue: "+17.000",
      resultLabel: "Aufrufe von KI-Agenten auf dem eigenen MCP",
    },
    {
      role: "Full-Stack-Softwareingenieur, AI-First",
      period: "März 2026 bis Aug. 2026",
      mode: "Remote",
      summary:
        "Ich habe SaaS, Websysteme und mobile Apps für Startups gebaut und dabei den ganzen Zyklus abgedeckt: Anforderungen, Architektur, Datenbank, Integrationen, Infrastruktur, Deployment und Veröffentlichung in den Stores. Hier habe ich Mirante ERP entwickelt, das größte Projekt, das ich je gemacht habe.",
      did: [
        "Ich habe Mirante ERP entwickelt, mit Kassensystem, Aufträgen und Angeboten, Lager, Einkauf mit Freigabe und XML-Import, NF-e-Ausstellung mit SEFAZ-Anbindung, Finanzen mit Kontenabgleich, Mandantenfähigkeit mit Filialen, Berechtigungen, Audit-Log und Dashboards mit Verkaufsprognose.",
        "Ich habe K8 Pay, das Gateway von K8 Fintech, für Pix und Boleto im ERP implementiert, dazu weitere Integrationen mit Zahlungs-Gateways, Authentifizierung und externen APIs in den Produkten dieser Zeit.",
        "Ich habe MVPs, Marktplätze und Apps in React Native und Expo geliefert und die Veröffentlichung im App Store und bei Google Play übernommen. Heute mache ich eine App in wenigen Stunden bereit für die Einreichung in den Stores.",
        "Ich habe Anwendungen auf einem VPS mit Docker und Coolify bereitgestellt und betrieben, mit CI/CD-Pipelines, und auf der Datenbankseite mit Supabase, PostgreSQL, Prisma und Drizzle ORM gearbeitet.",
        "Ich habe im AI-First-Modell gearbeitet, mit Agenten, MCPs und KI-Tools im Alltag, in wöchentlichen Sprints und Meetings mit Stakeholdern. Im internen Programm Bystartup Labs habe ich bystartup-web-qa entwickelt, einen Skill, mit dem KI-Agenten E2E-Tests mit Playwright schreiben und reparieren.",
      ],
    },
    {
      role: "Full-Stack-Entwickler",
      period: "Jan. 2026 bis März 2026",
      mode: "Remote",
      summary:
        "Ich habe das SaaS von Cresce+ Futuro neu strukturiert, das Lager, Verkauf, Aufgaben und Team von Kleinst- und Kleinunternehmen organisiert, und die Infrastruktur von drei Anbietern auf eine einzige Basis umgezogen, günstiger und leichter zu warten.",
      did: [
        "Ich habe die Anwendung als Full-Stack-Next.js-16-App mit App Router und Tailwind CSS neu geschrieben, mit Authentifizierung und Zahlungen über Mercado Pago.",
        "Ich habe den Stack, der auf Azure, Railway und Hostinger verteilt war, zu Neon PostgreSQL und Vercel migriert, die Domain zentralisiert und das Produkt skalierbar gemacht.",
        "Außerdem habe ich die Unternehmenswebsite der Beratung gebaut, mit SeeB, dem von mir entwickelten Barrierefreiheits-Widget, eingebaut.",
      ],
    },
  ],
  studies: [
    {
      title: "Softwaretechnik",
      place: "Gran Faculdade",
      period: "Juni 2026 bis Juni 2030",
      text: "Bachelorstudium im Gange, mit 3.200 Stunden in 8 Semestern. Der Lehrplan deckt den ganzen Softwarezyklus ab: Algorithmen und Datenstrukturen, relationale und NoSQL-Datenbanken, Frontend, Backend und Mobile, Architektur und Microservices, Cloud, Container und DevOps, Qualität und Tests, Informationssicherheit, agiles Management und künstliche Intelligenz. Ich habe das Studium gewählt, weil es dieselbe Sprache spricht wie meine Arbeit: Produkte bauen und echte Probleme lösen.",
    },
    {
      title: "Künstliche Intelligenz und digitale Automatisierung",
      place: "UniFECAF mit der Faculdade de Tecnologia Rocketseat",
      period: "Okt. 2026 bis März 2028",
      text: "Technologiestudium im Gange, 18 Monate lang und mit Praxis ab dem ersten Semester. Das Programm umfasst generative KI, Prompt Engineering, API-Integration, Prozess- und Workflow-Automatisierung, Low-Code, UX/UI und agile Methoden und führt weiter zu RAG, Embeddings, Fine-Tuning und autonomen Agenten. Es ist die theoretische Grundlage für das, was ich bei der Arbeit mit Agenten, MCP und Automatisierung schon nutze.",
    },
    {
      title: "Softwarearchitektur mit KI",
      place: "Weiterbildung",
      period: "Anhanguera, laufend, 360 h",
      text: "Laufende Weiterbildung an der Anhanguera, mit dem Full Stack Club, 360 Stunden. Der Schwerpunkt ist Softwarearchitektur mit künstlicher Intelligenz, in Praxisprojekten zu Skalierbarkeit, Performance, Tests, Microservices, CI/CD und Cloud.",
    },
    {
      title: "Internet-Informatik (Webentwicklung)",
      place: "ETEC Parque Belém",
      period: "2023 bis 2025",
      text: "Technische Oberstufe, abgeschlossen. Ich kam, ohne richtig mit einem Computer umgehen zu können, und ging programmierend raus: Ich habe Logik, HTML, CSS, JavaScript, PHP, SQL, WordPress, MIT App Inventor, Figma, UX/UI, Barrierefreiheit, HTTP-Protokolle, Shell-Grundlagen und Virtualisierung mit VirtualBox gelernt. Mein Abschlussprojekt war SeeB, eine Chromium-Erweiterung und ein Barrierefreiheits-Widget, dessen technischer Teil bei mir lag. Es wurde an der Schule präsentiert und ist heute Open Source und im Chrome Web Store.",
    },
    {
      title: "Persönliche Entwicklung und Beschäftigungsfähigkeit",
      place: "UniFECAF",
      period: "Nov. 2026",
      text: "Erweiterungskurs der UniFECAF zu persönlicher Entwicklung und Vorbereitung auf den Arbeitsmarkt. Die Module behandeln Lerngewohnheiten und Organisation, zum Beispiel Zeitmanagement.",
    },
    {
      title: "Instituto PROA",
      place: "Instituto PROA",
      period: "März 2026",
      text: "Programm des Instituto PROA für den Arbeitsmarkt, mit Schwerpunkt auf Kommunikation und analytischem Denken. Der Weg führt über Ziele, professionelles Schreiben und Kommunikation im Team.",
    },
    {
      title: "Agile Methoden",
      place: "Rocketseat",
      period: "Okt. 2025",
      text: "Grundlagen von Scrum und Kanban, um die Arbeit eines Teams in kurzen Zyklen zu organisieren und den Stand der Aufgaben zu verfolgen.",
    },
    {
      title: "Einführung in Go",
      place: "Rocketseat",
      period: "Okt. 2025",
      text: "Erste Schritte in Go, mit Syntax, Typen und der Art, wie die Sprache Fehler behandelt. Geübt wurde an Terminalprogrammen, etwa einem Ratespiel und einem Währungsrechner.",
    },
    {
      title: "Grundlagen des Projektmanagements",
      place: "Rocketseat mit UniFECAF",
      period: "",
      text: "Kurs darüber, wie man ein Projekt plant, organisiert und begleitet, parallel zum Studium. Es geht um Umfang, Frist und einen klaren Blick auf den Stand der Arbeit.",
    },
    {
      title: "Git und GitHub: der Leitfaden im KI-Zeitalter",
      place: "Rocketseat",
      period: "",
      text: "Kurs zu Versionsverwaltung mit Git und GitHub, gedacht für den Ablauf von Leuten, die mit KI-Werkzeugen entwickeln. Er deckt den Alltag von Branch, Commit und Pull Request ab.",
    },
    {
      title: "KI-Agenten mit n8n",
      place: "Rocketseat",
      period: "",
      text: "Kurs zu Automatisierungen und Agenten für künstliche Intelligenz in n8n, bei dem Dienste verbunden werden, damit ein Ablauf auf eine Anfrage reagiert.",
    },
    {
      title: "SEO für Devs",
      place: "Rocketseat",
      period: "",
      text: "Kurs darüber, wie eine Website in der Suche besser sichtbar wird, aus der Sicht der Person, die sie baut. Er behandelt Seitenstruktur, Inhalt und die technischen Punkte, die eine Suchmaschine sieht.",
    },
    {
      title: "Klare Kommunikation",
      place: "Rocketseat",
      period: "",
      text: "Kommunikationskurs für die Arbeit im Team, mit dem Fokus, klar und sicher zu sprechen.",
    },
    {
      title: "Internationale Karriere",
      place: "Rocketseat",
      period: "",
      text: "Kurs darüber, wie man sich auf Technikstellen außerhalb Brasiliens vorbereitet, vom eigenen Auftritt bis zur Kommunikation mit Teams in einem anderen Land.",
    },
    {
      title: "KI-Grundlagen mit Schwerpunkt generative KI",
      place: "Rocketseat",
      period: "",
      text: "Grundlage der künstlichen Intelligenz mit Schwerpunkt auf generativer KI und darauf, was diese Modelle im Alltag von Entwicklerinnen und Entwicklern ändern.",
    },
    {
      title: "Front-end-Ausbildung",
      place: "EBAC",
      period: "",
      text: "Front-end-Ausbildung mit Git, CSS, JavaScript, Bootstrap, SASS, LESS, Gulp, Grunt, ES6, Objektorientierung, TypeScript, React mit Redux, Tests mit Jest und Cypress und Node. Die Übungen und die Projekte, etwa Velory und Games Shop, liegen auf GitHub.",
    },
    {
      title: "Full-Stack-Journey",
      place: "Hashtag Treinamentos",
      period: "",
      text: "Praktische Full-Stack-Journey, deren Projekt eine von Spotify inspirierte App ist, mit Front-end, Back-end und Deploy.",
    },
    {
      title: "Komplette Webentwicklung",
      place: "Udemy",
      period: "",
      text: "Breiter Kurs zur Webentwicklung, mit praktischen Front-end-Projekten, um den Aufbau einer Seite von Grund auf zu üben.",
    },
    {
      title: "Python für Einsteiger und Fortgeschrittene",
      place: "Alura",
      period: "",
      text: "Python-Kurse vom Einstieg bis zum fortgeschrittenen Niveau, geübt am Bau von Spielen.",
    },
    {
      title: "50 Projects In 50 Days: HTML, CSS & JavaScript",
      place: "Udemy",
      period: "",
      text: "Eine Herausforderung, 50 Mini-Projekte in HTML, CSS und JavaScript zu bauen, eines pro Tag, um Übung mit dem Web zu bekommen.",
    },
    {
      title: "JavaScript-Intensivkurs",
      place: "Hashtag Treinamentos",
      period: "",
      text: "Praktische Vertiefung in JavaScript und React, mit Projekten, die von Grund auf entstehen, etwa ein Audioplayer in reinem JavaScript.",
    },
    {
      title: "Bootcamp Ri Happy: Front-end von null",
      place: "DIO",
      period: "",
      text: "Front-end-Bootcamp mit HTML, CSS und JavaScript, mit dem Fokus, echte Oberflächen von Anfang bis Ende zu bauen.",
    },
    {
      title: "Projektaufgaben in HTML, CSS und JavaScript",
      place: "DIO",
      period: "",
      text: "Eine Reihe praktischer Aufgaben der DIO, in denen Seiten und Spiele nachgebaut werden, etwa Stranger Things, Discord, YouTube und Detona Ralph.",
    },
    {
      title: "NLW Agents",
      place: "Rocketseat",
      period: "",
      text: "Praktisches Rocketseat-Event zu Agenten der künstlichen Intelligenz, mit einem Projekt, das in der Woche gebaut und veröffentlicht wird.",
    },
    {
      title: "NLW Connect",
      place: "Rocketseat",
      period: "",
      text: "Praktisches Rocketseat-Event, in dem man in wenigen Tagen eine API von Grund auf baut.",
    },
    {
      title: "Eine CLI in Go bauen",
      place: "Rocketseat",
      period: "",
      text: "Praktische Stunde zum Bau eines Kommandozeilenwerkzeugs in Go.",
    },
    {
      title: "SQL und Datenbanken",
      place: "",
      period: "",
      text: "Beschäftigung mit SQL anhand der Datenbanken einer Bibliothek und eines Streamingdienstes, einschließlich Tabellen und Beziehungen.",
    },
    {
      title: "Einführung in die Programmierung",
      place: "EBAC",
      period: "",
      text: "Erster Kontakt mit Programmierlogik und den Grundideen, die man braucht, um Code zu schreiben.",
    },
    {
      title: "Programmierlogik in JavaScript",
      place: "DIO",
      period: "",
      text: "Logikaufgabe mit Entscheidungsstrukturen in JavaScript, um die Stufe eines Helden zu bestimmen.",
    },
    {
      title: "Zu einem Open-Source-Projekt auf GitHub beitragen",
      place: "DIO",
      period: "",
      text: "Praktisches Labor dazu, wie man zu einem Open-Source-Projekt beiträgt: Fork, Branch und Pull Request.",
    },
    {
      title: "Tech-Karriere-Woche",
      place: "Alura",
      period: "",
      text: "Eine Woche Inhalte zu Karriere in der Technologie und zu künstlicher Intelligenz, mit einem Blick auf den Markt und auf mögliche Wege.",
    },
    {
      title: "Universo Photoshop",
      place: "brainstorm.academy",
      period: "",
      text: "Kurs zu Adobe Photoshop und Grafikdesign, um Bilder für Oberflächen und Inhalte zu erstellen und zu bearbeiten.",
    }
  ],

  recommendations: [
    {
      role: "Full-Stack-Entwickler, im selben Team bei ByStartup",
      date: "3. August 2026",
      paragraphs: [
        "Ich hatte die Gelegenheit, mit Rafael Henrique Blanco bei ByStartup zu arbeiten, und kann sagen, dass er einer der solidesten und zuverlässigsten Profis war, mit denen ich je gearbeitet habe.",
        "Eine seiner größten Stärken ist die Fähigkeit, hochkomplexe Projekte schnell und in hoher Qualität zu führen, ohne die Kontrolle oder die Ruhe zu verlieren. Er liefert beständig, organisiert seine Arbeit gut und verwandelt schwierige technische Herausforderungen in klare, gut umgesetzte Lösungen.",
        "Neben exzellentem technischem Wissen und Erfahrung in der Softwareentwicklung ist Rafael äußerst professionell, verantwortungsbewusst und organisiert. Er bleibt unter Druck reif, kommuniziert sachlich und hebt das Niveau des Teams um ihn herum.",
        "Ich empfehle Rafael ohne jeden Zweifel. Ich bin sicher, dass er ein großer Gewinn für jedes Team sein wird, das jemanden Erfahrenen und Zuverlässigen sucht, der komplexe Projekte exzellent umsetzen kann.",
      ],
    },
    {
      role: "COO Technologie, hat Rafael bei ByStartup direkt betreut",
      date: "2. August 2026",
      paragraphs: [
        "Rafael ist die Art Entwickler, die dem Team Ruhe gibt. In unseren Gesprächen waren seine große technische Sicherheit und seine Proaktivität deutlich.",
        "Er wartet nicht, bis Probleme auftreten; er erkennt sie schon in den Planungsmeetings, schlägt gute Praktiken vor und sorgt dafür, dass das Endprodukt die bestmögliche Qualität hat.",
        "Ausgezeichneter Profi!",
      ],
    },
  ],
};
