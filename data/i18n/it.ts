import type { ContentText } from "./types";

/**
 * Contenuti lunghi in italiano. Le liste seguono l'ordine dei file portoghesi in data/.
 * I testi alternativi delle immagini non sono tradotti qui: arrivano dalla versione inglese.
 */
export const it: ContentText = {
  projects: {
    "nlw-agents": {
      summary:
        "Assistente di meta per videogiochi realizzato al NLW Agents di Rocketseat: scegli il gioco, chiedi di strategia, build o consigli e ricevi la risposta di Gemini direttamente nella pagina. È online su GitHub Pages.",
      points: [
        "Front-end puro in HTML, CSS e JavaScript, senza back-end: il browser chiama l'API di Gemini con fetch e async/await.",
        "Selettore con 10 giochi, da Valorant ed Elden Ring a Hollow Knight e Undertale.",
        "Il prompt è strutturato: chiede risposte di massimo 500 caratteri, senza saluti, e ordina di dire \"Non lo so\" invece di inventare.",
        "La ricerca di Google è attiva nella chiamata al modello gemini-2.0-flash e la data di oggi entra nel prompt, così la risposta segue la patch attuale.",
        "Usi la tua chiave API di Gemini, scritta nel modulo, e la risposta in Markdown diventa HTML con showdown.js.",
      ],
    },
    unibyte: {
      summary:
        "Convertitore da testo a sistemi numerici: scrivi un testo e vedi ogni carattere in ASCII decimale, binario a 8 bit, esadecimale e ottale, e puoi anche riconvertire il binario in testo. È online su Vercel.",
      points: [
        "Ogni carattere diventa codice ASCII, binario a 8 bit, esadecimale e ottale, con charCodeAt e toString nelle basi 2, 16 e 8.",
        "Il percorso inverso accetta binario con 8 bit per carattere, separato da spazi, e restituisce il testo.",
        "Un pulsante copia il binario con un clic e i risultati compaiono scritti carattere per carattere.",
        "Tema scuro e tema chiaro, con cambio tramite pulsante.",
        "Schede informative spiegano il sistema binario, Unicode, l'elaborazione del testo e le codifiche. Fatto solo con HTML, CSS e JavaScript, senza framework.",
      ],
    },
    "starwars-api-jwt": {
      summary:
        "API REST in Node.js ed Express con registrazione e login tramite JWT e consultazione dei personaggi della SWAPI protetta da token. Ha documentazione interattiva su Swagger e test automatici con Jest. Gira in locale.",
      points: [
        "Registrazione e login: la password è salvata con hash bcrypt e il login restituisce un token JWT valido per 1 ora.",
        "La rotta GET /starwars/character/:id risponde solo con il token nell'header: senza token arriva 401 e con token non valido 403.",
        "Il servizio recupera il personaggio dalla SWAPI (swapi.dev) e la risposta contiene anche i dati dell'utente presenti nel token.",
        "Swagger UI su /api-docs con le tre rotte e il pulsante Authorize per provare con il Bearer token.",
        "Codice a livelli (rotte, controller, servizio e middleware), ES Modules e test con Jest e Supertest. Gli utenti restano in memoria, senza database.",
      ],
    },
    "express-pg-api": {
      summary:
        "API REST di utenti in Node.js ed Express con PostgreSQL: CRUD completo, validazione dell'input con Joi ed errori standardizzati. Il database è pensato per girare in un container Docker. Gira in locale.",
      points: [
        "CRUD su /api/user: creare, elencare, cercare per id, aggiornare ed eliminare.",
        "Validazione con Joi su POST e PUT: nome di almeno 3 caratteri ed e-mail valida, con stato 400 e il messaggio dell'errore.",
        "Query parametrizzate con il pool di pg e tabella users creata all'avvio (id seriale, e-mail unica e created_at).",
        "Risposte nello stesso formato (status, message e data), 404 per utente inesistente e un middleware centrale degli errori.",
        "Configurazione tramite variabili d'ambiente con dotenv, CORS attivo e PostgreSQL in un container Docker, come descrive il README.",
      ],
    },
    "gerenciador-de-assinaturas": {
      summary:
        "Sistema da riga di comando in Python per gestire gli abbonamenti mensili, realizzato alla Python Week 2025. Aggiungi, paghi e rimuovi abbonamenti, vedi il totale mensile e generi un grafico delle spese degli ultimi 12 mesi. Dati in SQLite con SQLModel.",
      points: [
        "Menu nel terminale con sei opzioni: aggiungere, rimuovere, vedere il valore totale, vedere le spese degli ultimi 12 mesi, pagare e uscire.",
        "Validazione della data (gg/mm/aaaa) e del valore (Decimal) prima di salvare l'abbonamento.",
        "Il pagamento del mese non si duplica: se esiste già un pagamento nello stesso mese e anno, il sistema avvisa e non registra.",
        "SQLModel con le tabelle Subscription e Payments collegate da chiave esterna, in un database SQLite. Rimuovendo un abbonamento si eliminano anche i suoi pagamenti.",
        "Grafico a linee con matplotlib che mostra il totale pagato per mese, e codice separato in modelli, servizio e interfaccia.",
      ],
    },
    "diario-de-momentos": {
      summary:
        "Un diario personale in Django per registrare i momenti della giornata, segnare chi era con te e seguire la tua routine di scrittura con i grafici di Chart.js. È online su PythonAnywhere, con dati dimostrativi e temi chiaro e scuro.",
      points: [
        "Diário de Momentos è nato come progetto Django ed è stato ridisegnato: palette blu e viola, sfondo con griglia e sfumatura, card con immagine di onde e icone Tabler Icons. Funziona su telefono e desktop e ha temi chiaro e scuro, che seguono il sistema e si cambiano dal menu.",
        "La dashboard mostra i totali di voci, voci del mese, persone e tag, un grafico a barre delle voci per mese e un grafico ad anello della distribuzione per persona, realizzati con Chart.js, oltre alle voci più recenti.",
        "Ogni voce ha titolo, testo, tag liberi (con suggerimenti tra quelli già usati) e le persone che erano con te. L'elenco è fatto di card, con ricerca per titolo o testo, filtri per tag e per persona e paginazione da sei in sei.",
        "Persone: registrazione con foto facoltativa e conteggio dei momenti; cliccando su una persona si filtrano le sue voci. La vista per giorno raccoglie tutto ciò che è stato scritto in una data e permette di eliminare le voci del giorno, con conferma. Ogni azione mostra un messaggio di successo o di errore.",
        "Realizzato con Python e Django 5.1 su SQLite, template Django e Tailwind CSS, con WhiteNoise per i file statici. Un comando dedicato, seed_demo, riempie il diario con 10 persone fittizie e 48 momenti distribuiti nell'ultimo anno, e sono questi i dati che mostra il sito online, sul piano gratuito di PythonAnywhere.",
      ],
    },
    "api-nlw-connect": {
      summary:
        "API di inviti dell'NLW Connect di Rocketseat, in Node.js e TypeScript: Fastify con Zod e Swagger, PostgreSQL tramite Drizzle e Redis per la classifica e il conteggio dei clic. Ogni persona si iscrive, riceve un link d'invito e sale in classifica quando qualcuno entra tramite quell'invito.",
      points: [
        "L'API è stata realizzata durante l'NLW Connect (Node.js), un evento di Rocketseat, e risolve un programma di inviti: la persona si iscrive all'evento, riceve un link d'invito e segue clic, inviti accettati e posizione in classifica.",
        "Le rotte sono sei: POST /subscriptions per iscriversi (con l'id di chi ha invitato, facoltativo), GET /invites/:subscriberId, che conta il clic e reindirizza al front-end, e quattro consultazioni: GET /ranking e i totali di clic, inviti e posizione di ogni partecipante, sotto /subscribers/:subscriberId/ranking.",
        "Le iscrizioni stanno in PostgreSQL, con la tabella dichiarata e interrogata tramite Drizzle ORM e l'e-mail unica: chi si iscrive di nuovo riceve lo stesso id. Redis conserva ciò che cambia di continuo: un sorted set con i punti di ogni invitante e un hash con i clic di ogni link.",
        "Fastify usa Zod come validatore e serializzatore: lo stesso schema valida il corpo, definisce la risposta e genera la documentazione Swagger interattiva su /docs. Il CORS è abilitato perché il front-end acceda all'API.",
        "PostgreSQL e Redis partono con Docker Compose. In sviluppo il codice gira con tsx, il build si fa con tsup e il progetto ha Biome configurato.",
        "Per produrre le immagini ho eseguito l'API in locale con PostgreSQL e Redis veri: la documentazione Swagger, le chiamate curl e lo stato di Redis e del database sono reali, con dati fittizi. L'API non ha una versione online.",
      ],
    },
    "eye-controlled-mouse": {
      summary:
        "Controllo del mouse con gli occhi in Python: la fotocamera segue l'iride con MediaPipe, OpenCV disegna i punti e PyAutoGUI muove il cursore. Battere le palpebre simula il clic.",
      points: [
        "Il progetto mostra come controllare un computer senza mani usando solo una webcam e la visione artificiale. È un unico script, main.py, di circa 55 righe.",
        "Ogni fotogramma della fotocamera viene specchiato e convertito in RGB, e MediaPipe Face Mesh, con il raffinamento dell'iride attivo, restituisce i punti del volto. I landmark da 474 a 477 sono quelli dell'iride, e OpenCV disegna quei punti sull'immagine in una finestra.",
        "La posizione dell'iride viene moltiplicata per la dimensione dello schermo e per un fattore di velocità, limitata ai bordi e smussata con una media col punto precedente prima che PyAutoGUI muova il cursore. speed_factor (2.0) e smoothing_factor (0.5) sono in cima al file.",
        "Il clic nasce dal battito di palpebre: il codice misura la distanza verticale tra due punti della palpebra dell'occhio sinistro (landmark 145 e 159). Quando scende sotto 0.008, PyAutoGUI clicca e si ferma un secondo per non ripetere.",
        "Le dipendenze sono solo OpenCV, MediaPipe e PyAutoGUI, con Python 3.6 o superiore. Poiché il progetto gira direttamente su fotocamera e cursore, le immagini qui mostrano il codice, i parametri e il flusso, invece di schermate di un'interfaccia.",
      ],
    },
    coachup: {
      summary:
        "SaaS multi-tenant per palestre e personal trainer: ognuno ottiene la propria app di allenamento con il proprio marchio, installabile su Android e iPhone senza app store. Piani in base al numero di allievi, Pix o carta e 7 giorni gratis. Sono cofondatore e CTO e ho costruito tutto il sistema.",
      points: [
        "CoachUp è un SaaS multi-tenant: ogni palestra o personal trainer ottiene la propria app di allenamento, con nome, colore, logo e indirizzo propri, che l'allievo installa su Android o iPhone come PWA, senza passare da un app store. L'accesso avviene con Google, password o link via e-mail, e un solo login può gestire più spazi.",
        "Nella dashboard, la schermata «Per oggi» elenca ciò che richiede un'azione, accanto ai KPI, al grafico degli allenamenti, alla mappa di engagement con gli orari di punta e al conteggio degli allievi per istruttore.",
        "Allievi: invito tramite link o WhatsApp, editor di piano in rotazione A, B, C e piani pronti, storico degli allenamenti, anamnesi con LGPD e PAR-Q, misure, file privati con link a scadenza e sedi.",
        "Contenuti e coinvolgimento: modelli di allenamento e libreria di esercizi con video, moderata dall'admin, più bacheca avvisi, sfide e classifica a punti.",
        "App dell'allievo: timer di recupero, registro dei carichi, temi chiaro e scuro, opzioni di accessibilità, promemoria con notifica sul telefono e schermate di allenamento salvate sul dispositivo per aprirsi anche senza segnale.",
        "Marchio e fatturazione: colori, logo, QR code e pagina pubblica per promuovere l'app, più istruttori e sedi e gestione dell'abbonamento. Il piano dipende dal numero di allievi attivi (da R$ 39,90 a R$ 299,90 al mese), con fatturazione integrata con AbacatePay tramite Pix o carta, 7 giorni gratis, coupon e link di invito.",
        "Admin della piattaforma: MRR, ARR, ricavo medio per account (ARPA), churn, conversione da prova a pagamento, piani, coupon e moderazione della libreria, con 2FA facoltativa.",
        "Sono cofondatore e CTO di CoachUp da ottobre 2026 e ho costruito tutto il sistema, dall'app dell'allievo all'admin della piattaforma e alla fatturazione. Il prodotto è online su orgcoachup.com.br. Gli screenshot provengono da account demo, con dati fittizi.",
      ],
    },
    t2: {
      summary:
        "Sito di T2 Educação, una scuola che prepara alle certificazioni finanziarie come CPA, CPRO-R, CPRO-I, CFP e ANCORD. Ho migrato il sito istituzionale, il blog e il centro materiali gratuiti da Framer e WordPress a Next.js 16 e React, con il design system interno Midas UI: 21 pagine principali e più di 110 URL indicizzati.",
      points: [
        "T2 prepara i professionisti alle certificazioni del mercato finanziario, come CPA, CPRO-R, CPRO-I, CFP e ANCORD. Il sito doveva caricarsi in fretta, posizionarsi bene su Google e portare il visitatore dalla prima schermata all'iscrizione. Prima, il sito istituzionale, il blog e il centro materiali gratuiti dipendevano da Framer e WordPress.",
        "Ho ricostruito tutto in Next.js 16 con App Router, React 19, Tailwind CSS 4 e il design system interno Midas UI. La home ha un hero con il docente, un carosello con i piani e i prezzi di ogni corso, il metodo spiegato in tre passi, una garanzia di 15 giorni, le domande frequenti e un blocco di supporto.",
        "Ogni certificazione ha la sua pagina di vendita, con i passi per padroneggiare i contenuti, il piano e il prezzo. Ci sono anche pagine per il corso Visione di Mercato, l'abbonamento con tutti i corsi, i combo, Chi siamo, il corso di HP-12C e un modulo di contatto. In totale, la migrazione copre 21 pagine principali e più di 110 URL indicizzati.",
        "Mi sono occupato di Core Web Vitals, SEO tecnica, accessibilità, animazioni con GSAP e Three.js e del tracciamento end-to-end con GA4, Meta Ads (CAPI) e Google Ads, sincronizzato con il checkout e il database delle vendite. Il sito usa Supabase e Resend, e il dominio passa da Cloudflare.",
        "Sono lo sviluppatore full stack dell'azienda da maggio 2026. L'Hub è il sistema centrale dell'operazione, e il server MCP che ho creato ha reso questa centrale disponibile agli agenti IA, spingendo l'operazione AI-First. Oggi i team di CS, Marketing, Leadership/Gestione e Tecnologia usano l'MCP ogni giorno, con più di 17 mila chiamate. Gli screenshot mostrano il sito pubblico, solo con pagine pubbliche. Le schermate dell'Hub e la piattaforma degli studenti non compaiono qui.",
      ],
    },
    "t2-blog": {
      summary:
        "Blog pubblico di T2 con articoli e guide su certificazioni finanziarie, carriera e mercato, con articolo in evidenza, ricerca, filtro per certificazione e lettura comoda su smartphone. Ho migrato il blog da WordPress a Next.js 16, con il design system Midas UI e una SEO tecnica solida.",
      points: [
        "Il blog è la principale porta d'ingresso organica di T2. Fa parte della migrazione del sito, del blog e del centro materiali gratuiti a Next.js, e servivano una SEO tecnica solida, una lettura comoda su smartphone e un flusso semplice per far pubblicare il team.",
        "La home si apre con un articolo in evidenza, la ricerca «Cosa vuoi imparare?», l'elenco dei più recenti e una griglia di articoli con filtro per certificazione (CPA, CPRO-R, CPRO-I, CFP e ANCORD) e paginazione.",
        "Ogni articolo ha un indice laterale («Vai dritto all'argomento»), autore, data e tempo di lettura, con schema JSON-LD e Open Graph per comparire bene su Google e sui social.",
        "I post vengono scritti e pubblicati nel pannello interno di T2, e il blog rivalida le pagine su richiesta: l'articolo va online in pochi secondi e resta veloce come pagina statica.",
        "Ho fatto il front end in Next.js 16 con Tailwind CSS 4, leggendo i post da Supabase, e GA4 monitora ogni pubblicazione. Gli screenshot mostrano solo contenuti editoriali pubblici.",
      ],
    },
    "t2-docs": {
      title: "Materiali gratuiti T2",
      summary:
        "Portale pubblico di materiali gratuiti di T2: fogli Excel, PDF e quaderni di domande per CPA, CPRO-R, CPRO-I, CFP e ANCORD, con ricerca e filtri per certificazione, tema e formato. Ho migrato il centro materiali a Next.js 16 con Supabase e il design system Midas UI.",
      points: [
        "T2 offre materiali di studio gratuiti a chi prepara una certificazione e a chi vuole allenarsi sul mercato finanziario. Il portale riunisce tutto in un unico catalogo, facile da sfogliare e da trovare su Google, ed è entrato nella stessa migrazione del sito e del blog a Next.js.",
        "Ogni scheda mostra il formato (PDF o foglio Excel), il tema, la descrizione, la dimensione del file e la data di pubblicazione, con i pulsanti per aprire il file e un link alla lezione che lo spiega. Si va da un backtest di Petrobras e da un simulatore Black-Scholes ai quaderni di domande del CFP.",
        "I filtri funzionano in tempo reale: schede per certificazione (CPA, CPRO-R, CPRO-I, CFP e ANCORD), ricerca per titolo o argomento e selettori di tema e formato, con un pulsante per azzerare i filtri e una schermata vuota quando non c'è nulla.",
        "Il catalogo arriva da Supabase, quindi il team pubblica e aggiorna i materiali senza fare deploy. Ho fatto il portale in Next.js 16 con Tailwind CSS 4 e GSAP, con sitemap e robots dinamici per Google e un layout che funziona bene su smartphone.",
        "I materiali sono contenuti di studio pubblici. Nessun dato degli studenti compare nel portale né negli screenshot.",
      ],
    },
    mirante: {
      summary:
        "ERP multi-azienda con punto vendita, NF-e (fattura elettronica brasiliana) integrata con la SEFAZ, finanza con riconciliazione, magazzino, acquisti e K8 Pay per Pix e boleto. Il sistema più grande che abbia mai costruito.",
      points: [
        "Le piccole e medie imprese spesso gestiscono vendite, magazzino, acquisti e finanza in strumenti separati. Mirante riunisce tutto in un unico sistema, con più aziende e filiali nello stesso account e un selettore di unità in alto.",
        "Vendite: una cassa con pagamento e chiusura, ordini con venditori e preventivi. Magazzino con una dashboard dei prodotti sotto la scorta minima o in negativo, catalogo, prezzi, categorie e servizi.",
        "Fisco e acquisti: emissione e gestione di NF-e integrate con la SEFAZ tramite certificato A1, un pannello delle fatture ricevute con manifestazione, richieste d'acquisto con approvazione o rifiuto e ricevimento merci tramite XML, chiave NF-e o a mano.",
        "Finanza: debiti e crediti, apertura e chiusura cassa, conti bancari con estratti e riconciliazione, anticipi, rinegoziazione delle rate, centri di costo e piano dei conti. Ho integrato anche K8 Pay, il gateway di K8 Fintech, per incassare con Pix e boleto.",
        "Gestione: una dashboard con KPI, fatturato anno su anno e previsione delle vendite, un'anagrafica unica di clienti, fornitori e dipendenti, utenti e permessi, un log di audit esportabile, ricerca globale e azioni rapide con Ctrl+K e la personalizzazione di tema, densità e animazioni.",
        "Ho costruito il sistema in ByStartup in circa tre mesi. L'idea del prodotto veniva dal cliente. Prototipo, design del prodotto, sviluppo full stack e infrastruttura erano miei, dal front-end al database, alle integrazioni e al deploy. Gli screenshot vengono da un account di prova con dati fittizi.",
      ],
    },
    gatlas: {
      summary:
        "Atlante interattivo di curiosità basato su dati reali: il cielo di qualsiasi data, i terremoti di oggi, l'altro lato della Terra, la geografia del tuo nome e altre 11 spedizioni, guidate da un gatto cartografo. Senza account, senza server di dati e senza tracciamento.",
      points: [
        "I dati aperti sul cielo, sulla Terra, sulla vita e sulla memoria umana abbondano, ma stanno in portali tecnici e rispondono a domande che nessuno ha fatto. Gatlas fa il percorso inverso: ogni spedizione parte da una domanda semplice, come cosa c'è dall'altra parte della Terra o com'era il cielo il giorno in cui sei nato, e risponde con fonte, data della consultazione e limiti espliciti.",
        "Le spedizioni sono 15, in cinque domini (Universo, Pianeta, Natura, Storia e Umanità). Tra queste: Antes de Mim, con il mondo nel giorno in cui sei nato; Mesmo Céu, che ricostruisce le stelle di una data e le trasforma in un poster in PNG o SVG; Pulso, con i terremoti delle ultime ore sulla mappa; Antípoda; Fronteiras, per vedere il mondo che non esisteva più nel 1945, 1985 o 2000; Xará, la geografia di un nome secondo il censimento dell'IBGE; e Gatélite, la porta verso il mio altro progetto sui satelliti.",
        "Ogni spedizione segue lo stesso contratto, così il visitatore lo impara una volta sola: domanda, modulo minimo, esempi cliccabili, risultato con approfondimenti, metodologia e fonti, salva, condividi e spedizione successiva. Il flusso gestisce caricamento, vuoto ed errore, e ogni mappa o grafico ha una tabella accessibile equivalente.",
        "Il sito è statico (export di Next.js 16) e le richieste partono dal browser direttamente verso le fonti aperte: Open-Meteo, USGS, GBIF, IBGE, Wikimedia, Internet Archive, Banca Mondiale e CelesTrak, tra le altre. Le posizioni degli astri, le fasi della Luna e il cielo stellato vengono calcolati sul dispositivo con astronomy-engine e satellite.js, e le mappe usano d3-geo sui dati di Natural Earth.",
        "C'è un diario locale delle spedizioni visitate, dei preferiti e delle scoperte salvate, con esportazione e importazione in JSON, un link di condivisione riproducibile (i dati personali restano esclusi per impostazione predefinita), una scheda PNG generata nel browser, la ricerca globale con Ctrl+K e il rispetto del movimento ridotto. Il pannello di accessibilità SeeB, mio altro progetto, è incorporato in tutte le pagine.",
        "Il design è un cielo aperto con la Terra che sorge: tipografia condensata, una scheda con angoli a parentesi per ogni strumento, una coppia di colori per dominio e un footer con un gatto gigante i cui occhi seguono il cursore. La SEO è stata pensata fin dall'inizio, con metadati e immagine Open Graph propri per ogni spedizione, JSON-LD, sitemap e manifest. È un progetto personale open source, con licenza MIT.",
      ],
    },
    carretel: {
      summary:
        "Il mio SaaS per i laboratori di cucito: registra il taglio, prova la consegna e incassa con Pix dal telefono, anche con segnale debole. Bilingue, in portoghese e spagnolo.",
      points: [
        "I titolari dei laboratori di cucito, molti della comunità boliviana di São Paulo, gestiscono tagli, consegne e pagamenti su un quaderno e su WhatsApp. Quando c'è un disaccordo su quantità o prezzo, non c'è prova di niente. Carretel risolve con tre verbi: registrare, provare e incassare.",
        "Registrare: un taglio in arrivo si annota con foto, quantità e prezzo dettati a voce, griglia delle taglie, scadenza e accessori, e la produzione si annota per persona, operazione e macchina. Provare: un link pubblico mostra foto, griglia, importo e un codice di verifica, e il cliente conferma su WhatsApp senza creare un account. L'accettazione salva ora, browser e IP e resta immutabile nel database.",
        "Incassare: lo schermo mostra chi deve e da quanti giorni, genera un messaggio WhatsApp pronto con Pix Copia e Cola e un QR Code (BR Code con CRC16 scritto nel progetto) e accetta pagamenti totali o parziali. C'è anche una chiusura settimanale con ricevuta bilingue, un calcolatore del prezzo giusto per capo, l'esportazione dei dati secondo la LGPD e la cancellazione dell'account.",
        "L'app è offline first: le azioni entrano in una coda idempotente in IndexedDB e si sincronizzano quando torna il segnale, con service worker e installazione come PWA. È multi-tenant, con isolamento per laboratorio testato contro un vero Postgres.",
        "Gli abbonamenti passano da AbacatePay, con un webhook validato tramite HMAC-SHA256. L'interfaccia segue WCAG 2.2 AA, con grandi aree di tocco e SeeB integrato, e il progetto ha test con Vitest, test di proprietà con fast-check e test di accessibilità con Playwright e axe.",
        "È un mio prodotto, dall'idea alla specifica, al design e al codice. È in pre-lancio.",
      ],
    },
    gatelite: {
      summary:
        "La Terra di oggi, vista dall'alto: scegli un luogo e guarda l'immagine satellitare del giorno, quali satelliti ci sono passati sopra, com'è cambiato dal 2000 e cosa succede lì vicino in questo momento. Tutto con i dati aperti della NASA, senza login e senza database.",
      points: [
        "Il nome unisce gato (gatto) e satélite (satellite). Le immagini satellitari della NASA sono aperte, ma sparse in portali tecnici. Gatélite le riunisce in un unico sito, fatto per chi vuole vedere dall'alto il proprio quartiere, la propria città o l'intero pianeta.",
        "Esplora: un globo con il mosaico giornaliero dei satelliti NASA (VIIRS e MODIS), Landsat e Sentinel a 30 m, infrarosso, luci notturne, temperatura e fumo. Quando lo zoom supera ciò che l'immagine del giorno può mostrare, la mappa passa da sola a un livello ad alta risoluzione in cui si vedono case, isolati e il Cristo Redentore. Tutta la vista vive nell'URL.",
        "La scheda Meteo mostra gli ultimi 14 giorni del luogo uno accanto all'altro e stima la nuvolosità di ciascuno dal colore dell'immagine, con alba e tramonto. I passaggi di 14 satelliti nelle ultime e prossime 24 ore sono calcolati nel browser, con SGP4 in un Web Worker. C'è anche un time-lapse dello stesso giorno dell'anno dal 2001 e un prima e dopo con una tendina da trascinare.",
        "Il pianeta adesso: una mappa del mondo con giorno e notte che avanzano in tempo reale, le luci delle città, la flotta di satelliti in diretta, gli eventi naturali attivi (incendi, tempeste, vulcani e iceberg) e le foto della camera EPIC, scattate a 1,5 milioni di km.",
        "Niente account né database: l'URL conserva la vista, il dispositivo conserva i luoghi salvati e il server fa solo cache delle API esterne. Il dominio (orbite, nuvole, sole ed eventi) è fatto di regole pure testate con Vitest. È un progetto personale open source, con licenza MIT e senza legami ufficiali con la NASA.",
        "È anche la spedizione 15 di Gatlas, il mio atlante di curiosità, e il repository ha un unico comando (verificar) che esegue il controllo dei tipi, i test e la build.",
      ],
    },
    "merry-office": {
      summary:
        "Un ufficio virtuale 2D su una nave pirata, dove seguo dal vivo i miei agenti al lavoro: le sessioni di Claude Code e i bot del mio team. Ogni personaggio mostra l'azione attuale in un fumetto, e il cielo segue l'ora di São Paulo.",
      points: [
        "Uso più agenti di IA allo stesso tempo e volevo vedere, in un'unica schermata, chi sta lavorando, chi ha finito e chi ha bisogno di me. Merry Office trasforma tutto questo in una nave tagliata di lato, come una casa delle bambole: ogni bot ha la sua stanza, ogni progetto di Claude Code diventa una barchetta che naviga accanto e ogni sessione diventa un membro dell'equipaggio su di essa.",
        "Ogni personaggio mostra cosa sta facendo in un fumetto, con uno stato animato: al lavoro, sta pensando, aspetta te, errore, inattivo o ha finito. Le sessioni di Claude Code arrivano tramite gli hook (PreToolUse, PostToolUse, Notification, Stop e SubagentStop), e lo stato dei bot remoti arriva tramite un Worker su Cloudflare.",
        "Il selettore nell'angolo passa tra tre viste: Nave, Bacheca ed Elenco. La Bacheca ha una colonna per stato, dal più urgente agli inattivi, e l'Elenco è una tabella che si ordina per nome, luogo, stato o tempo. Entrambe hanno filtri e ricerca per nome, barca o azione.",
        "Quando una sessione chiede un permesso, la richiesta compare nel pannello con il comando e i pulsanti Approva e Nega. Se non rispondo, la richiesta torna al terminale di Claude Code. Il pannello di ogni sessione mostra anche gli ultimi strumenti usati, gli errori e brevi estratti delle richieste e delle risposte.",
        "Il tasto M apre il diario di bordo, con il riepilogo della giornata: attività concluse, sessioni di Claude, bot attivi e chi ha bisogno di me. Il titolo della scheda mostra quanti stanno aspettando, e una campanella avvisa con suono e notifica quando qualcuno inizia ad aspettare o va in errore. Il cielo segue l'ora di São Paulo, con tramonto, stelle e lanterne accese di notte.",
        "Il front end è React 19 con PixiJS, e il server locale usa Hono con SSE per il tempo reale. Tutta la grafica è disegnata in codice. Funziona solo su localhost, senza telemetria, e può essere avviato con Docker. Gli screenshot sono della modalità demo, con dati di esempio. È un progetto personale open source, con licenza MIT.",
      ],
    },
    insightdesk: {
      summary:
        "Caso di studio universitario, del corso Fondamenti di gestione dei progetti: la pianificazione di un prodotto digitale con IA generativa che legge le conversazioni dell'assistenza clienti e indica i temi più importanti, con Lean Canvas, roadmap e matrice dei rischi.",
      points: [
        "La sfida era pianificare, e non programmare, un prodotto con IA generativa per un cliente che ha migliaia di ticket, chat ed e-mail di assistenza e non riesce a dare priorità ai temi critici né a preparare piani d'azione rapidi.",
        "La proposta è InsightDesk: ogni settimana il team invia le conversazioni di assistenza in CSV e riceve i temi più importanti, in ordine di priorità, con 3 esempi reali e un'azione suggerita per ciascuno. L'IA suggerisce e la persona decide.",
        "La pianificazione segue il percorso decisionale di un manager: problema e valore nel Lean Canvas, definizione dell'MVP con priorità MoSCoW, roadmap di 3 fasi in 16 settimane con punti decisionali, ciclo di vita dalla scoperta all'evoluzione e matrice dei rischi di progetto e di IA, con mitigazione, piano di emergenza e responsabile.",
        "La decisione centrale è stata validare la qualità dell'IA con dati reali prima di costruire, perché il rischio maggiore non è programmare il prodotto, ma che l'IA non sia abbastanza affidabile perché il team agisca sulla base di essa.",
        "Le tavole sono state pubblicate su un sito GitHub Pages, insieme al documento teorico e al documento dell'MVP. Tutti i numeri sono stime di pianificazione, non risultati misurati.",
      ],
      alts: [
        "Lean Canvas di InsightDesk, con la visione del prodotto in una pagina",
        "Roadmap visiva di InsightDesk, con 3 fasi in 16 settimane",
        "Matrice dei rischi di InsightDesk, con 6 rischi e 6 responsabili",
        "Pagina iniziale di InsightDesk, con i link alle tavole e ai documenti",
      ],
    },
    "unicorp": {
      summary:
        "Sito di una scuola di corsi nell'area della salute a São Paulo, con i 29 corsi, il tirocinio, le testimonianze, le sedi e la preiscrizione. Progetto sviluppato solo a scopo di studio: non è il sito ufficiale di Unicorp e non ha avuto fini commerciali. Tutti i diritti sulle immagini appartengono integralmente alla scuola (Unicorp).",
      notice:
        "Progetto sviluppato solo a scopo di studio. Non è il sito ufficiale di Unicorp e non ha avuto fini commerciali. Tutti i diritti sulle immagini appartengono integralmente alla scuola (Unicorp).",
      points: [
        "Questo progetto è stato sviluppato solo a scopo di studio. Non è il sito ufficiale di Unicorp e non ha avuto alcun fine commerciale. Tutti i diritti sulle immagini, le foto, il logo e gli altri materiali visivi appartengono integralmente alla scuola (Unicorp).",
        "Il sito presenta la scuola e porta il visitatore fino alla preiscrizione. La pagina iniziale si apre con il titolo Corsi nell'area della salute con tirocinio garantito e i pulsanti Fare la preiscrizione e Vedere i 29 corsi, con scorciatoie per la segreteria su WhatsApp.",
        "La sezione dei corsi permette di filtrare per modalità (tecnico, professionalizzante, post laurea e istruzione per giovani e adulti) o cercare per nome, e ogni corso ha la sua pagina, con formato, sede, foto della classe e il percorso verso la preiscrizione.",
        "Più in basso ci sono il tirocinio garantito nella salute, con foto delle classi, la sezione sulla scuola, le testimonianze degli studenti, le sedi di São Paulo, João Pessoa e Rio Branco e le domande frequenti.",
        "La preiscrizione 2027 ha un modulo con nome, WhatsApp, e-mail, corso di interesse e turno preferito, che prepara il messaggio con cui la segreteria conferma il posto su WhatsApp.",
        "Ho fatto il sito con Next.js 16, React 19, TypeScript e Tailwind CSS 4, pubblicato su Vercel, con un layout pensato per cellulare e computer.",
      ],
    },
    "helena-duarte": {
      summary:
        "Sito di presentazione di un'insegnante immaginaria di portoghese, scrittura, inglese e latino, con mascotte animata, tema giorno e notte e audio in sei lingue.",
      points: [
        "Progetto realizzato a scopo accademico e di studio. È il sito di un'insegnante privata immaginaria, la Profª Helena Duarte, che dà lezioni di portoghese, scrittura, inglese e latino.",
        "La pagina ha un'apertura animata in cui la mascotte Cachola annaffia un giardino, un pulsante per passare dal giorno alla notte, una sezione sulle lingue con pronuncia in audio (portoghese, inglese, norvegese, svedese, latino e greco antico) e la correzione dei temi secondo le cinque competenze dell'Enem.",
        "Nel piè di pagina, la mascotte è disegnata su canvas con migliaia di capelli.",
        "Il modulo di contatto convalida i dati e mostra la conferma di invio, ma funziona solo come dimostrazione e non invia messaggi. Le foto dell'insegnante sono illustrative e mostrano una persona immaginaria.",
      ],
      alts: [
        "Pagina iniziale della Profª Helena Duarte con il tema giorno, con un ritratto illustrativo dell'insegnante e la mascotte Cachola",
        "Pagina iniziale della Profª Helena Duarte con il tema notte, con sfondo scuro e stelle",
        "Sezione lingue, con la pronuncia della stessa parola in sei lingue",
        "Sezione scrittura, con un testo corretto secondo le cinque competenze dell'Enem",
        "Sezione chi sono, con la presentazione dell'insegnante immaginaria",
        "Piè di pagina con la mascotte Cachola disegnata su canvas con migliaia di capelli",
      ],
    },
    diamond: {
      summary:
        "Sito di studio in Webflow per DIAMOND, agenzia fittizia di design, marca e tecnologia. Il motto è Tagliamo le idee finché diventano marchi di alto valore. Progetto accademico, senza cliente reale.",
      points: [
        "Questo progetto è stato sviluppato solo a fini di studio. DIAMOND è un'agenzia fittizia di design, marca e tecnologia, e il sito non ha avuto alcuno scopo commerciale.",
        "La pagina iniziale si apre in tema scuro, con il titolo Tagliamo le idee finché diventano marchi di alto valore, il menu Servizi, Lavori, Chi siamo, Blog e Contatto e il pulsante Richiedi un preventivo.",
        "Le sezioni presentano ciò che fa lo studio, una selezione di lavori, il chi siamo con numeri e differenze, il Diario di design e il contatto con la fascia Parliamone. Il popup Raccontaci la tua idea chiede nome, telefono, email e il progetto.",
        "C'è una pagina 404 propria, con il messaggio Pagina non trovata e il pulsante Torna all'inizio. Il piè di pagina rende esplicito che è un progetto fittizio di studio.",
        "Ho costruito il sito in Webflow con Webflow CMS, a partire dal template Nutshell di elemis, personalizzato nel tema scuro #12181A con i caratteri Urbanist e Playfair Display.",
        "Ogni nuovo lead attiva un avviso via email e passa da un webhook a Google Apps Script, che registra il contatto in Google Sheets con stato Nuovo, note e origine.",
      ],
    },
    "rogue-one": {
      summary:
        "Sito interattivo di Star Wars fatto in WordPress per la valutazione della materia GCW all'ETEC Parque Belém. Il tema è Rogue One, dalla Ribellione alla Forza, con quiz, modello 3D di R2-D2, personaggi, linea del tempo, articoli e colonna sonora.",
      points: [
        "Rogue One Project è un sito a tema Star Wars, fatto in WordPress per la valutazione della materia GCW all'ETEC Parque Belém. La proposta è unire design, contenuti multimediali e fandom in un'esperienza per chi vuole andare oltre la superficie della Forza.",
        "La pagina iniziale si apre con l'invito Esplora l'Universo di Star Wars, su un collage della saga, e il player della colonna Battle of the Heroes resta nell'angolo.",
        "Nella sezione Chi siamo compare il modello 3D di R2-D2. La sezione Voci della Galassia presenta Anakin Skywalker, Luke Skywalker, Cassian Andor e Ahsoka Tano.",
        "La pagina Universo porta la linea del tempo galattica, a partire da Star Wars: Avventure dei Giovani Jedi. Il Quiz chiede di pianeti, maestri Jedi e della serie Andor.",
        "L'Holocron raccoglie articoli come Tales of the Empire e la storia di Ahsoka Tano. Il menu porta anche a Quiz, Universo, Holocron e Contatto.",
      ],
    },
    "fireflies-of-hope": {
      summary:
        "Blog accademico fatto all'ETEC Parque Belém, la prima esperienza con WordPress. Uno spazio accogliente per racconti reali di superamento della depressione e delle difficoltà emotive, con il motto Illuminare i cammini, condividere la speranza.",
      points: [
        "The Fireflies of Hope è nato all'ETEC Parque Belém come prima esperienza pratica con WordPress. Il sito è uno spazio sicuro per storie di superamento, riflessioni e sostegno emotivo.",
        "La pagina iniziale si apre con il titolo Illuminare i cammini, condividere la speranza e un'illustrazione di lucciole al tramonto. Il menu porta a Racconti, Materiali, Chi siamo e Contatto.",
        "L'area dei racconti presenta testi come La Forza della Resilienza, Mare di Pensieri e Ricominciamenti, con lettura pulita e schede su due colonne.",
        "Ogni racconto apre la propria pagina, con immagine di copertina e il testo. La pagina Chi siamo racconta la storia e lo scopo del progetto.",
        "La sezione Una Risorsa di Speranza riassume la piattaforma: condividere e leggere storie, collegarsi a chi capisce il percorso e trovare risorse per la salute mentale. Il fuoco era una navigazione accogliente, la cura dei racconti e i materiali di sostegno.",
      ],
    },
    gatoterra: {
      summary:
        "Un osservatorio ambientale indipendente del Brasile: i focolai di calore di adesso, gli allarmi di deforestazione, il fumo che arriva al tuo comune e la memoria della foresta, con dati aperti e la fonte di ogni numero in vista, guidato da un gatto guardiano. Niente account, niente server di dati e niente tracciamento.",
      points: [
        "I dati su fuoco, deforestazione, aria e biodiversità in Brasile sono pubblici, ma restano nei portali tecnici di INPE, IBGE e NASA. Gatoterra li trasforma in esperienze che chiunque capisce, senza perdere il rigore di chi li produce: ogni numero mostra fonte, periodo, unità e ciò che non dice.",
        "Sono 18 esperienze in cinque ambiti. Monitor: Terra em Chamas, con i focolai delle ultime ore, Para Onde Vai a Fumaça?, un panorama del fuoco, gli allarmi DETER e la storia del fuoco dal 2003. Memoria: O Que Já Foi Verde, Relógio da Floresta, Memória da Terra, con il PRODES per bioma, stato e comune, e l'Arquivo de Cicatrizes. Territori: i sei biomi, Meu Território, A Dimensão da Perda e Água que permanece. Vita: Habitantes Esquecidos, A Natureza Resiste e foreste frammentate. E Scienza, con metodologia, fonti, glossario e un laboratorio di dati in CSV e JSON.",
        "C'è un contratto scientifico che nessuna schermata rompe: dato mancante non è zero, un focolaio di calore non è un incendio, un allarme non è un tasso annuale, un bioma non è l'Amazzonia Legale e le stime portano un bollino di stima. Ogni esperienza ha fonte, periodo, metodo, stato di errore e alternativa accessibile.",
        "Il sito è statico (export di Next.js 16): le richieste partono dal browser direttamente verso INPE (Queimadas e TerraBrasilis), IBGE, Open-Meteo, NASA e GBIF, e le lunghe serie storiche vengono aggregate da uno script e pubblicate come JSON. Le mappe usano d3-geo, con il Brasile, gli stati e i biomi pre-proiettati in SVG. Niente account, server di dati, pubblicità o tracciamento, e il sito non chiede mai la tua posizione.",
        "Il design è una foresta che si apre: la home parte da un paesaggio fermo nella nebbia e, scorrendo, una finestra di foresta viva cresce fino a riempire lo schermo. I contenuti stanno su fogli di carta sopra una cornice verde notte, e il footer ha una catena montuosa a puntini con la nebbia che si muove e il gatto guardiano in piedi sopra, la stessa silhouette di Gatlas e Gatélite, con un germoglio in testa.",
        "Chiude la trilogia del Gatolab: Gatélite osserva, Gatlas scopre e Gatoterra preserva. Il pannello di accessibilità SeeB, il mio altro progetto, è integrato, il codice usa TypeScript strict con test su node --test, ed è un progetto personale open source con licenza MIT.",
      ],
    },
    cresce: {
      summary:
        "SaaS gestionale per micro e piccole imprese. Ho riscritto il prodotto in Next.js 16 e spostato l'infrastruttura su Neon e Vercel.",
      points: [
        "Il SaaS Cresce+ organizza magazzino, vendite, attività e team di micro e piccole imprese. La versione precedente era sparsa tra Azure, Railway e Hostinger, costosa da mantenere e difficile da far evolvere.",
        "Ho riscritto l'applicazione in Next.js 16 full stack con App Router e Tailwind CSS, con autenticazione e pagamenti tramite Mercado Pago.",
        "Ho migrato il database su Neon PostgreSQL e l'applicazione su Vercel, e centralizzato il dominio.",
        "Ho realizzato anche il sito istituzionale della consulenza, che ha una sua scheda.",
      ],
    },
    xerox: {
      summary:
        "Sistema di produzione per copisterie che ha sostituito i foglietti di cassa cartacei e i fogli di calcolo con registrazioni digitali, magazzino automatico e report in Excel e PDF.",
      points: [
        "In molte copisterie ogni lavoro è annotato su un foglietto e sommato in un foglio di calcolo a fine giornata. Questo porta errori, storico perso e nessun controllo del magazzino. Xerox Manager sostituisce questo flusso con un sistema semplice, tracciabile e in tempo reale.",
        "Il dipendente digita il codice del prodotto, e nome e prezzo si compilano da soli. Regola quantità e prezzo, conferma, e la scorta scende automaticamente. Modifiche e cancellazioni sono permesse solo lo stesso giorno.",
        "L'admin gestisce dipendenti, prodotti e magazzino, con avviso di scorta bassa e correzione manuale, e genera report per periodo con produzione per dipendente e consumo di magazzino, esportati in Excel con tre schede e in PDF.",
        "La sicurezza è stata curata: password con bcrypt, sessioni JWT in cookie httpOnly con una tabella di sessioni revocabili, controllo dei permessi in ogni Server Action e filtri validati con Zod.",
        "È una versione dimostrativa che segue la stessa logica del sistema usato in produzione. Ho fatto tutto, dal database all'interfaccia, con SeeB integrato.",
      ],
    },
    somnus: {
      summary:
        "App per registrare le ore di sonno e scoprire degli schemi: media, notte migliore e peggiore e grafici di andamento, con account personale e accessibilità integrata.",
      points: [
        "Chi vuole dormire meglio ha bisogno di dati semplici e costanti, non di app piene di funzioni inutilizzate. Somnus fa bene una cosa sola: registrare e analizzare le ore dormite.",
        "Il flusso è diretto: accedi, registri la notte e vedi l'analisi. La dashboard mostra la media del sonno, la notte migliore e peggiore, lo storico completo e i grafici di andamento.",
        "L'autenticazione usa Clerk, e ognuno vede solo i propri dati. Il back-end gira su Server Actions di Next.js, tipizzato da capo a fondo con Prisma e PostgreSQL su Neon.",
        "L'accessibilità era un requisito fin dall'inizio, con SeeB integrato. Ho realizzato il progetto da solo, dal database al deploy su Vercel.",
      ],
    },
    bicus: {
      summary:
        "App per servizi, prodotti, affitti e negozi locali, con mappa, chat e annunci in evidenza pagati con Pix, carta o boleto. Su App Store, Google Play e web.",
      points: [
        "Bicus riunisce in un'unica app servizi, prodotti, affitti e negozi della città, con ricerca per distanza e venditori verificati.",
        "L'app mostra gli annunci su una mappa, con scelta della posizione e ricerca dell'indirizzo, e ha una chat integrata per accordarsi direttamente con il venditore.",
        "Il venditore può mettere in evidenza un annuncio. Il pagamento passa da Mercado Pago, con Pix, carta o boleto, e l'evidenza si attiva da sola dopo la conferma. L'app non riceve né salva dati delle carte.",
        "Un'unica base di codice Expo e React Native genera le app iOS e Android e la versione web. L'idea del prodotto veniva dal cliente. Prototipo, prodotto, sviluppo full stack e infrastruttura erano miei.",
      ],
    },
    apertou: {
      summary:
        "Marketplace perché i negozi fisici vendano tramite il telefono, con app, pannello del commerciante e pannello admin. Pix o carta, ripartizione automatica per ogni negozio e ordini da provare prima di comprare.",
      points: [
        "I negozi di quartiere perdono vendite perché non sono sul telefono del cliente, e un e-commerce proprio costa caro. Apertou Comprou porta questi negozi in un marketplace locale, con consegna a domicilio o ritiro in negozio.",
        "Il cliente compra dall'app o dal sito, parla con il negozio in chat e può chiedere articoli da provare prima di pagare, con un ordine di prova. Si paga con Pix o carta.",
        "Ogni negozio ha un conto destinatario su Pagar.me, e l'importo di ogni vendita viene ripartito automaticamente e trasferito sul conto bancario del commerciante. Il pannello guida l'inserimento dei dati bancari e blocca la pubblicazione del negozio finché non sono completi.",
        "Il prodotto ha tre parti: l'app del cliente, il pannello del commerciante e l'admin del marketplace, con grafici di monitoraggio. L'idea veniva dal cliente. Ho fatto prototipo, prodotto, sviluppo full stack e infrastruttura.",
      ],
    },
    junto: {
      summary:
        "App e sito per trovare corse aperte vicino a te, create da persone reali. Vedi chi va, confermi la presenza e crei la tua corsa. Sul web, Google Play e App Store.",
      points: [
        "Correre da soli scoraggia, e organizzarsi in un gruppo di chat non sempre funziona. Junto mostra le corse aperte vicino a te, create da persone reali. La promessa del prodotto: trova qualcuno, correte insieme.",
        "Vedi chi va, confermi la presenza, entri nella chat della corsa, fai il check-in al punto d'incontro e crei la tua corsa, con luogo, giorno e ritmo. Le corse compaiono per quartiere e orario, con un filtro per corse solo femminili. L'app è gratuita, senza carta.",
        "La pagina parla della sicurezza dell'incontro: identità verificata, lista aperta dei confermati, tracciamento in diretta con una persona di fiducia, check-out automatico e pulsante di emergenza. Gruppi e squadre di corsa hanno una pagina, un calendario e corse aperte. La beta è aperta a Rio de Janeiro.",
        "Su App Store e Google Play l'app si chiama \"junto: companhia para correr\". L'idea del prodotto veniva dal cliente. Prototipo, prodotto, sviluppo full stack e infrastruttura sono stati il mio lavoro.",
      ],
    },
    voxx: {
      summary:
        "Sito dell'Agência Voxx, agenzia di marketing digitale a Itapetininga, con animazioni in Framer Motion e un modulo di contatto che invia email.",
      points: [
        "L'agenzia aveva bisogno di un sito che mostrasse il suo lavoro con la stessa qualità visiva che offre ai clienti, senza essere pesante da telefono.",
        "La pagina presenta pianificazione, social media, identità visiva e traffico a pagamento, con animazioni di entrata e di scorrimento fatte in Framer Motion.",
        "L'ho costruito in Next.js 16 con App Router, Tailwind CSS e font Google (Besley e DM Sans). Il modulo invia l'email tramite Resend con Nodemailer, e Google Analytics arriva tramite @next/third-parties.",
      ],
    },
    jotape: {
      summary:
        "E-commerce di orologi originali, realizzato come freelance: catalogo per marca, ricerca, pagamento con Pix o carta tramite Mercado Pago, tracciamento dell'ordine e WhatsApp.",
      points: [
        "Un negozio di orologi originali che aveva bisogno di un e-commerce proprio, dove il cliente compra da solo, a qualsiasi ora.",
        "Il catalogo è organizzato per marca, con ricerca, pagine prodotto e carrello. Il pagamento avviene sul sito stesso, con Pix o carta di credito, elaborato da Mercado Pago.",
        "Il cliente segue l'ordine sul sito e parla con il negozio su WhatsApp. Il negozio si può anche installare come app sul telefono. L'idea del negozio è stata mia, e ho fatto il resto: prototipo, prodotto, sviluppo full stack e infrastruttura.",
      ],
    },
    econverse: {
      summary:
        "Test tecnico di un processo di selezione per Sviluppatore Front-End: una vetrina di prodotti Econverse che consuma un'API esterna, con schede di categoria, carosello e finestra dei dettagli con controllo della quantità.",
      points: [
        "Il test chiedeva una vetrina fedele al layout di Econverse, prendendo i prodotti da un'API esterna. L'ho fatta in React con TypeScript e Vite, con gli stili in Sass.",
        "I prodotti arrivano dall'API tramite Axios, e la risposta viene validata con Zod prima di arrivare allo schermo. TanStack Query gestisce le richieste e tiene i dati in cache per 5 minuti.",
        "La vetrina \"Produtos relacionados\" ha schede di categoria e carosello. Cliccando su un prodotto si apre una finestra con foto, prezzo, descrizione, controllo della quantità e pulsante di acquisto.",
        "Il layout è responsive e la pagina cura l'accessibilità, con ARIA, navigazione da tastiera e HTML semantico.",
      ],
      alts: [
        "Pagina iniziale della vetrina Econverse, con il banner del Black Friday e le categorie",
        "Vetrina dei prodotti correlati, con le schede dei telefoni, i prezzi e le rate",
        "Finestra con i dettagli del prodotto, il controllo della quantità e il pulsante di acquisto",
      ],
    },
    seeb: {
      summary:
        "Widget ed estensione di accessibilità open source, creati per il mio progetto di diploma. Con una riga di script qualsiasi sito ottiene contrasto, filtri per daltonismo, lettore vocale e altro, senza raccogliere dati.",
      points: [
        "Molte persone con ipovisione, daltonismo o ADHD incontrano ostacoli nel leggere il web, e la maggior parte dei siti non offre alcuna regolazione. SeeB è nato come estensione Chromium gratuita ed è diventato anche un widget che qualsiasi sito può integrare con una riga.",
        "Il pannello riunisce filtri per protanopia, deuteranopia, tritanopia e monocromia, alto contrasto, inversione dei colori e modalità scura, testo ingrandito, spaziatura, grassetto, link sottolineati ed evidenziati, righello e linea di focus per la lettura, luminosità e saturazione, nascondere le immagini, fermare le animazioni, evidenziare il focus da tastiera, un cursore grande e un lettore vocale con scelta di voce e velocità.",
        "Il widget è servito via CDN su Cloudflare Pages, quindi ogni miglioramento arriva subito a chi lo usa già. La documentazione pubblica mostra come integrarlo in HTML puro, Vite, Vue, Angular e Next.js con App Router, compresi i dettagli di SSR e idratazione che ho risolto da solo integrando il widget in progetti Next.js.",
        "L'estensione usa Manifest V3, chiede solo i permessi storage e activeTab ed è sul Chrome Web Store. Non si raccoglie nulla: le preferenze restano nel browser.",
        "Oggi SeeB è integrato nei miei progetti, come Carretel, Xerox Manager, Somnus, Giz, Velory, la dashboard Excel, l'Agência Voxx e il sito istituzionale di Cresce+ Futuro. Ho curato la parte tecnica del progetto di diploma all'ETEC Parque Belém e continuo a mantenerlo come progetto aperto su GitHub.",
      ],
    },
    "domlayers-3d": {
      summary:
        "Estensione per Chrome e Firefox che apre qualsiasi pagina in livelli 3D, trova i problemi di z-index, spiega perché un elemento finisce dietro un altro e prova la correzione CSS direttamente sulla pagina.",
      points: [
        "Metti z-index: 9999 e l'elemento resta comunque dietro. DOMLayers 3D è nato per risolvere proprio questo: apre la pagina come una pila di livelli in 3D e mostra chi sta coprendo chi.",
        "L'estensione trova i difetti da sola, come uno z-index intrappolato dentro un contenitore, uno z-index senza effetto e un menu tagliato da overflow, e spiega ognuno in una frase, per esempio: \"lo z-index 9999 di #period-menu vale solo dentro #toolbar\".",
        "Propone il CSS della correzione e lo prova sulla pagina: lo applica, fa un nuovo screenshot, controlla se ha funzionato e ti lascia copiarlo o annullarlo. Avvisa anche degli effetti collaterali, indicando cos'altro cambierebbe posizione.",
        "Nel 3D puoi ruotare, ingrandire, guardare dall'alto o di lato e filtrare per contesto di impilamento, con scorciatoie da tastiera. Alla chiusura, l'estensione sparisce senza lasciare tracce.",
        "Fatta con TypeScript, Three.js e WebExtensions, usando WXT, con test in Vitest e Playwright. Funziona al 100% in locale: non fa nessuna richiesta di rete e scarta lo screenshot della scheda alla chiusura. È open source con licenza MIT e ha un sito proprio con una demo da provare senza installare.",
      ],
      alts: [
        "Sito di DOMLayers 3D, con il titolo \"Il tuo z-index non funziona. Scopri perché.\"",
        "Demo di DOMLayers 3D con la pagina aperta in livelli e l'elenco dei 4 problemi trovati",
        "Problema di z-index spiegato nel pannello laterale, con il CSS della correzione suggerita",
        "Correzione in prova: il menu ora sta davanti alle schede e il CSS può essere copiato",
        "Vista laterale dei livelli dopo la correzione in prova",
      ],
    },
    giz: {
      title: "GIZ, assistente IA",
      summary:
        "Agente IA che riceve un breve brief e scrive i testi per WhatsApp, Instagram ed email. Protegge i dati personali prima di chiamare il modello e pubblica solo con l'approvazione di una persona.",
      points: [
        "Progetto per la sfida \"Seu Primeiro Agente de IA\" (Il tuo primo agente IA). Giz è una catena di palestre fittizia il cui team perde tempo a scrivere annunci e campagne per ogni canale.",
        "L'agente lavora in quattro fasi. Prima il server maschera CPF (codice fiscale brasiliano), telefono, email e numeri di carta prima che qualcosa vada al modello. Poi capisce la richiesta, scrive e rivede. Alla fine una persona legge, modifica e approva. Nulla viene pubblicato da solo.",
        "Le fasi del modello usano persona, meta-prompting, few-shot e verifica tramite domande, con output JSON per concatenare una fase alla successiva e una temperatura diversa per compito (0,2 per smistamento e revisione, 0,8 per la scrittura).",
        "Il testo del dipendente arriva delimitato ed è trattato come dato, per evitare la prompt injection. La guida del marchio vieta di promettere risultati fisici, dare consigli sanitari e inventare informazioni.",
        "Il back-end è fatto di funzioni serverless Node.js su Vercel, con risposte in streaming NDJSON. Il front-end è HTML, CSS e moduli JavaScript, senza framework. Il modello è Gemini 3.5 Flash-Lite, con gemini-flash-lite-latest come riserva.",
      ],
    },
    profundo: {
      summary:
        "Il mio sito che trasforma una foto comune in una scena 3D interattiva. L'IA stima la profondità nel browser stesso, e vedi la foto nei modi Parallax, Relevo, Pontos e Mapa. La foto resta sul dispositivo.",
      points: [
        "Profundo è un mio progetto: un sito statico che prende una foto e costruisce una scena 3D da ruotare, illuminare e sfocare. È online su imgprofundo.vercel.app, con il codice aperto su GitHub e licenza MIT.",
        "La profondità arriva dal modello Depth Anything V2 Small, che gira nel browser, sulla GPU con WebGPU o sul processore con WebAssembly. Se chiedi il ritaglio, ORMBG o MODNet separano il soggetto. La mappa viene ingrandita seguendo i bordi della foto, e ciò che era nascosto dietro l'oggetto viene riempito con uno sfondo volutamente sfocato.",
        "Ci sono quattro modi per vedere la stessa foto: Parallax segue lo sguardo, Relevo lascia girarci intorno, Pontos libera ogni pixel nello spazio e Mapa mostra ciò che l'IA vede, con il vicino più chiaro e il lontano più scuro.",
        "Puoi scegliere il punto di fuoco, trascinare la luce, scrivere un titolo dentro la scena, ritagliare il soggetto ed esportare PNG, video, GLB o la mappa di profondità. Un logo o un PNG trasparente diventa un pezzo solido dal proprio contorno, senza passare dall'IA.",
        "Non c'è backend, account, cookie né analytics. La foto non lascia mai il dispositivo. Il modello si scarica una volta, da 27 a 50 MB a seconda della scheda, resta nella cache e poi funziona senza internet. Fatto con TypeScript, Vite, Three.js e shader GLSL.",
      ],
    },
    "neon-pulse": {
      summary:
        "Gioco di sopravvivenza a ritmo, direttamente nel browser. Attacchi e schivi a tempo per moltiplicare i punti, mentre la colonna sonora viene generata al momento e i nemici entrano a tempo. Una partita dura tre minuti e ha un boss lungo il percorso.",
      points: [
        "Neon Pulse è un gioco di sopravvivenza ritmica fatto per il browser, senza registrazione. L'idea è semplice e coinvolgente: prendere il tempo vale più che solo sopravvivere.",
        "Ti muovi con WASD, le frecce o il mouse, lanci l'impulso con spazio o clic e fai un dash con Maiusc o il tasto destro. Prendere il tempo fa esplodere l'onda e dà l'avviso PERFETTO.",
        "Ci sono quattro piste, ognuna con il suo tempo, la sua regola e il suo boss: Boate, a 122 BPM, sul pavimento classico; Patins, a 112 BPM, sul ghiaccio, dove tu e i nemici scivolate; Cratera, a 130 BPM, con lastre che si scaldano e scoppiano a tempo; e Vinil, a 126 BPM, che gira e trascina tutti. I boss sono Metrônomo, Globo, Paredão e Cassete.",
        "Quattro robot tra cui scegliere: Bipe, equilibrato e con cinque vite; Bumbo, lento e con l'onda più grande; Faísca, velocissimo e fragile; e Vitrola, che entra già con dischi che girano. Ogni pista ha la sua musica e la sua classifica.",
        "Fatto con PixiJS 8 e Web Audio, compilato con Vite. Grafica e suoni sono generati nel codice, e la musica nasce da oscillatori, senza file audio. Record e progressi restano salvati sul dispositivo.",
      ],
      alts: [
        "Schermata iniziale di Neon Pulse, con la scelta di pista e robot e il robot Bipe",
        "Partita al livello 1, con due avvisi PERFETTO! dopo aver preso il tempo",
        "Onda dell'impulso che colpisce i nemici a tempo, sopra i blocchi accesi della pista",
        "Dash che lascia una scia blu su una pista piena di nemici",
        "Arena circondata da nemici, con gli avvisi di tempo e il bordo della pista",
      ],
    },
    "voo-de-papel": {
      summary:
        "Un aeroplano di carta tra sedici isole fluttuanti al tramonto. Nel volo libero non c'è orologio, solo isole da timbrare sul passaporto. Nei sei circuiti, ogni anello attraversato restituisce secondi.",
      points: [
        "Voo de Papel è un gioco di volo in 3D nel browser, con aspetto di carta e isole low poly. Prima del decollo scegli la modalità e la piega dell'aereo.",
        "Nel volo libero non c'è orologio: il passaporto registra le isole visitate, da 0 a 16. Nei sei circuiti, come Ronda das Ilhas, Laço do Vento e Pico e Abismo, passare gli anelli in ordine mantiene il tempo.",
        "Tre circuiti hanno un clima proprio: Correio Noturno sparge lanterne da raccogliere, Aviso de Chuva soffia raffiche di lato e Encomenda Gelada mette aquiloni sul percorso.",
        "Ci sono quattro pieghe, ognuna con il suo volo: Clássico, equilibrato; Flecha; Planador; e Andorinha. Guidi con il mouse, WASD o le frecce, e il soffio, con spazio o clic, accelera l'aereo.",
        "Fatto con Three.js e compilato con Vite. La geometria delle isole, la grafica e i suoni sono generati nel codice, in circa 40 draw call. Record e progressi restano salvati sul dispositivo.",
      ],
      alts: [
        "Schermata iniziale di Voo de Papel, a forma di busta, con il volo libero, i sei circuiti e i quattro aerei",
        "Ronda das Ilhas, con l'aeroplano di carta davanti agli anelli tra le isole fluttuanti",
        "Aeroplano di carta che attraversa un grande anello tra le isole, con mongolfiere nel cielo",
        "Volo tra le isole al tramonto, con la scia dell'aereo e il prossimo anello davanti",
        "Aereo che plana tra isole con montagne e alberi, con 30 punti e il secondo anello del circuito",
      ],
    },
    "alquimia-de-bolso": {
      summary:
        "Una sandbox in pixel art con 27 elementi che cadono, bruciano, congelano, germogliano, esplodono e reagiscono tra loro. Ci sono 14 mappe da sconvolgere, 16 sfide e un quaderno con 28 reazioni da scoprire.",
      points: [
        "Alquimia de Bolso è un gioco di simulazione di elementi nel browser. Versi materiali sul banco e osservi cosa succede quando si incontrano.",
        "La tavolozza offre sabbia, acqua, fuoco, lava, ghiaccio, polvere da sparo, acido, pianta, metallo, olio, razzo e altri. Gli strumenti pennello, linea, blocco e secchio aiutano a montare la scena, con annulla, pausa, avanza di un passo, velocità, vento e ribaltamento del banco.",
        "Le 14 mappe cambiano lo scenario, da Vulcão tampado e Ilha do tesouro a Noite de festa e Bolo de aniversário. Le 16 sfide chiedono obiettivi come Chuva no copo, Jardim vertical e Destilaria.",
        "Il quaderno registra le reazioni scoperte, come acqua e lava che diventano pietra e vapore, o mercurio e lava che diventano oro. Ciò che non è ancora stato visto resta segnato come non ancora osservato.",
        "Fatto con Canvas 2D e un automa cellulare in un Uint8Array, senza librerie, compilato con Vite. Grafica e suoni sono generati nel codice. I progressi restano salvati sul dispositivo.",
      ],
      alts: [
        "Banco iniziale di Alquimia de Bolso, con la tavolozza degli elementi, un vulcano di lava e un pozzo",
        "Razzi che esplodono nella mappa Noite de festa, con la nuova reazione di fuoco e olio",
        "Lava che scende su Ilha do tesouro, con la nuova reazione di sabbia e lava che diventano vetro",
        "Schermata delle mappe, con i 14 scenari da scegliere",
        "Quaderno delle reazioni, con 7 reazioni registrate su 28",
        "Schermata delle sfide, con le 16 sfide e le loro stelle",
      ],
    },
    "turno-zero": {
      summary:
        "Rompicapo giornaliero su un pannello 5×5. Ogni mossa fa scorrere tutti i pezzi insieme, e il raggio deve arrivare alla presa prima che finiscano i turni.",
      points: [
        "Turno Zero è un puzzle di luce in una stazione spaziale, con un gatto astronauta che dorme finché non torna la luce. L'obiettivo è portare il fascio fino alla presa entro il limite di turni.",
        "Lo specchio devia il fascio di 90°, la batteria deve essere attraversata dal fascio, l'interruttore si accende e si spegne a ogni turno e la paratia blocca tutto. A ogni mossa tutti i pezzi scorrono insieme finché non urtano qualcosa.",
        "La modalità Giornaliera porta una sfida al giorno. La modalità Infinita attraversa cinque settori della stazione: Base Lunar, Estufa, Mina de Gelo, Duna Vermelha e Parque Orbital.",
        "Ogni settore presenta una novità, come la girandola che gira a ogni turno, il prisma avvitato e la coppia di portali. Ogni fase superata dà uno stemma nell'album, e toccare lo stemma rigioca la fase.",
        "Fatto con Canvas 2D, senza librerie, compilato con Vite. Regole, generatore e risolutore restano separati dallo schermo, e ogni fase generata viene risolta prima di apparire. Ci sono annulla, ripeti, ricomincia e suggerimento.",
      ],
      alts: [
        "Apertura di Turno Zero, con le regole di specchio, batteria, interruttore e paratia",
        "Turno giornaliero alla Base Lunar, con il fascio deviato da due specchi fino alla presa",
        "Fascio che attraversa il pannello dopo una mossa che ha fatto scorrere i pezzi",
        "Pannello con specchi e paratie, con il fascio che sale fino al bordo",
        "Modalità Infinita, fase 1 di riscaldamento alla Base Lunar",
      ],
    },
    "traco-firme": {
      summary:
        "Hai tre secondi per disegnare, a mano libera, il pezzo che manca a ogni opera. Poi la fisica decide se il disegno funziona.",
      points: [
        "Traço Firme è un gioco di disegno e fisica nel browser. Cinque opere aspettano il pezzo che manca, e l'ispezione completa passa da tutte e chiude con una media.",
        "In Roda, il carrello delle uova deve arrivare senza rompere nulla. In Ponte, il camion porta un pianoforte fino all'altro lato. In Contrapeso, bisogna bilanciare il capibara, l'incudine o il frigorifero.",
        "In Telhado, sta per cadere la grandine e il capibara dorme. In Tobogã, il capibara è su un salvagente e la piscina è in basso.",
        "Alla fine di ogni prova esce un verbale con il voto e i criteri, come la campata coperta e la grandine fermata sopra, con l'opzione di ridisegnare o scaricare la scheda.",
        "Fatto con Canvas 2D e Matter.js, compilato con Vite. La fisica delle cinque prove e il calcolo del voto restano separati dallo schermo, e grafica e suoni sono generati nel codice.",
      ],
      alts: [
        "Schermata iniziale di Traço Firme, con le cinque opere: Roda, Ponte, Contrapeso, Telhado e Tobogã",
        "Camion con il pianoforte che attraversa il ponte disegnato sopra il fiume",
        "Grandine che cade sul tetto disegnato, con il capibara che dorme sotto",
        "Capibara sul salvagente che scende dallo scivolo disegnato verso la piscina",
        "Carrello delle uova che avanza sulle ruote disegnate",
        "Verbale della prova del tetto, con voto 75,0% e la campata coperta",
      ],
    },
    "steal-a-boo": {
      summary:
        "Simulatore sociale per Roblox ambientato in un luna park notturno, fino a 8 giocatori: cattura i Boo, costruisci la tua base, genera Cash, deruba gli amici e difendi ciò che è tuo. Fatto con l'IA, per divertimento.",
      points: [
        "Un esperimento personale per imparare lo sviluppo di giochi su Roblox con un flusso professionale, usando l'IA come supporto.",
        "Catturi Boo di 7 rarità e li metti nella base per generare Cash al secondo. Alleni Velocità e Forza di lancio e costruisci fino a 6 piani.",
        "Puoi derubare le basi con il cancello aperto e difenderti con spaventi comici. Ci sono Rebirth, un forziere giornaliero e una classifica. Gli spaventi sono leggeri, per tutte le età.",
        "Il codice vive fuori da Studio, in Luau versionato su Git, sincronizzato con Rojo, pacchetti tramite Wally e dati dei giocatori salvati con ProfileStore.",
      ],
    },
    "67-noites": {
      summary:
        "Survival cooperativo da 1 a 5 giocatori in un terreiro (luogo di culto dell'umbanda) nel cuore del bosco: tieni acceso il calderone e sopravvivi 67 notti fino allo scontro con Zé Pilintra. Fatto con l'IA, per divertimento.",
      notice:
        "Questo gioco è un'opera di finzione realizzata nel pieno rispetto dell'umbanda e della cultura afro-brasiliana, senza intenzione di offendere. Le entità appaiono come guardiani che mettono alla prova il giocatore, e il gioco non riproduce rituali, canti o preghiere reali. L'umorismo sta nelle situazioni del gioco, mai nella religione.",
      points: [
        "Un esperimento personale di survival cooperativo su Roblox, fatto con l'aiuto dell'IA e nel pieno rispetto dell'umbanda e della cultura afro-brasiliana.",
        "Ogni notte il gruppo difende il calderone dalle invasioni e incontra quattro entità, che appaiono come guardiani che mettono alla prova il giocatore. Il combattimento è semplice, con combo, schivate e parate.",
        "La mappa ha biomi come il terreiro, la cava e la capanna nel bosco.",
        "Il codice è Luau versionato con Rojo e Wally, dati salvati con ProfileStore, linting con Selene, formattazione con StyLua e script con Lune. Il README registra 646 test di bilanciamento.",
      ],
    },
    offscope: {
      summary:
        "Sparatutto online in prima persona per Roblox incentrato sui no-scope: un cecchino, un coltello, tre mappe, classificate con ELO e un server che convalida ogni colpo. Fatto con l'IA, per divertimento.",
      notice: "Leggero, 16+, violenza lieve, senza sangue",
      points: [
        "Un progetto personale per imparare il netcode e i giochi competitivi, fatto con l'aiuto dell'IA (Claude Code).",
        "Modalità Duello 1v1 e Duo 2v2, normali e classificate con ELO, più Squadre 4v4 e Tutti contro tutti per 8 giocatori. A fine partita, una votazione di 20 secondi sceglie la mappa successiva.",
        "Il server decide ogni colpo. Il client invia l'intenzione con un seed deterministico, e il server ricostruisce la direzione, riporta indietro nel tempo le hitbox (compensazione della latenza a 30 Hz, fino a 0,45 s) e conferma il colpo. Il coltello uccide con un colpo alle spalle.",
        "Tre mappe costruite interamente in codice, con terreno reale tramite WriteVoxels: Cais 09, un porto all'alba, Avenida 11, il centro di notte, e Posto 47, in montagna. Arma, braccia e coltello sono assemblati da Part e animati in codice, e anche i 22 suoni e le texture vengono generati nel repository.",
        "I cosmetici sono solo visivi, senza loot box né pay-to-win, con un negozio giornaliero uguale su tutti i server e acquisti confermati solo dopo il salvataggio su ProfileStore. Il README conta 13,5k righe di Luau, e la CI esegue rojo build, controllo dei tipi con luau-lsp e Selene a ogni push.",
      ],
    },
    mapinion: {
      summary:
        "App mobile per scoprire e consigliare luoghi, con foto, voto da 1 a 5 e commento, e un feed con i consigli degli altri. Ho fatto l'app e l'API.",
      points: [
        "I consigli sui luoghi di solito si perdono nei gruppi di chat. Mapinion tiene tutto in un feed: pubblichi il luogo con foto, voto e commento e segui cosa consigliano gli altri.",
        "L'app React Native con Expo ed Expo Router ha login, registrazione e tre schede: feed, nuovo consiglio e profilo. La sessione vive in Zustand con AsyncStorage, e la foto arriva dalla galleria tramite Expo Image Picker.",
        "Nel tuo profilo puoi vedere, modificare ed eliminare i tuoi consigli.",
        "Anche l'API è mia: Node.js con Express, MongoDB con Mongoose, password con bcrypt, login con un JWT di 15 giorni e immagini su Cloudinary. Il feed è paginato, l'avatar è generato da DiceBear e un cron tiene sveglio il server.",
      ],
    },
    readflow: {
      summary:
        "App mobile per creare la tua lista di lettura: aggiungi libri, li segni come letti e togli quelli che non vuoi più, con i dati salvati su Supabase e aggiornati in tempo reale.",
      points: [
        "ReadFlow è un'app di gestione della lettura fatta in React Native con Expo e TypeScript.",
        "Nella schermata principale scrivi il nome del libro e lo aggiungi alla lista. Ogni libro può essere segnato come letto o non letto, e quelli letti appaiono barrati e in verde. Puoi anche togliere un libro dalla lista.",
        "Il backend è Supabase, che salva i libri e sincronizza le modifiche in tempo reale, mantenendo la lista uguale tra i dispositivi.",
      ],
      alts: [
        "Schermata di ReadFlow con la lista di lettura, il campo per aggiungere un libro e i libri letti segnati in verde",
      ],
    },
    "fullstack-spotify": {
      summary:
        "Progetto di studio della Jornada Fullstack: una simulazione di Spotify con artisti e brani popolari, una pagina per ogni artista e un player, che usa un'API propria fatta con Node.js, Express e MongoDB.",
      points: [
        "L'obiettivo era costruire un'applicazione simile a Spotify, dall'inizio alla fine, con front-end, back-end e database.",
        "La pagina iniziale mostra gli artisti e i brani popolari, con l'opzione di vederne altri. Ogni artista ha la propria pagina, con i brani più popolari e la durata di ciascuno, e c'è un player per ascoltare i brani.",
        "Il front-end è in React con Vite, React Router e Axios. Il back-end è un'API propria in Node.js con Express, che prende artisti e brani da MongoDB.",
      ],
      alts: [
        "Pagina iniziale di Fullstack Spotify, con artisti e brani popolari",
        "Elenco completo degli artisti popolari",
        "Elenco dei brani popolari",
        "Pagina dell'artista Henrique & Juliano, con i brani popolari e il player",
      ],
    },
    "excel-dashboard": {
      title: "Dashboard vendite da Excel",
      summary:
        "Test tecnico: carichi un foglio di vendite e l'app pulisce i dati e crea una dashboard con metriche, quattro grafici, filtri e una tabella completa, tutto nel browser.",
      points: [
        "I fogli di vendita reali arrivano con righe vuote, categorie scritte in modi diversi e mesi in formati non standard. La sfida era arrivare a una dashboard utile senza back-end.",
        "L'app legge il primo foglio del file .xlsx o .xls con SheetJS, scarta le righe senza categoria, prodotto o fatturato e normalizza categorie e mesi.",
        "La dashboard mostra fatturato totale, ordini e scontrino medio, e quattro grafici in Recharts: vendite per categoria, vendite per mese, quantità per mese e i 5 prodotti con più fatturato.",
        "I filtri per categoria e mese alimentano una tabella con ordinamento, paginazione, ricerca in tempo reale e 10, 25, 50 o 100 elementi per pagina. SeeB è aggiunto in index.html.",
      ],
    },
    "bystartup-web-qa": {
      summary:
        "Una skill con cui agenti IA come Claude Code e Gemini CLI generano, eseguono e correggono test E2E con Playwright in applicazioni web. Creata nei Bystartup Labs.",
      points: [
        "Scrivere e mantenere test end-to-end richiede tempo e di solito viene rimandato. La skill affida questo lavoro all'agente IA, con regole chiare.",
        "L'agente legge i file del front-end, individua pulsanti, moduli, navigazione, chiamate API e stati di errore, caricamento e successo, e scrive i test in testes/[feature].e2e.test.ts, creando la cartella se non esiste.",
        "Poi esegue i test, riprova, corregge ciò che è fallito e aggiorna i test vecchi senza perdere la copertura che già funzionava.",
        "Rileva il login con JWT, cookie, localStorage, NextAuth, Clerk, Firebase Auth e Auth0, salva la sessione e genera scenari per telefono, tablet e desktop, con selettori semantici e accessibili.",
        "Funziona con React, Next.js, Vue, Angular e altre interfacce web. Ho creato la skill nel programma interno di innovazione di ByStartup.",
      ],
    },
    "iran-tapetes": {
      summary:
        "Pagina link in bio per Iran Tapetes Orientais, negozio di tappeti nei Jardins, a São Paulo: WhatsApp, negozio online, Instagram, mappa e orari con un look premium.",
      points: [
        "Il negozio aveva bisogno di un link in bio all'altezza dei tappeti che vende, con tutto ciò che il cliente cerca a un tocco di distanza.",
        "La pagina riunisce WhatsApp, il negozio online, Instagram, l'email, la mappa del negozio fisico e gli orari di apertura.",
        "È mobile first, con un gradiente animato, glassmorphism e un layout in CSS Grid, una mappa Google integrata e un manifest con icone per la schermata home.",
      ],
    },
    "pizzaria-relampago": {
      summary:
        "Pagina link in bio per la Pizzaria Relâmpago, pizzeria artigianale a Itu (SP), che porta dritto all'ordine online, a WhatsApp, ai social e alla mappa.",
      points: [
        "L'obiettivo era semplice: chi arriva da Instagram deve poter ordinare con un tocco.",
        "Il pulsante per ordinare è in evidenza, seguito da WhatsApp, Instagram, Facebook e dalla mappa con l'indirizzo.",
        "L'ho fatta in HTML e CSS puri, senza framework né dipendenze, così si carica quasi all'istante sul telefono. Lo sfondo si cambia tramite una variabile CSS.",
      ],
    },
    linkbio: {
      summary:
        "La mia pagina link in bio, con la mia identità visiva: portfolio, LinkedIn, GitHub, email e la musica che ascolto, con gli embed di Spotify.",
      points: [
        "Riunisce una scheda di presentazione con foto, una frase in evidenza e i link al mio portfolio, LinkedIn, GitHub, Spotify ed email.",
        "Segue l'identità del mio banner, con Unbounded e Montserrat Black Italic, giallo e arancione su sfondo scuro. Il verde compare solo nelle parti Spotify, che mostrano playlist e album preferiti direttamente nella pagina.",
        "HTML e CSS con variabili, Flexbox e animazioni, metadati Open Graph e manifest.",
      ],
    },
    "epic-musical": {
      summary:
        "Landing page da fan di Epic: The Musical, con sezioni interattive, animazioni di scorrimento in GSAP, un carosello di album Spotify e una FAQ.",
      points: [
        "Un progetto personale per esercitarmi con animazione e narrazione visiva su una pagina lunga.",
        "Il layout usa Flexbox, Grid e variabili di colore, con il breakpoint principale a 768px.",
        "GSAP 3 con ScrollTrigger gestisce le entrate e gli effetti di scorrimento. Gli album arrivano dall'embed di Spotify, e le icone da Font Awesome e Material Symbols.",
      ],
    },
    moviesearch: {
      summary:
        "Ricerca di film che interroga l'API di TMDb per titolo e mostra i risultati in schede con locandina, anno e titolo, con caricamento e avviso quando non si trova nulla.",
      points: [
        "MovieSearch è un progetto di studio in React con Vite per fare pratica con il consumo di API e gli stati dell'interfaccia.",
        "Scrivi il titolo, e la ricerca porta i film da TMDb in una griglia di schede con locandina, anno di uscita e nome.",
        "Mentre i film vengono cercati, appare un indicatore di caricamento. Se non viene trovato nessun film, la pagina lo segnala.",
      ],
      alts: [
        "Pagina iniziale di MovieSearch, con i film in evidenza",
        "Risultati della ricerca di Duna, con le locandine dei film",
        "Risultati della ricerca di Batman",
      ],
    },
    "dune-landing-page": {
      summary:
        "Landing page del film Dune, fatta con cura per un universo di cui sono un grande fan. Presenta il viaggio di Paul Atreides su Arrakis, con trailer, frasi del film e i principali attori e personaggi.",
      points: [
        "Dune è uno dei miei franchise preferiti, e questa landing page è stata un modo per unire questa passione allo studio di Tailwind CSS.",
        "L'apertura mostra \"O Destino de Arrakis\", con il pulsante per guardare e una frase di Paul Atreides. Più in basso, la pagina mostra un paesaggio di Arrakis e presenta gli attori e i loro personaggi, come Timothée Chalamet, Florence Pugh, Jessica Chastain e Zendaya.",
        "L'ho fatta con HTML, Tailwind CSS e componenti di Flowbite, come schede, pulsanti e finestre modali. La pagina è responsive e si adatta a desktop, tablet e cellulare.",
      ],
      alts: [
        "Apertura della landing page di Dune, con \"O Destino de Arrakis\" e una frase di Paul Atreides",
        "Sezione \"Explorando as Dunas de Arrakis\", con l'immagine di una folla nel deserto",
        "Sezione \"Conheça os atores\", con Timothée Chalamet, Florence Pugh, Jessica Chastain e Zendaya",
      ],
    },
    sandman: {
      summary:
        "Landing page ispirata a Sandman, la serie a fumetti di Neil Gaiman, con carosello di immagini, sezione sugli archi narrativi, schede con le figure del Sogno e modulo di contatto.",
      points: [
        "La pagina presenta l'universo del Sogno con un aspetto scuro e caratteri che ricordano i fumetti.",
        "In alto c'è un carosello di immagini, e il menu porta alle sezioni Sobre o Reino, Arcos Narrativos, Figuras Oníricas e Contato.",
        "In Figuras Oníricas, schede interattive separano Os Perpétuos, Aliados e Inimigos e Habitantes e Artefatos do Sonhar, con i profili di personaggi come Morpheus, Desiderio, Delirio e Morte.",
        "L'ho fatta con HTML, CSS e Bootstrap 5, con Bootstrap Icons, e il layout è responsive.",
      ],
      alts: [
        "Carosello della landing page di Sandman, con Morpheus che sale la scalinata verso il castello del Sogno",
        "Carosello della landing page di Sandman, con Morpheus davanti alla luna",
        "Sezione Figuras Oníricas, con le schede dei personaggi, e il modulo di contatto",
      ],
    },
    "hollow-knight": {
      summary:
        "Landing page su Hollow Knight, con l'atmosfera oscura del gioco, sezioni su Hallownest, mappa, galleria di immagini e iscrizione per ricevere notizie.",
      points: [
        "L'idea era catturare l'essenza oscura e mistica dell'universo di Hollow Knight in una sola pagina.",
        "L'apertura invita a imbarcarsi nel viaggio di Hallownest. Poi arrivano la presentazione del gioco, la mappa di Hallownest, la galleria di immagini e una sezione per iscriversi e ricevere notizie.",
        "L'ho fatta con HTML e CSS, con un menu di navigazione per Início, Sobre, Mapa, Galeria e Contato.",
      ],
      alts: [
        "Apertura della landing page di Hollow Knight, con \"Embarque na jornada de Hallownest\"",
        "Sezioni sul gioco e sulla mappa di Hallownest",
        "Galleria di immagini di Hollow Knight",
        "Galleria e sezione di iscrizione per ricevere notizie da Hallownest",
      ],
    },
    velory: {
      summary:
        "Progetto finale del programma Engenheiro Front-end di EBAC: un'app di consegna da ristoranti in React, TypeScript e Redux Toolkit, con carrello e checkout in quattro passaggi. I dati sono fittizi e il pagamento è simulato.",
      points: [
        "La sfida finale del corso era riunire tutto ciò che avevo studiato in un prodotto completo. Ho realizzato Velory, una SPA di delivery con aspetto scuro, immagine di ogni ristorante in evidenza e layout responsive, dal telefono al desktop.",
        "La home elenca sei ristoranti fittizi, con categoria, voto, descrizione e un badge di evidenza. Ognuno apre la propria pagina, con la copertina del ristorante e i piatti del menu, e un modale mostra descrizione, porzione e prezzo di ogni piatto.",
        "Il carrello vive in Redux Toolkit: aggiungere, rimuovere, aprire e chiudere, con contatore e totale sempre aggiornati in alto e nel pannello laterale.",
        "Il checkout ha quattro passaggi nello stesso pannello: revisione del carrello, dati di consegna, dati di pagamento e conferma dell'ordine. È una simulazione: i campi non vengono validati né inviati a nessun server.",
        "Le rotte usano React Router, lo stile è fatto con styled-components e il progetto gira su Vite. I ristoranti arrivano da un file di dati dentro il front-end stesso, senza API. Il widget di accessibilità SeeB, un mio altro progetto, è incorporato nel sito.",
      ],
    },
    matemagika: {
      summary:
        "App educativa di matematica fatta come lavoro di gruppo a scuola: risolve equazioni di primo e secondo grado passo per passo e fa l'interpolazione lineare con un grafico.",
      points: [
        "Il compito chiedeva uno strumento per aiutare lo studio della matematica computazionale.",
        "Il calcolo mostra le radici e i passaggi. Per un'equazione di primo grado, il coefficiente a resta vuoto o zero.",
        "L'interpolazione prende coppie di punti e traccia la retta con Chart.js. La pagina chiarisce che il lavoro è di gruppo.",
      ],
    },
    "marina-kamiya": {
      title: "Cresce+ Futuro, sito istituzionale",
      summary:
        "Landing page della consulenza Cresce+ Futuro, guidata da Marina Kamiya, su imprenditoria femminile, tecnologia e IA applicata al business.",
      points: [
        "La consulenza aveva bisogno di un sito proprio, separato dal SaaS, per presentare il suo lavoro e i suoi programmi.",
        "L'ho fatto in HTML, CSS e JavaScript, con animazioni di scorrimento in GSAP e ScrollTrigger e icone Font Awesome.",
        "SeeB è integrato, come in tutti i miei progetti recenti.",
      ],
    },
    portfolio: {
      title: "Portfolio",
      summary:
        "Questo sito: progetti con filtri e una finestra con galleria, modalità scura, PWA, SEO completo e cura di accessibilità e performance.",
      points: [
        "Volevo un portfolio che mostrasse il mio lavoro nel modo in cui costruisco prodotti: veloce, accessibile e curato nei dettagli.",
        "La griglia ordina i lavori per tipo, con grandi schede a zigzag, e ogni progetto apre una finestra con galleria, stack e link. Le immagini si caricano solo quando compaiono sullo schermo.",
        "Il tema chiaro o scuro usa next-themes. Metadati, Open Graph, sitemap, robots e dati strutturati coprono la SEO, e il sito è una PWA con manifest, icone e un service worker con pagina offline.",
        "Il modulo di contatto invia l'email direttamente, le animazioni usano Motion e SeeB è integrato.",
      ],
    },
  },
  experiences: [
    {
      role: "Cofondatore e CTO",
      period: "ott. 2026 a oggi",
      mode: "Da remoto",
      summary:
        "Cofondatore e responsabile della direzione tecnologica di Coach Up, una piattaforma SaaS white label per la gestione di palestre e personal trainer, focalizzata sulla digitalizzazione e semplificazione dei processi. Ogni palestra o personal trainer offre ai propri allievi un'app con il proprio marchio, installabile direttamente dal browser (PWA).",
      more: [
        "Lavoro sulla definizione dell'architettura del sistema, sulla scelta delle tecnologie, sulla pianificazione delle funzionalità e sullo sviluppo del prodotto, dal prototipo alla produzione.",
      ],
      didLabel: "Responsabilità principali:",
      did: [
        "Sviluppo e pianificazione dell'architettura full stack della piattaforma, con Next.js, Node.js e TypeScript.",
        "Modellazione dei dati, autenticazione e archiviazione con Supabase.",
        "Sviluppo delle soluzioni per la gestione degli allievi, la creazione e prescrizione degli allenamenti, la registrazione di serie e carichi e gli indicatori di performance.",
        "Struttura white label, perché ogni palestra o personal trainer usi la piattaforma con la propria identità visiva.",
        "Pianificazione dell'infrastruttura, dell'archiviazione cloud e della sicurezza dell'applicazione, con Cloudflare.",
        "Definizione della roadmap tecnologica e dell'evoluzione del prodotto.",
        "Ricerca di nuove tecnologie e opportunità di innovazione.",
      ],
      closing:
        "Il progetto punta a rendere la gestione di palestre e personal trainer più efficiente, accessibile e centralizzata, e a dare all'allievo un accompagnamento che continua fuori dalla palestra.",
    },
    {
      role: "Sviluppatore Full Stack",
      period: "mag. 2026 a oggi",
      mode: "Da remoto",
      summary:
        "Sono lo sviluppatore full stack di T2 Educação da maggio 2026. Costruisco il sito in Next.js, il design system interno, la piattaforma interna di operazioni, CRM e automazione e il tracciamento del funnel. L'Hub è il sistema centrale dell'operazione, e il server MCP che ho creato ha aperto questa centrale agli agenti IA e a un'operazione AI-First. Sono entrato come sviluppatore front-end e, un mese dopo, sono passato a full stack, con la tecnologia dell'azienda sotto la mia responsabilità.",
      did: [
        "Ho ridotto i costi ricorrenti di SaaS e infrastruttura di più di R$ 100 mila all'anno (circa R$ 8,6 mila al mese), sostituendo strumenti a pagamento di sito, automazione ed email marketing con codice e architettura propri.",
        "Ho migrato il sito istituzionale, il blog e il centro materiali gratuiti da Framer e WordPress a Next.js e React, con il design system interno Midas UI: 21 pagine principali e più di 110 URL indicizzati.",
        "Ho fatto evolvere l'architettura dell'Hub, il sistema centrale dell'operazione in produzione con PostgreSQL e Supabase: più di 68 mila contatti, più di 670 route API, più di 120 schermate e 200 tabelle, con un motore proprio di email marketing e percorsi automatizzati di WhatsApp ed email. Ho creato il server MCP (Model Context Protocol) che ha reso questa centrale disponibile agli agenti IA e ha spinto l'operazione AI-First dell'azienda. Oggi tutti i team — CS, Marketing, Leadership/Gestione e Tecnologia — usano l'MCP ogni giorno per consultare dati e operare processi direttamente dall'Hub, con più di 17 mila chiamate.",
        "Ho implementato il tracciamento end-to-end con GA4, Meta Ads (CAPI) e Google Ads, sincronizzato con il checkout e il database delle vendite, e un'automazione propria di recupero del carrello abbandonato, con più di R$ 21 mila in acquisti recuperati nei primi test in produzione.",
      ],
      resultValue: "+17.000",
      resultLabel: "chiamate di agenti IA sull'MCP proprietario",
    },
    {
      role: "Ingegnere del Software Full Stack, AI-First",
      period: "mar. 2026 ad ago. 2026",
      mode: "Da remoto",
      summary:
        "Ho costruito SaaS, sistemi web e app mobili per startup, coprendo tutto il ciclo: requisiti, architettura, database, integrazioni, infrastruttura, deploy e pubblicazione negli store. Qui ho sviluppato Mirante ERP, il progetto più grande che abbia mai fatto.",
      did: [
        "Ho sviluppato Mirante ERP, con punto vendita, ordini e preventivi, magazzino, acquisti con approvazione e importazione XML, emissione di NF-e integrata con la SEFAZ, finanza con riconciliazione bancaria, multi-azienda con filiali, permessi, log di audit e dashboard con previsione delle vendite.",
        "Ho implementato K8 Pay, il gateway di K8 Fintech, per Pix e boleto all'interno dell'ERP, oltre ad altre integrazioni con gateway di pagamento, autenticazione e API esterne nei prodotti del periodo.",
        "Ho consegnato MVP, marketplace e app in React Native ed Expo, e curato la pubblicazione su App Store e Google Play. Oggi preparo un'app per l'invio agli store in poche ore.",
        "Ho messo online e mantenuto applicazioni su VPS con Docker e Coolify, con pipeline CI/CD, e lavorato con Supabase, PostgreSQL, Prisma e Drizzle ORM sul database.",
        "Ho lavorato nel modello AI-First, con agenti, MCP e strumenti di IA ogni giorno, in sprint settimanali e riunioni con gli stakeholder. Nel programma interno Bystartup Labs ho creato bystartup-web-qa, una skill che fa scrivere e correggere test E2E con Playwright agli agenti IA.",
      ],
    },
    {
      role: "Sviluppatore Full Stack",
      period: "gen. 2026 a mar. 2026",
      mode: "Da remoto",
      summary:
        "Ho ristrutturato il SaaS di Cresce+ Futuro, che organizza magazzino, vendite, attività e team di micro e piccole imprese, e ho spostato l'infrastruttura da tre fornitori a un'unica base, più economica e più facile da mantenere.",
      did: [
        "Ho riscritto l'applicazione in Next.js 16 full stack con App Router e Tailwind CSS, con autenticazione e pagamenti tramite Mercado Pago.",
        "Ho migrato lo stack, sparso tra Azure, Railway e Hostinger, su Neon PostgreSQL e Vercel, centralizzato il dominio e lasciato il prodotto pronto a scalare.",
        "Ho realizzato anche il sito istituzionale della consulenza, con SeeB, il widget di accessibilità che ho creato, integrato.",
      ],
    },
  ],
  studies: [
    {
      title: "Ingegneria del Software",
      place: "Gran Faculdade",
      period: "giu. 2026 a giu. 2030",
      text: "Laurea triennale in corso, con 3.200 ore in 8 semestri. Il piano di studi copre tutto il ciclo del software: algoritmi e strutture dati, database relazionali e NoSQL, front-end, back-end e mobile, architettura e microservizi, cloud, container e DevOps, qualità e test, sicurezza informatica, gestione agile e intelligenza artificiale. Ho scelto il corso perché parla la stessa lingua del mio lavoro: costruire prodotti e risolvere problemi reali.",
    },
    {
      title: "Intelligenza Artificiale e Automazione Digitale",
      place: "UniFECAF con la Faculdade de Tecnologia Rocketseat",
      period: "ott. 2026 a mar. 2028",
      text: "Laurea tecnologica in corso, di 18 mesi e con pratica fin dal primo semestre. Il programma copre IA generativa, prompt engineering, integrazione di API, automazione di processi e workflow, low-code, UX/UI e metodi agili, e arriva a RAG, embedding, fine-tuning e agenti autonomi. È la base teorica di ciò che uso già al lavoro con agenti, MCP e automazione.",
    },
    {
      title: "Architettura del Software con IA",
      place: "Corso di specializzazione",
      period: "Anhanguera, in corso, 360 h",
      text: "Corso di specializzazione in corso all'Anhanguera, con il Full Stack Club, di 360 ore. Il focus è l'architettura del software con l'intelligenza artificiale, con progetti pratici di scalabilità, performance, test, microservizi, CI/CD e cloud.",
    },
    {
      title: "Informatica per Internet (sviluppo web)",
      place: "ETEC Parque Belém",
      period: "2023 a 2025",
      text: "Scuola superiore tecnica, conclusa. Sono entrato senza saper usare bene un computer e sono uscito programmando: ho studiato logica, HTML, CSS, JavaScript, PHP, SQL, WordPress, MIT App Inventor, Figma, UX/UI, accessibilità, protocolli HTTP, nozioni di shell e virtualizzazione con VirtualBox. Il mio progetto di diploma è stato SeeB, estensione Chromium e widget di accessibilità di cui ho curato la parte tecnica; è stato presentato a scuola e oggi è open source e sul Chrome Web Store.",
    },
    {
      title: "Sviluppo personale e occupabilità",
      place: "UniFECAF",
      period: "nov. 2026",
      text: "Corso di estensione dell'UniFECAF sullo sviluppo personale e sulla preparazione al mercato del lavoro. I moduli trattano abitudini di studio e organizzazione, come la gestione del tempo.",
    },
    {
      title: "Instituto PROA",
      place: "Instituto PROA",
      period: "mar. 2026",
      text: "Formazione dell'Instituto PROA per il mercato del lavoro, centrata su comunicazione e ragionamento analitico. Il percorso passa da obiettivi, scrittura professionale e comunicazione in team.",
    },
    {
      title: "Metodologie agili",
      place: "Rocketseat",
      period: "ott. 2025",
      text: "Basi di Scrum e Kanban per organizzare il lavoro di un team in cicli brevi e seguire l'andamento dei compiti.",
    },
    {
      title: "Introduzione a Go",
      place: "Rocketseat",
      period: "ott. 2025",
      text: "Primi passi nel linguaggio Go, con sintassi, tipi e il modo in cui il linguaggio tratta gli errori. La pratica è stata su programmi da terminale, come un gioco di indovinelli e un convertitore di valute.",
    },
    {
      title: "Fondamenti di gestione dei progetti",
      place: "Rocketseat con UniFECAF",
      period: "",
      text: "Corso su come pianificare, organizzare e seguire un progetto, fatto insieme alla laurea. L'idea è avere un perimetro, una scadenza e un modo chiaro di vedere a che punto è il lavoro.",
    },
    {
      title: "Git e GitHub: la guida definitiva nell'era dell'IA",
      place: "Rocketseat",
      period: "",
      text: "Corso di versionamento con Git e GitHub, pensato per il flusso di chi sviluppa con strumenti di IA. Copre il ciclo quotidiano di branch, commit e pull request.",
    },
    {
      title: "Agenti di IA con n8n",
      place: "Rocketseat",
      period: "",
      text: "Corso di automazioni e agenti di intelligenza artificiale costruiti in n8n, collegando servizi perché un flusso agisca a partire da una richiesta.",
    },
    {
      title: "SEO per dev",
      place: "Rocketseat",
      period: "",
      text: "Corso su come far comparire meglio un sito nelle ricerche, dal punto di vista di chi lo sviluppa. Passa per la struttura della pagina, il contenuto e i dettagli tecnici che il motore vede.",
    },
    {
      title: "Comunicazione assertiva",
      place: "Rocketseat",
      period: "",
      text: "Corso di comunicazione per il lavoro in team, con il focus sul parlare in modo chiaro e sicuro.",
    },
    {
      title: "Carriera internazionale",
      place: "Rocketseat",
      period: "",
      text: "Corso su come prepararsi a opportunità tech fuori dal Brasile, dal posizionamento alla comunicazione con team di un altro paese.",
    },
    {
      title: "Fondamenti di IA con focus sull'IA generativa",
      place: "Rocketseat",
      period: "",
      text: "Base di intelligenza artificiale con enfasi sull'IA generativa e su ciò che questi modelli cambiano nella giornata di chi sviluppa.",
    },
    {
      title: "Formazione Ingegnere Front-end",
      place: "EBAC",
      period: "",
      text: "Formazione di front-end con Git, CSS, JavaScript, Bootstrap, SASS, LESS, Gulp, Grunt, ES6, orientamento agli oggetti, TypeScript, React con Redux, test con Jest e Cypress, e Node. Gli esercizi e i progetti, come Velory e Games Shop, sono su GitHub.",
    },
    {
      title: "Jornada Full Stack",
      place: "Hashtag Treinamentos",
      period: "",
      text: "Percorso pratico full stack il cui progetto è un'app ispirata a Spotify, con front-end, back-end e deploy.",
    },
    {
      title: "Sviluppo web completo",
      place: "Udemy",
      period: "",
      text: "Corso ampio di sviluppo web, con progetti pratici di front-end per esercitarsi a costruire una pagina da zero.",
    },
    {
      title: "Python base e avanzato",
      place: "Alura",
      period: "",
      text: "Corsi di Python dal livello base a quello avanzato, praticati creando giochi.",
    },
    {
      title: "50 Projects In 50 Days: HTML, CSS & JavaScript",
      place: "Udemy",
      period: "",
      text: "Sfida di costruire 50 mini progetti in HTML, CSS e JavaScript, uno al giorno, per fare pratica con il web.",
    },
    {
      title: "Intensivo di JavaScript",
      place: "Hashtag Treinamentos",
      period: "",
      text: "Immersione pratica in JavaScript e React, con progetti costruiti da zero, come un lettore audio in JavaScript puro.",
    },
    {
      title: "Bootcamp Ri Happy: front-end da zero",
      place: "DIO",
      period: "",
      text: "Bootcamp di front-end con HTML, CSS e JavaScript, centrato sul costruire interfacce reali dall'inizio alla fine.",
    },
    {
      title: "Sfide di progetto HTML, CSS e JavaScript",
      place: "DIO",
      period: "",
      text: "Serie di sfide pratiche della DIO in cui si ricreano pagine e giochi, come Stranger Things, Discord, YouTube e Detona Ralph.",
    },
    {
      title: "NLW Agents",
      place: "Rocketseat",
      period: "",
      text: "Evento pratico di Rocketseat sugli agenti di intelligenza artificiale, con un progetto costruito e pubblicato durante la settimana.",
    },
    {
      title: "NLW Connect",
      place: "Rocketseat",
      period: "",
      text: "Evento pratico di Rocketseat in cui si costruisce un'API da zero in pochi giorni.",
    },
    {
      title: "Creare una CLI in Go",
      place: "Rocketseat",
      period: "",
      text: "Lezione pratica sulla costruzione di uno strumento da riga di comando in Go.",
    },
    {
      title: "SQL e database",
      place: "",
      period: "",
      text: "Studio di SQL con i database di una biblioteca e di un servizio di streaming, incluse tabelle e relazioni.",
    },
    {
      title: "Introduzione alla programmazione",
      place: "EBAC",
      period: "",
      text: "Primo contatto con la logica di programmazione e i concetti di base per iniziare a scrivere codice.",
    },
    {
      title: "Logica di programmazione in JavaScript",
      place: "DIO",
      period: "",
      text: "Sfida di logica con strutture di decisione in JavaScript per classificare il livello di un eroe.",
    },
    {
      title: "Contribuire a un progetto open source su GitHub",
      place: "DIO",
      period: "",
      text: "Laboratorio pratico su come contribuire a un progetto open source: fork, branch e pull request.",
    },
    {
      title: "Settimana carriera tech",
      place: "Alura",
      period: "",
      text: "Settimana di contenuti su carriera nella tecnologia e intelligenza artificiale, con uno sguardo al mercato e ai percorsi possibili.",
    },
    {
      title: "Universo Photoshop",
      place: "brainstorm.academy",
      period: "",
      text: "Corso di Adobe Photoshop e design grafico per creare e trattare immagini usate in interfacce e nei contenuti.",
    }
  ],

  recommendations: [
    {
      role: "Sviluppatore Full Stack, stesso team in ByStartup",
      date: "3 agosto 2026",
      paragraphs: [
        "Ho avuto l'opportunità di lavorare con Rafael Henrique Blanco in ByStartup, e posso dire che è stato uno dei professionisti più solidi e affidabili con cui abbia mai lavorato.",
        "Uno dei suoi punti di forza è la capacità di guidare progetti molto complessi con rapidità e qualità, senza perdere il controllo né la calma. Consegna con costanza, organizza bene il lavoro e trasforma sfide tecniche difficili in soluzioni chiare e ben eseguite.",
        "Oltre a un'ottima conoscenza tecnica e all'esperienza nello sviluppo software, Rafael è estremamente professionale, responsabile e organizzato. Resta maturo sotto pressione, comunica in modo obiettivo e alza il livello del team intorno a lui.",
        "Raccomando Rafael senza alcun dubbio. Sono certo che sarà un grande valore aggiunto per qualsiasi team che cerchi una persona esperta, affidabile e capace di consegnare progetti complessi con eccellenza.",
      ],
    },
    {
      role: "COO Tecnologia, ha supervisionato Rafael direttamente in ByStartup",
      date: "2 agosto 2026",
      paragraphs: [
        "Rafael è il tipo di sviluppatore che porta tranquillità al team. Durante le nostre interazioni, la sua grande padronanza tecnica e la sua proattività erano evidenti.",
        "Non aspetta che i problemi arrivino; li anticipa già nelle riunioni di pianificazione, suggerisce buone pratiche e si assicura che il prodotto finale abbia la migliore qualità possibile.",
        "Ottimo professionista!",
      ],
    },
  ],
};
