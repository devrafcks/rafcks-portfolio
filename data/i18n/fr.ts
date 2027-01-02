import type { ContentText } from "./types";

/**
 * Contenu long en français. Les listes suivent l'ordre des fichiers portugais de data/.
 * Les textes alternatifs des images ne sont pas traduits ici : ils viennent de la version anglaise.
 */
export const fr: ContentText = {
  projects: {
    "nlw-agents": {
      summary:
        "Assistant de méta pour jeux vidéo, réalisé au NLW Agents de Rocketseat : tu choisis le jeu, tu poses une question sur la stratégie, le build ou une astuce, et tu reçois la réponse de Gemini directement sur la page. En ligne sur GitHub Pages.",
      points: [
        "Front-end pur en HTML, CSS et JavaScript, sans back-end : le navigateur appelle l'API Gemini avec fetch et async/await.",
        "Sélecteur de 10 jeux, de Valorant et Elden Ring à Hollow Knight et Undertale.",
        "Le prompt est structuré : il demande des réponses de 500 caractères au maximum, sans salutation, et ordonne de dire « Je ne sais pas » plutôt que d'inventer.",
        "La recherche Google est activée dans l'appel au modèle gemini-2.0-flash et la date du jour entre dans le prompt, pour que la réponse suive le patch actuel.",
        "Tu utilises ta propre clé d'API Gemini, saisie dans le formulaire, et la réponse en Markdown devient du HTML avec showdown.js.",
      ],
    },
    unibyte: {
      summary:
        "Convertisseur de texte vers des systèmes de numération : tu saisis un texte et tu vois chaque caractère en ASCII décimal, binaire sur 8 bits, hexadécimal et octal, et tu peux aussi reconvertir du binaire en texte. En ligne sur Vercel.",
      points: [
        "Chaque caractère devient un code ASCII, du binaire sur 8 bits, de l'hexadécimal et de l'octal, avec charCodeAt et toString en bases 2, 16 et 8.",
        "Le chemin inverse accepte du binaire à 8 bits par caractère, séparé par des espaces, et renvoie le texte.",
        "Un bouton copie le binaire en un clic, et les résultats s'affichent comme tapés, caractère par caractère.",
        "Thème sombre et thème clair, avec bascule par bouton.",
        "Des cartes d'information expliquent le système binaire, Unicode, le traitement du texte et les encodages. Fait uniquement en HTML, CSS et JavaScript, sans framework.",
      ],
    },
    "starwars-api-jwt": {
      summary:
        "API REST en Node.js et Express avec inscription et connexion par JWT et consultation des personnages de la SWAPI protégée par jeton. Documentation Swagger interactive et tests automatisés avec Jest. Tourne en local.",
      points: [
        "Inscription et connexion : le mot de passe est stocké avec un hash bcrypt et la connexion renvoie un JWT valable 1 heure.",
        "La route GET /starwars/character/:id ne répond qu'avec le jeton dans l'en-tête : sans jeton, 401 ; avec un jeton invalide, 403.",
        "Le service récupère le personnage sur la SWAPI (swapi.dev) et la réponse contient aussi les données de l'utilisateur présentes dans le jeton.",
        "Swagger UI sur /api-docs avec les trois routes et le bouton Authorize pour tester avec le Bearer token.",
        "Code en couches (routes, contrôleurs, service et middleware), ES Modules et tests avec Jest et Supertest. Les utilisateurs sont gardés en mémoire, sans base de données.",
      ],
    },
    "express-pg-api": {
      summary:
        "API REST d'utilisateurs en Node.js et Express avec PostgreSQL : CRUD complet, validation des entrées avec Joi et erreurs standardisées. La base est prévue pour tourner dans un conteneur Docker. Tourne en local.",
      points: [
        "CRUD sur /api/user : créer, lister, chercher par id, mettre à jour et supprimer.",
        "Validation avec Joi sur le POST et le PUT : nom d'au moins 3 caractères et e-mail valide, avec le statut 400 et le message d'erreur.",
        "Requêtes paramétrées avec le pool pg et table users créée au démarrage (id serial, e-mail unique et created_at).",
        "Réponses au même format (status, message et data), 404 pour un utilisateur inexistant et un middleware central d'erreurs.",
        "Configuration par variables d'environnement avec dotenv, CORS activé et PostgreSQL dans un conteneur Docker, comme le décrit le README.",
      ],
    },
    "gerenciador-de-assinaturas": {
      summary:
        "Système en ligne de commande en Python pour suivre les abonnements mensuels, réalisé à la Python Week 2025. Tu ajoutes, paies et supprimes des abonnements, tu vois le total mensuel et tu génères un graphique des dépenses des 12 derniers mois. Données dans SQLite avec SQLModel.",
      points: [
        "Menu dans le terminal avec six options : ajouter, supprimer, voir le total, voir les dépenses des 12 derniers mois, payer et quitter.",
        "Validation de la date (jj/mm/aaaa) et du montant (Decimal) avant d'enregistrer l'abonnement.",
        "Le paiement du mois n'est pas dupliqué : s'il existe déjà un paiement pour le même mois et la même année, le système prévient et n'enregistre pas.",
        "SQLModel avec les tables Subscription et Payments reliées par une clé étrangère, dans une base SQLite. Supprimer un abonnement supprime aussi ses paiements.",
        "Graphique en courbe avec matplotlib montrant le total payé par mois, et un code séparé en modèles, service et interface.",
      ],
    },
    "diario-de-momentos": {
      summary:
        "Un journal personnel en Django pour noter les moments de la journée, indiquer qui était avec vous et suivre votre routine d'écriture avec des graphiques Chart.js. Il est en ligne sur PythonAnywhere, avec des données de démonstration et des thèmes clair et sombre.",
      points: [
        "Diário de Momentos est né comme un projet Django et a été redessiné : palette bleue et violette, fond avec grille et dégradé, cartes avec une image de vagues et des icônes Tabler Icons. Il fonctionne sur mobile et sur ordinateur et propose un thème clair et un thème sombre, qui suivent le système et se changent depuis le menu.",
        "Le tableau de bord affiche les totaux d'entrées, d'entrées du mois, de personnes et de tags, un graphique en barres des entrées par mois et un graphique en anneau de la répartition par personne, réalisés avec Chart.js, ainsi que les dernières entrées.",
        "Chaque entrée a un titre, un texte, des tags libres (avec des suggestions parmi ceux déjà utilisés) et les personnes qui étaient avec vous. La liste est faite de cartes, avec recherche par titre ou texte, filtres par tag et par personne et pagination de six en six.",
        "Personnes : création avec photo facultative et nombre de moments ; cliquer sur une personne filtre ses entrées. La vue par jour réunit tout ce qui a été écrit à une date et permet de supprimer les entrées du jour, avec confirmation. Chaque action affiche un message de succès ou d'erreur.",
        "Construit avec Python et Django 5.1 sur SQLite, des templates Django et Tailwind CSS, avec WhiteNoise pour les fichiers statiques. Une commande dédiée, seed_demo, remplit le journal avec 10 personnes fictives et 48 moments répartis sur la dernière année, et ce sont ces données que montre le site en ligne, sur l'offre gratuite de PythonAnywhere.",
      ],
    },
    "api-nlw-connect": {
      summary:
        "API de parrainage du NLW Connect de Rocketseat, en Node.js et TypeScript : Fastify avec Zod et Swagger, PostgreSQL via Drizzle et Redis pour le classement et le comptage des clics. Chaque personne s'inscrit, reçoit un lien d'invitation et monte au classement quand quelqu'un entre grâce à lui.",
      points: [
        "L'API a été créée pendant le NLW Connect (Node.js), un événement de Rocketseat, et résout un programme de parrainage : la personne s'inscrit à l'événement, reçoit un lien d'invitation et suit les clics, les invitations acceptées et sa position au classement.",
        "Il y a six routes : POST /subscriptions pour s'inscrire (avec l'identifiant du parrain, facultatif), GET /invites/:subscriberId, qui compte le clic et redirige vers le front-end, et quatre consultations : GET /ranking et les totaux de clics, d'invitations et de position de chaque participant, sous /subscribers/:subscriberId/ranking.",
        "Les inscriptions sont dans PostgreSQL, avec la table déclarée et interrogée par Drizzle ORM et un e-mail unique : qui s'inscrit de nouveau reçoit le même identifiant. Redis garde ce qui change sans cesse : un sorted set avec les points de chaque parrain et un hash avec les clics de chaque lien.",
        "Fastify utilise Zod comme validateur et sérialiseur : le même schéma valide le corps, définit la réponse et génère la documentation Swagger interactive sur /docs. Le CORS est activé pour que le front-end accède à l'API.",
        "PostgreSQL et Redis démarrent avec Docker Compose. En développement le code tourne avec tsx, le build est fait avec tsup et le projet a Biome configuré.",
        "Pour produire les images, j'ai lancé l'API en local avec un vrai PostgreSQL et un vrai Redis : la documentation Swagger, les appels curl et l'état de Redis et de la base sont réels, avec des données fictives. L'API n'a pas de version en ligne.",
      ],
    },
    "eye-controlled-mouse": {
      summary:
        "Contrôle de la souris avec les yeux en Python : la caméra suit l'iris avec MediaPipe, OpenCV dessine les points et PyAutoGUI déplace le curseur. Cligner de l'œil simule le clic.",
      points: [
        "Le projet montre comment contrôler un ordinateur sans les mains avec seulement une webcam et de la vision par ordinateur. C'est un seul script, main.py, d'environ 55 lignes.",
        "Chaque image de la caméra est inversée en miroir et convertie en RVB, et MediaPipe Face Mesh, avec le raffinement de l'iris activé, renvoie les points du visage. Les landmarks 474 à 477 sont ceux de l'iris, et OpenCV dessine ces points sur l'image dans une fenêtre.",
        "La position de l'iris est multipliée par la taille de l'écran et par un facteur de vitesse, limitée aux bords et lissée par moyenne avec le point précédent avant que PyAutoGUI ne déplace le curseur. Le speed_factor (2.0) et le smoothing_factor (0.5) sont en haut du fichier.",
        "Le clic vient du clignement : le code mesure la distance verticale entre deux points de la paupière de l'œil gauche (landmarks 145 et 159). Quand elle passe sous 0.008, PyAutoGUI clique et fait une pause d'une seconde pour ne pas répéter.",
        "Les dépendances sont seulement OpenCV, MediaPipe et PyAutoGUI, avec Python 3.6 ou supérieur. Comme le projet tourne directement sur la caméra et le curseur, les images ici montrent le code, les paramètres et le flux, plutôt que des captures d'une interface.",
      ],
    },
    coachup: {
      summary:
        "SaaS multi-tenant pour salles de sport et coachs personnels : chacun reçoit sa propre application d'entraînement à ses couleurs, installable sur Android et iPhone sans boutique d'applications. Forfaits selon le nombre d'élèves, Pix ou carte et 7 jours gratuits. Je suis cofondateur et CTO et j'ai construit tout le système.",
      points: [
        "CoachUp est un SaaS multi-tenant : chaque salle ou coach reçoit sa propre application d'entraînement, avec son nom, sa couleur, son logo et son adresse, que l'élève installe sur Android ou iPhone en PWA, sans passer par une boutique d'applications. La connexion se fait avec Google, un mot de passe ou un lien par e-mail, et un même compte peut gérer plusieurs espaces.",
        "Dans le tableau de bord, l'écran « Pour aujourd'hui » liste ce qui demande une action, à côté des KPI, du graphique des séances, de la carte d'engagement avec les heures de pointe et du nombre d'élèves par coach.",
        "Élèves : invitation par lien ou WhatsApp, éditeur de plan en rotation A, B, C et plans prêts à l'emploi, historique des séances, anamnèse avec LGPD et PAR-Q, mesures, fichiers privés à lien expirant et unités.",
        "Contenu et engagement : modèles de séance et bibliothèque d'exercices en vidéo, modérée par l'admin, plus un tableau d'annonces, des défis et un classement par points.",
        "Application de l'élève : minuteur de repos, suivi des charges, thèmes clair et sombre, options d'accessibilité, rappels par notification sur le téléphone et écrans de séance conservés sur l'appareil pour s'ouvrir même sans réseau.",
        "Marque et facturation : couleurs, logo, QR code et page publique pour la promotion, plusieurs coachs et unités, et gestion de l'abonnement. Le forfait dépend du nombre d'élèves actifs (de R$ 39,90 à R$ 299,90 par mois), avec facturation intégrée à AbacatePay par Pix ou carte, 7 jours gratuits, coupons et lien de parrainage.",
        "Admin de la plateforme : MRR, ARR, revenu moyen par compte (ARPA), churn, conversion de l'essai au payant, forfaits, coupons et modération de la bibliothèque, avec 2FA facultative.",
        "Je suis cofondateur et CTO de CoachUp depuis octobre 2026 et j'ai construit tout le système, de l'application de l'élève à l'admin de la plateforme et à la facturation. Le produit est en ligne sur orgcoachup.com.br. Les captures viennent de comptes de démonstration, avec des données fictives.",
      ],
    },
    t2: {
      summary:
        "Site de T2 Educação, une école qui prépare aux certifications financières comme CPA, CPRO-R, CPRO-I, CFP et ANCORD. J'ai migré le site institutionnel, le blog et le centre de supports gratuits de Framer et WordPress vers Next.js 16 et React, avec le design system maison Midas UI : 21 pages principales et plus de 110 URL indexées.",
      points: [
        "T2 prépare des professionnels aux certifications du marché financier, comme CPA, CPRO-R, CPRO-I, CFP et ANCORD. Le site devait charger vite, bien se classer sur Google et mener le visiteur du premier écran jusqu'à l'inscription. Auparavant, le site institutionnel, le blog et le centre de supports gratuits dépendaient de Framer et WordPress.",
        "J'ai tout reconstruit en Next.js 16 avec App Router, React 19, Tailwind CSS 4 et le design system maison Midas UI. L'accueil a un hero avec le professeur, un carrousel avec les offres et les prix de chaque cours, la méthode en trois étapes, une garantie de 15 jours, une FAQ et un bloc de support.",
        "Chaque certification a sa propre page de vente, avec les étapes pour maîtriser le contenu, l'offre et le prix. Il y a aussi des pages pour le cours Vision du Marché, l'abonnement avec tous les cours, les packs, À propos, le cours HP-12C et un formulaire de contact. Au total, la migration couvre 21 pages principales et plus de 110 URL indexées.",
        "Je me suis occupé des Core Web Vitals, du SEO technique, de l'accessibilité, des animations avec GSAP et Three.js et du suivi de bout en bout avec GA4, Meta Ads (CAPI) et Google Ads, synchronisé avec le checkout et la base des ventes. Le site utilise Supabase et Resend, et le domaine passe par Cloudflare.",
        "Je suis le développeur full stack de l'entreprise depuis mai 2026. Le Hub est le système central de l'opération, et le serveur MCP que j'ai créé a rendu cette centrale disponible pour des agents IA, en poussant l'opération AI-First. Aujourd'hui, les équipes CS, Marketing, Direction/Gestion et Technologie utilisent le MCP au quotidien, avec plus de 17 mille appels. Les captures montrent le site public, avec uniquement des pages publiques. Les écrans du Hub et la plateforme des élèves n'apparaissent pas ici.",
      ],
    },
    "t2-blog": {
      summary:
        "Blog public de T2 avec des articles et des guides sur les certifications financières, la carrière et le marché, avec une mise en avant éditoriale, une recherche, un filtre par certification et une lecture confortable sur mobile. J'ai migré le blog de WordPress vers Next.js 16, avec le design system Midas UI et un SEO technique solide.",
      points: [
        "Le blog est la principale porte d'entrée organique de T2. Il fait partie de la migration du site, du blog et du centre de supports gratuits vers Next.js, et il fallait un SEO technique solide, une lecture confortable sur mobile et un parcours simple pour que l'équipe publie.",
        "L'accueil s'ouvre sur une mise en avant éditoriale, la recherche « Que veux-tu apprendre ? », la liste des plus récents et une grille d'articles avec filtre par certification (CPA, CPRO-R, CPRO-I, CFP et ANCORD) et pagination.",
        "Chaque article a un sommaire latéral (« Aller directement au sujet »), l'auteur, la date et le temps de lecture, avec un schéma JSON-LD et Open Graph pour bien apparaître sur Google et sur les réseaux.",
        "Les articles sont rédigés et publiés dans le panneau interne de T2, et le blog revalide les pages à la demande : l'article est en ligne en quelques secondes et reste rapide en page statique.",
        "J'ai fait le front en Next.js 16 avec Tailwind CSS 4, en lisant les articles depuis Supabase, et GA4 suit chaque publication. Les captures ne montrent que du contenu éditorial public.",
      ],
    },
    "t2-docs": {
      title: "Supports gratuits T2",
      summary:
        "Portail public de supports gratuits de T2 : feuilles Excel, PDF et cahiers d'exercices pour CPA, CPRO-R, CPRO-I, CFP et ANCORD, avec recherche et filtres par certification, thème et format. J'ai migré le centre de supports vers Next.js 16 avec Supabase et le design system Midas UI.",
      points: [
        "T2 propose des supports d'étude gratuits à ceux qui préparent une certification et à ceux qui veulent pratiquer le marché financier. Le portail réunit tout dans un catalogue unique, facile à parcourir et à trouver sur Google, et il a fait partie de la même migration du site et du blog vers Next.js.",
        "Chaque carte affiche le format (PDF ou feuille Excel), le thème, la description, la taille du fichier et la date de publication, avec des boutons pour ouvrir le fichier et un lien vers le cours qui l'explique. On y trouve du backtest de Petrobras et un simulateur Black-Scholes jusqu'aux cahiers d'exercices du CFP.",
        "Les filtres fonctionnent en temps réel : onglets par certification (CPA, CPRO-R, CPRO-I, CFP et ANCORD), recherche par titre ou sujet et sélecteurs de thème et de format, avec un bouton pour effacer les filtres et un état vide quand rien ne correspond.",
        "Le catalogue vient de Supabase, donc l'équipe publie et met à jour les supports sans déploiement. J'ai fait le portail en Next.js 16 avec Tailwind CSS 4 et GSAP, avec sitemap et robots dynamiques pour Google et une mise en page qui fonctionne bien sur mobile.",
        "Les supports sont du contenu d'étude public. Aucune donnée d'élève n'apparaît sur le portail ni dans les captures.",
      ],
    },
    mirante: {
      summary:
        "ERP multi-entreprise avec caisse, NF-e (facture électronique brésilienne) intégrée à la SEFAZ, finances avec rapprochement, stock, achats et K8 Pay pour Pix et boleto. Le plus grand système que j'aie construit.",
      points: [
        "Les petites et moyennes entreprises suivent souvent ventes, stock, achats et finances dans des outils séparés. Mirante réunit tout dans un seul système, avec plusieurs entreprises et filiales sur le même compte et un sélecteur d'unité en haut.",
        "Ventes : une caisse avec paiement et clôture, des commandes avec vendeurs et des devis. Stock avec un tableau de bord des produits sous le minimum ou négatifs, catalogue, prix, catégories et services.",
        "Fiscalité et achats : émission et gestion de NF-e intégrées à la SEFAZ avec certificat A1, un panneau des factures reçues avec manifestation, des demandes d'achat avec approbation ou refus, et la réception de marchandises par XML, par clé de NF-e ou manuellement.",
        "Finances : comptes fournisseurs et clients, ouverture et fermeture de caisse, comptes bancaires avec relevés et rapprochement, avances, renégociation d'échéances, centres de coûts et plan comptable. J'ai aussi intégré K8 Pay, la passerelle de K8 Fintech, pour encaisser par Pix et boleto.",
        "Gestion : un tableau de bord avec KPI, chiffre d'affaires d'une année sur l'autre et prévision des ventes, un registre unique de clients, fournisseurs et employés, utilisateurs et permissions, un journal d'audit exportable, une recherche globale et des actions rapides avec Ctrl+K, et la personnalisation du thème, de la densité et des animations.",
        "J'ai construit le système chez ByStartup en environ trois mois. L'idée du produit venait du client. Le prototype, le design produit, le développement full stack et l'infrastructure étaient à moi, du front-end à la base de données, aux intégrations et au déploiement. Les captures viennent d'un compte de test avec des données fictives.",
      ],
    },
    gatlas: {
      summary:
        "Atlas interactif de curiosités fondé sur des données réelles : le ciel de n'importe quelle date, les séismes d'aujourd'hui, l'autre côté de la Terre, la géographie de ton prénom et 11 autres expéditions, guidées par un chat cartographe. Sans compte, sans serveur de données et sans traçage.",
      points: [
        "Les données ouvertes sur le ciel, la Terre, la vie et la mémoire humaine abondent, mais elles se cachent dans des portails techniques et répondent à des questions que personne n'a posées. Gatlas prend le chemin inverse : chaque expédition part d'une question simple, comme ce qui se trouve de l'autre côté de la Terre ou à quoi ressemblait le ciel le jour de ta naissance, et répond avec la source, la date de la requête et des limites explicites.",
        "Il y a 15 expéditions réparties en cinq domaines (Univers, Planète, Nature, Histoire et Humanité). Parmi elles : Antes de Mim, avec le monde le jour de ta naissance ; Mesmo Céu, qui reconstitue les étoiles d'une date et en fait une affiche en PNG ou SVG ; Pulso, avec les séismes des dernières heures sur la carte ; Antípoda ; Fronteiras, pour voir le monde qui n'existe plus en 1945, 1985 ou 2000 ; Xará, la géographie d'un prénom d'après le recensement de l'IBGE ; et Gatélite, la porte vers mon autre projet de satellites.",
        "Chaque expédition suit le même contrat, pour que le visiteur ne l'apprenne qu'une fois : question, formulaire minimal, exemples cliquables, résultat avec analyses, méthodologie et sources, enregistrer, partager et expédition suivante. Le parcours gère les états de chargement, de vide et d'erreur, et chaque carte ou graphique a un tableau accessible équivalent.",
        "Le site est statique (export de Next.js 16) et les requêtes partent du navigateur directement vers les sources ouvertes : Open-Meteo, USGS, GBIF, IBGE, Wikimedia, Internet Archive, Banque mondiale et CelesTrak, entre autres. Les positions des astres, les phases de la Lune et le ciel étoilé sont calculés sur l'appareil avec astronomy-engine et satellite.js, et les cartes utilisent d3-geo sur les données de Natural Earth.",
        "Il y a un journal local des expéditions visitées, des favorites et des découvertes enregistrées, avec export et import en JSON, un lien de partage reproductible (les données personnelles sont exclues par défaut), une carte PNG générée dans le navigateur, une recherche globale avec Ctrl+K et le respect du mouvement réduit. Le panneau d'accessibilité SeeB, mon autre projet, est intégré à toutes les pages.",
        "Le design est un ciel ouvert avec la Terre qui se lève : typographie condensée, une carte aux coins en crochet pour chaque outil, une paire de couleurs par domaine et un pied de page avec un chat géant dont les yeux suivent le curseur. Le SEO a été pensé dès le départ, avec des métadonnées et une image Open Graph propres à chaque expédition, JSON-LD, sitemap et manifest. C'est un projet personnel open source, sous licence MIT.",
      ],
    },
    carretel: {
      summary:
        "Mon propre SaaS pour les ateliers de couture : il enregistre la coupe, prouve la livraison et encaisse par Pix depuis le téléphone, même avec un signal faible. Bilingue, en portugais et en espagnol.",
      points: [
        "Les patrons d'ateliers de couture, dont beaucoup viennent de la communauté bolivienne de São Paulo, suivent coupes, livraisons et paiements sur un cahier et sur WhatsApp. En cas de désaccord sur la quantité ou le prix, rien ne prouve rien. Carretel résout cela avec trois verbes : enregistrer, prouver et encaisser.",
        "Enregistrer : une coupe reçue est notée avec photo, quantité et prix dictés à la voix, grille de tailles, délai et fournitures, et la production est notée par personne, opération et machine. Prouver : un lien public montre photos, grille, montant et un code de vérification, et le client confirme par WhatsApp sans créer de compte. L'acceptation enregistre l'heure, le navigateur et l'IP et reste immuable dans la base.",
        "Encaisser : l'écran montre qui doit et depuis combien de jours, génère un message WhatsApp prêt à envoyer avec Pix Copia e Cola et un QR Code (BR Code avec CRC16 écrit dans le projet) et accepte un paiement total ou partiel. Il y a aussi une clôture hebdomadaire avec reçu bilingue, un calculateur de prix juste par pièce, l'export des données selon la LGPD et la suppression du compte.",
        "L'app est offline first : les actions vont dans une file idempotente en IndexedDB et se synchronisent quand le signal revient, avec service worker et installation en PWA. Elle est multi-tenant, avec une isolation par atelier testée contre un vrai Postgres.",
        "Les abonnements passent par AbacatePay, avec un webhook validé par HMAC-SHA256. L'interface suit WCAG 2.2 AA, avec de grandes zones tactiles et SeeB intégré, et le projet a des tests avec Vitest, des tests de propriétés avec fast-check et des tests d'accessibilité avec Playwright et axe.",
        "C'est mon propre produit, de l'idée à la spécification, au design et au code. Il est en pré-lancement.",
      ],
    },
    gatelite: {
      summary:
        "La Terre d'aujourd'hui, vue d'en haut : choisissez un lieu et voyez l'image satellite du jour, les satellites qui sont passés au-dessus, son évolution depuis 2000 et ce qui se passe près de lui en ce moment. Le tout avec les données ouvertes de la NASA, sans compte ni base de données.",
      points: [
        "Le nom mélange gato (chat) et satélite (satellite). Les images satellites de la NASA sont ouvertes, mais dispersées dans des portails techniques. Gatélite les réunit sur un seul site, fait pour qui veut voir son quartier, sa ville ou toute la planète d'en haut.",
        "Explorer : un globe avec la mosaïque quotidienne des satellites de la NASA (VIIRS et MODIS), Landsat et Sentinel à 30 m, infrarouge, lumières nocturnes, température et fumée. Quand le zoom dépasse ce que l'image du jour peut montrer, la carte passe seule à une couche haute résolution où l'on voit maisons, pâtés de maisons et le Christ Rédempteur. Toute la vue vit dans l'URL.",
        "L'onglet Météo montre les 14 derniers jours du lieu côte à côte et estime la couverture nuageuse de chacun à partir de la couleur de l'image, avec lever et coucher du soleil. Les passages de 14 satellites sur les dernières et prochaines 24 heures sont calculés dans le navigateur, avec SGP4 dans un Web Worker. Il y a aussi un time-lapse du même jour de l'année depuis 2001 et un avant/après avec un rideau à faire glisser.",
        "La planète maintenant : une carte du monde avec le jour et la nuit qui avancent en temps réel, les lumières des villes, la flotte de satellites en direct, les événements naturels actifs (incendies, tempêtes, volcans et icebergs) et les photos de la caméra EPIC, prises à 1,5 million de km.",
        "Pas de compte ni de base de données : l'URL garde la vue, l'appareil garde les lieux enregistrés et le serveur ne fait que mettre en cache les API externes. Le domaine (orbites, nuages, soleil et événements) est fait de règles pures testées avec Vitest. C'est un projet personnel open source, sous licence MIT et sans lien officiel avec la NASA.",
        "C'est aussi l'expédition 15 de Gatlas, mon atlas de curiosités, et le dépôt a une commande unique (verificar) qui lance la vérification des types, les tests et le build.",
      ],
    },
    "merry-office": {
      summary:
        "Un bureau virtuel en 2D sur un bateau pirate, où je suis en direct mes agents au travail : les sessions de Claude Code et les bots de mon équipe. Chaque personnage affiche son action en cours dans une bulle, et le ciel suit l'heure de São Paulo.",
      points: [
        "J'utilise plusieurs agents d'IA en même temps et je voulais voir, sur un seul écran, qui travaille, qui a fini et qui a besoin de moi. Merry Office transforme cela en un bateau coupé sur le côté, comme une maison de poupée : chaque bot a sa pièce, chaque projet Claude Code devient un petit bateau qui navigue à côté et chaque session devient un membre d'équipage dessus.",
        "Chaque personnage montre ce qu'il fait dans une bulle, avec un état animé : au travail, en réflexion, en attente de toi, erreur, inactif ou terminé. Les sessions de Claude Code arrivent par les hooks (PreToolUse, PostToolUse, Notification, Stop et SubagentStop), et le statut des bots distants arrive par un Worker Cloudflare.",
        "Le sélecteur dans le coin bascule entre trois vues : Bateau, Tableau et Liste. Le Tableau a une colonne par état, du plus urgent aux inactifs, et la Liste est un tableau qui se trie par nom, lieu, état ou durée. Les deux ont des filtres et une recherche par nom, bateau ou action.",
        "Quand une session demande une permission, la demande apparaît dans le panneau avec la commande et les boutons Approuver et Refuser. Si je ne réponds pas, la demande retourne au terminal de Claude Code. Le panneau de chaque session montre aussi les derniers outils utilisés, les erreurs et de courts extraits des demandes et des réponses.",
        "La touche M ouvre le journal de bord, avec le résumé de la journée : tâches terminées, sessions Claude, bots actifs et qui a besoin de moi. Le titre de l'onglet indique combien attendent, et une cloche prévient par un son et une notification quand quelqu'un se met à attendre ou rencontre une erreur. Le ciel suit l'heure de São Paulo, avec coucher de soleil, étoiles et lanternes allumées la nuit.",
        "Le front est en React 19 avec PixiJS, et le serveur local utilise Hono avec SSE pour le temps réel. Tous les dessins sont faits en code. Il tourne uniquement en localhost, sans télémétrie, et peut démarrer avec Docker. Les captures viennent du mode démo, avec des données d'exemple. C'est un projet personnel open source, sous licence MIT.",
      ],
    },
    insightdesk: {
      summary:
        "Étude de cas universitaire, dans le cours Fondamentaux de la gestion de projets : la planification d'un produit numérique avec IA générative qui lit les conversations du support client et fait ressortir les sujets les plus importants, avec Lean Canvas, feuille de route et matrice des risques.",
      points: [
        "Le défi était de planifier, et non de programmer, un produit d'IA générative pour un client qui a des milliers de tickets, de chats et d'e-mails de support et n'arrive ni à prioriser les sujets critiques ni à monter rapidement des plans d'action.",
        "La proposition est InsightDesk : chaque semaine, l'équipe envoie les conversations du support en CSV et reçoit les sujets les plus importants, par ordre de priorité, avec 3 exemples réels et une action suggérée pour chacun. L'IA suggère et la personne décide.",
        "La planification suit le chemin de décision d'un manager : problème et valeur dans le Lean Canvas, périmètre du MVP avec la priorisation MoSCoW, feuille de route en 3 phases sur 16 semaines avec des points de décision, cycle de vie de la découverte à l'évolution, et matrice des risques projet et IA, avec atténuation, plan de contingence et responsable.",
        "La décision centrale a été de valider la qualité de l'IA avec des données réelles avant de construire, car le plus grand risque n'est pas de programmer le produit, mais que l'IA ne soit pas assez fiable pour que l'équipe agisse sur cette base.",
        "Les tableaux ont été publiés sur un site GitHub Pages, avec le document théorique et le document du MVP. Tous les chiffres sont des estimations de planification, pas des résultats mesurés.",
      ],
      alts: [
        "Lean Canvas d'InsightDesk, avec la vision du produit sur une page",
        "Feuille de route visuelle d'InsightDesk, en 3 phases sur 16 semaines",
        "Matrice des risques d'InsightDesk, avec 6 risques et 6 responsables",
        "Page d'accueil d'InsightDesk, avec les liens vers les tableaux et les documents",
      ],
    },
    "unicorp": {
      summary:
        "Site d'une école de formations dans le domaine de la santé à São Paulo, avec les 29 formations, le stage, les témoignages, les sites et la préinscription. Projet développé uniquement à des fins d'étude : ce n'est pas le site officiel d'Unicorp et il n'avait aucune fin commerciale. Tous les droits d'image appartiennent intégralement à l'école (Unicorp).",
      notice:
        "Projet développé uniquement à des fins d'étude. Ce n'est pas le site officiel d'Unicorp et il n'avait aucune fin commerciale. Tous les droits d'image appartiennent intégralement à l'école (Unicorp).",
      points: [
        "Ce projet a été développé uniquement à des fins d'étude. Ce n'est pas le site officiel d'Unicorp et il n'avait aucune fin commerciale. Tous les droits d'image, photos, logo et autres supports visuels appartiennent intégralement à l'école (Unicorp).",
        "Le site présente l'école et conduit le visiteur jusqu'à la préinscription. La page d'accueil s'ouvre sur le titre Formations dans le domaine de la santé avec stage garanti et les boutons Faire une préinscription et Voir les 29 formations, avec des raccourcis vers le secrétariat sur WhatsApp.",
        "La section des formations permet de filtrer par modalité (technique, professionnalisante, troisième cycle et formation des jeunes et adultes) ou de chercher par nom, et chaque formation a sa propre page, avec format, site, photo de la classe et le chemin vers la préinscription.",
        "Plus bas viennent le stage garanti dans la santé, avec des photos des classes, la section sur l'école, les témoignages d'élèves, les sites de São Paulo, João Pessoa et Rio Branco et les questions fréquentes.",
        "La préinscription 2027 a un formulaire avec nom, WhatsApp, e-mail, formation souhaitée et créneau préféré, qui prépare le message pour que le secrétariat confirme la place sur WhatsApp.",
        "J'ai fait le site avec Next.js 16, React 19, TypeScript et Tailwind CSS 4, publié sur Vercel, avec une mise en page pensée pour le mobile et l'ordinateur.",
      ],
    },
    "helena-duarte": {
      summary:
        "Site de présentation d'une professeure fictive de portugais, de rédaction, d'anglais et de latin, avec une mascotte animée, un thème jour et nuit et de l'audio en six langues.",
      points: [
        "Projet réalisé à des fins académiques et d'apprentissage. C'est le site d'une professeure particulière fictive, la Profª Helena Duarte, qui donne des cours de portugais, de rédaction, d'anglais et de latin.",
        "La page comporte une ouverture animée où la mascotte Cachola arrose un jardin, un bouton pour passer du jour à la nuit, une section de langues avec prononciation audio (portugais, anglais, norvégien, suédois, latin et grec ancien) et la correction de rédactions selon les cinq compétences de l'Enem.",
        "Dans le pied de page, la mascotte est dessinée sur canvas avec des milliers de cheveux.",
        "Le formulaire de contact valide les données et affiche une confirmation d'envoi, mais il ne sert qu'à la démonstration et n'envoie aucun message. Les photos de la professeure sont illustratives et représentent une personne fictive.",
      ],
      alts: [
        "Page d'accueil de la Profª Helena Duarte en thème jour, avec un portrait illustratif de la professeure et la mascotte Cachola",
        "Page d'accueil de la Profª Helena Duarte en thème nuit, sur fond sombre avec des étoiles",
        "Section des langues, avec la prononciation d'un même mot en six langues",
        "Section de rédaction, avec un texte corrigé selon les cinq compétences de l'Enem",
        "Section de présentation de la professeure fictive",
        "Pied de page avec la mascotte Cachola dessinée sur canvas avec des milliers de cheveux",
      ],
    },
    diamond: {
      summary:
        "Site d'étude en Webflow pour DIAMOND, agence fictive de design, de marque et de technologie. La devise est Nous taillons les idées jusqu'à en faire des marques de grande valeur. Projet académique, sans client réel.",
      points: [
        "Ce projet a été développé uniquement à des fins d'étude. DIAMOND est une agence fictive de design, de marque et de technologie, et le site n'avait aucun but commercial.",
        "La page d'accueil s'ouvre en thème sombre, avec le titre Nous taillons les idées jusqu'à en faire des marques de grande valeur, le menu Services, Travaux, À propos, Blog et Contact et le bouton Demander un devis.",
        "Les sections présentent ce que fait le studio, une sélection de travaux, la page à propos avec des chiffres et des différences, le Journal de design et le contact avec le bandeau Parlons-en. La fenêtre Racontez-nous votre idée demande le nom, le téléphone, l'e-mail et le projet.",
        "Il y a une page 404 dédiée, avec le message Page introuvable et le bouton Retour à l'accueil. Le pied de page indique clairement qu'il s'agit d'un projet fictif d'étude.",
        "J'ai construit le site dans Webflow avec Webflow CMS, à partir du modèle Nutshell d'elemis, personnalisé dans le thème sombre #12181A avec les polices Urbanist et Playfair Display.",
        "Chaque nouveau lead déclenche une alerte par e-mail et passe par un webhook jusqu'à Google Apps Script, qui enregistre le contact dans Google Sheets avec le statut Nouveau, des notes et l'origine.",
      ],
    },
    "rogue-one": {
      summary:
        "Site interactif Star Wars réalisé en WordPress pour l'évaluation de la matière GCW à l'ETEC Parque Belém. Le thème est Rogue One, de la Rébellion à la Force, avec un quiz, un modèle 3D de R2-D2, des personnages, une frise, des articles et une bande-son.",
      points: [
        "Rogue One Project est un site thématique Star Wars, réalisé en WordPress pour l'évaluation de la matière GCW à l'ETEC Parque Belém. L'idée est d'unir design, contenu multimédia et fandom dans une expérience pour qui veut aller au-delà de la surface de la Force.",
        "La page d'accueil s'ouvre sur l'appel Explorez l'univers Star Wars, sur un collage de la saga, et le lecteur de la bande Battle of the Heroes reste dans le coin.",
        "La section À propos montre le modèle 3D de R2-D2. La section Voix de la Galaxie présente Anakin Skywalker, Luke Skywalker, Cassian Andor et Ahsoka Tano.",
        "La page Univers apporte la frise galactique, en commençant par Star Wars: Aventures des Jeunes Jedi. Le Quiz pose des questions sur les planètes, les maîtres Jedi et la série Andor.",
        "L'Holocron rassemble des articles comme Tales of the Empire et l'histoire d'Ahsoka Tano. Le menu mène aussi à Quiz, Univers, Holocron et Contact.",
      ],
    },
    "fireflies-of-hope": {
      summary:
        "Blog académique réalisé à l'ETEC Parque Belém, première expérience avec WordPress. Un espace accueillant pour des récits réels de dépassement de la dépression et des difficultés émotionnelles, avec la devise Éclairer les chemins, partager l'espoir.",
      points: [
        "The Fireflies of Hope est né à l'ETEC Parque Belém comme première expérience pratique avec WordPress. Le site est un espace sûr pour des histoires de dépassement, des réflexions et un soutien émotionnel.",
        "La page d'accueil s'ouvre sur le titre Éclairer les chemins, partager l'espoir et une illustration de lucioles au crépuscule. Le menu mène à Récits, Ressources, À propos et Contact.",
        "L'espace des récits présente des textes comme La Force de la résilience, Mer de pensées et Recommencements, avec une lecture claire et des cartes en deux colonnes.",
        "Chaque récit ouvre sa propre page, avec une image de couverture et le texte. La page À propos raconte l'histoire et le but du projet.",
        "La section Une ressource d'espoir résume la plateforme : partager et lire des histoires, se relier à qui comprend le parcours et trouver des ressources pour la santé mentale. L'accent était une navigation accueillante, une sélection de récits et des supports d'aide.",
      ],
    },
    gatoterra: {
      summary:
        "Un observatoire environnemental indépendant du Brésil : les foyers de chaleur du moment, les alertes de déforestation, la fumée qui atteint ta commune et la mémoire de la forêt, avec des données ouvertes et la source de chaque chiffre bien visible, guidé par un chat gardien. Sans compte, sans serveur de données et sans pistage.",
      points: [
        "Les données sur le feu, la déforestation, l'air et la biodiversité au Brésil sont publiques, mais elles dorment dans les portails techniques de l'INPE, de l'IBGE et de la NASA. Gatoterra les transforme en expériences que tout le monde comprend, sans perdre la rigueur de ceux qui les produisent : chaque chiffre indique sa source, sa période, son unité et ce qu'il ne dit pas.",
        "Il y a 18 expériences réparties en cinq domaines. Monitor : Terra em Chamas, avec les foyers de chaleur des dernières heures, Para Onde Vai a Fumaça?, un panorama du feu, les alertes DETER et l'historique du feu depuis 2003. Mémoire : O Que Já Foi Verde, Relógio da Floresta, Memória da Terra, avec le PRODES par biome, État et commune, et l'Arquivo de Cicatrizes. Territoires : les six biomes, Meu Território, A Dimensão da Perda et Água que permanece. Vie : Habitantes Esquecidos, A Natureza Resiste et les forêts fragmentées. Et Science, avec méthodologie, sources, glossaire et un laboratoire de données en CSV et JSON.",
        "Un contrat scientifique qu'aucun écran ne rompt : absence de donnée n'est pas zéro, un foyer de chaleur n'est pas un incendie, une alerte n'est pas un taux annuel, un biome n'est pas l'Amazonie légale et les estimations portent un badge d'estimation. Chaque expérience a sa source, sa période, sa méthode, son état d'erreur et une alternative accessible.",
        "Le site est statique (export Next.js 16) : les requêtes partent du navigateur directement vers l'INPE (Queimadas et TerraBrasilis), l'IBGE, Open-Meteo, la NASA et GBIF, et les longues séries historiques sont agrégées par un script et publiées en JSON. Les cartes utilisent d3-geo, avec le Brésil, ses États et ses biomes pré-projetés en SVG. Pas de compte, de serveur de données, de publicité ni de pistage, et le site ne demande jamais ta position.",
        "Le design est une forêt qui s'ouvre : la page d'accueil commence sur un paysage immobile sous la brume et, au défilement, une fenêtre de forêt vivante grandit jusqu'à remplir l'écran. Le contenu repose sur des feuilles de papier dans un cadre vert nuit, et le pied de page montre une chaîne de montagnes en pointillés, une brume qui bouge et le chat gardien debout dessus, la même silhouette que Gatlas et Gatélite, avec une pousse sur la tête.",
        "Il complète la trilogie Gatolab : Gatélite observe, Gatlas découvre et Gatoterra préserve. Le panneau d'accessibilité SeeB, mon autre projet, est intégré, le code utilise TypeScript strict avec des tests sous node --test, et c'est un projet personnel open source sous licence MIT.",
      ],
    },
    cresce: {
      summary:
        "SaaS de gestion pour micro et petites entreprises. J'ai réécrit le produit en Next.js 16 et déplacé l'infrastructure vers Neon et Vercel.",
      points: [
        "Le SaaS Cresce+ organise stock, ventes, tâches et équipe des micro et petites entreprises. La version précédente était éparpillée entre Azure, Railway et Hostinger, chère à maintenir et difficile à faire évoluer.",
        "J'ai réécrit l'application en Next.js 16 full stack avec App Router et Tailwind CSS, avec authentification et paiements via Mercado Pago.",
        "J'ai migré la base vers Neon PostgreSQL et l'application vers Vercel, et centralisé le domaine.",
        "J'ai aussi fait le site institutionnel du cabinet de conseil, qui a sa propre carte.",
      ],
    },
    xerox: {
      summary:
        "Système de production pour les reprographies qui a remplacé les fiches de caisse papier et les tableurs par une saisie numérique, un stock automatique et des rapports Excel et PDF.",
      points: [
        "Dans beaucoup de reprographies, chaque travail est noté sur une fiche papier et additionné dans un tableur en fin de journée. Cela entraîne des erreurs, un historique perdu et aucun contrôle du stock. Xerox Manager remplace ce flux par un système simple, traçable et en temps réel.",
        "L'employé tape le code du produit, et le nom et le prix se remplissent seuls. Il ajuste quantité et prix, confirme, et le stock baisse automatiquement. Modifications et suppressions ne sont permises que le jour même.",
        "L'admin gère employés, produits et stock, avec alerte de stock bas et ajustement manuel, et sort des rapports par période avec la production par employé et la consommation de stock, exportés en Excel avec trois onglets et en PDF.",
        "La sécurité a été soignée : mots de passe avec bcrypt, sessions JWT en cookie httpOnly avec une table de sessions révocables, vérification des permissions dans chaque Server Action et filtres validés avec Zod.",
        "C'est une version de démonstration qui suit la même logique que le système utilisé en production. J'ai tout fait, de la base de données à l'interface, avec SeeB intégré.",
      ],
    },
    somnus: {
      summary:
        "App pour noter ses heures de sommeil et repérer des tendances : moyenne, meilleure et pire nuit et graphiques d'évolution, avec un compte par personne et l'accessibilité intégrée.",
      points: [
        "Pour mieux dormir, il faut des données simples et régulières, pas des apps pleines de fonctions inutilisées. Somnus fait une seule chose bien : noter et analyser les heures dormies.",
        "Le flux est direct : se connecter, noter la nuit et voir l'analyse. Le tableau de bord montre la moyenne de sommeil, la meilleure et la pire nuit, l'historique complet et des graphiques d'évolution.",
        "L'authentification utilise Clerk, et chacun ne voit que ses données. Le back-end tourne sur des Server Actions Next.js, typé de bout en bout avec Prisma et PostgreSQL sur Neon.",
        "L'accessibilité était une exigence dès le départ, avec SeeB intégré. J'ai mené le projet seul, de la base de données au déploiement sur Vercel.",
      ],
    },
    bicus: {
      summary:
        "App de services, produits, locations et commerces locaux, avec carte, chat et annonces mises en avant payées par Pix, carte ou boleto. Sur l'App Store, Google Play et le web.",
      points: [
        "Bicus réunit dans une seule app les services, produits, locations et commerces de la ville, avec recherche par distance et vendeurs vérifiés.",
        "L'app affiche les annonces sur une carte, avec choix de la position et recherche d'adresse, et propose un chat intégré pour s'arranger directement avec le vendeur.",
        "Le vendeur peut mettre une annonce en avant. Le paiement passe par Mercado Pago, par Pix, carte ou boleto, et la mise en avant s'active seule après confirmation. L'app ne reçoit ni ne stocke aucune donnée de carte.",
        "Une seule base de code Expo et React Native génère les apps iOS et Android et la version web. L'idée du produit venait du client. Prototype, produit, développement full stack et infrastructure étaient à moi.",
      ],
    },
    apertou: {
      summary:
        "Marketplace pour que les boutiques physiques vendent via le téléphone, avec une app, un panneau commerçant et un panneau admin. Pix ou carte, partage automatique pour chaque boutique et commande à essayer avant d'acheter.",
      points: [
        "Les boutiques de quartier perdent des ventes parce qu'elles ne sont pas sur le téléphone du client, et créer leur propre e-commerce coûte cher. Apertou Comprou place ces boutiques dans une marketplace locale, avec livraison à domicile ou retrait en magasin.",
        "Le client achète par l'app ou le site, parle à la boutique dans le chat et peut demander des articles à essayer avant de payer, avec une commande d'essai. Le paiement se fait par Pix ou carte.",
        "Chaque boutique a un compte bénéficiaire sur Pagar.me, et le montant de chaque vente est partagé automatiquement et transféré sur le compte bancaire du commerçant. Le panneau guide la saisie des données bancaires et empêche la boutique de se publier tant qu'elle n'est pas complète.",
        "Le produit a trois parties : l'app client, le panneau commerçant et l'admin de la marketplace, avec des graphiques de suivi. L'idée venait du client. J'ai fait le prototype, le produit, le développement full stack et l'infrastructure.",
      ],
    },
    junto: {
      summary:
        "App et site pour trouver des courses ouvertes près de chez vous, créées par de vraies personnes. On voit qui y va, on confirme sa présence et on crée sa propre course. Sur le web, Google Play et l'App Store.",
      points: [
        "Courir seul décourage, et s'organiser dans un groupe de discussion ne marche pas toujours. Junto montre les courses ouvertes près de vous, créées par de vraies personnes. La promesse du produit : trouvez quelqu'un, courez ensemble.",
        "On voit qui y va, on confirme sa présence, on rejoint le chat de la course, on fait le check-in au point de rendez-vous et on crée sa propre course, avec un lieu, un jour et un rythme. Les courses apparaissent par quartier et horaire, avec un filtre pour les courses entre femmes. L'app est gratuite, sans carte.",
        "La page aborde la sécurité du rendez-vous : identité vérifiée, liste ouverte des confirmés, suivi en direct avec une personne de confiance, check-out automatique et bouton d'urgence. Les groupes et clubs de course ont une page, un agenda et des courses ouvertes. La bêta est ouverte à Rio de Janeiro.",
        "Sur l'App Store et Google Play, l'app s'appelle « junto: companhia para correr ». L'idée du produit venait du client. Prototype, produit, développement full stack et infrastructure étaient mon travail.",
      ],
    },
    voxx: {
      summary:
        "Site de l'Agência Voxx, agence de marketing digital à Itapetininga, avec des animations en Framer Motion et un formulaire de contact qui envoie un e-mail.",
      points: [
        "L'agence avait besoin d'un site montrant son travail avec la même qualité visuelle qu'elle offre à ses clients, sans être lourd sur mobile.",
        "La page présente la planification, les réseaux sociaux, l'identité visuelle et le trafic payant, avec des animations d'entrée et de défilement faites en Framer Motion.",
        "Je l'ai construit en Next.js 16 avec App Router, Tailwind CSS et des polices Google (Besley et DM Sans). Le formulaire envoie l'e-mail via Resend avec Nodemailer, et Google Analytics arrive par @next/third-parties.",
      ],
    },
    jotape: {
      summary:
        "E-commerce de montres authentiques, réalisé en freelance : catalogue par marque, recherche, paiement par Pix ou carte via Mercado Pago, suivi de commande et WhatsApp.",
      points: [
        "Une boutique de montres authentiques qui avait besoin de son propre e-commerce, où le client achète seul, à toute heure.",
        "Le catalogue est organisé par marque, avec recherche, pages produit et panier. Le paiement se fait sur le site même, par Pix ou carte de crédit, traité par Mercado Pago.",
        "Le client suit sa commande sur le site et parle à la boutique sur WhatsApp. La boutique peut aussi s'installer comme une app sur le téléphone. L'idée de la boutique est venue de moi, et j'ai fait le reste : prototype, produit, développement full stack et infrastructure.",
      ],
    },
    econverse: {
      summary:
        "Test technique d'un processus de recrutement pour un poste de développeur front-end : une vitrine de produits Econverse qui consomme une API externe, avec onglets de catégorie, carrousel et fenêtre de détails avec contrôle de quantité.",
      points: [
        "Le test demandait une vitrine fidèle à la mise en page d'Econverse, en récupérant les produits depuis une API externe. Je l'ai faite en React avec TypeScript et Vite, avec les styles en Sass.",
        "Les produits arrivent de l'API via Axios, et la réponse est validée avec Zod avant d'atteindre l'écran. TanStack Query gère les requêtes et garde les données en cache pendant 5 minutes.",
        "La vitrine « Produtos relacionados » a des onglets de catégorie et un carrousel. Un clic sur un produit ouvre une fenêtre avec photo, prix, description, contrôle de quantité et bouton d'achat.",
        "La mise en page est responsive et la page soigne l'accessibilité, avec ARIA, navigation au clavier et HTML sémantique.",
      ],
      alts: [
        "Page d'accueil de la vitrine Econverse, avec la bannière Black Friday et les catégories",
        "Vitrine des produits associés, avec les cartes de téléphones, les prix et le paiement en plusieurs fois",
        "Fenêtre avec les détails du produit, le contrôle de quantité et le bouton d'achat",
      ],
    },
    seeb: {
      summary:
        "Widget et extension d'accessibilité open source, créés pour mon projet de fin d'études. Avec une ligne de script, n'importe quel site gagne contraste, filtres pour daltoniens, lecteur vocal et plus, sans collecter de données.",
      points: [
        "Beaucoup de personnes malvoyantes, daltoniennes ou avec un TDAH rencontrent des obstacles pour lire le web, et la plupart des sites n'offrent aucun réglage. SeeB est né comme une extension Chromium gratuite et est aussi devenu un widget que n'importe quel site peut intégrer en une ligne.",
        "Le panneau réunit des filtres protanopie, deutéranopie, tritanopie et monochrome, contraste élevé, inversion des couleurs et mode sombre, texte agrandi, espacement, texte en gras, liens soulignés et surlignés, règle et ligne de focus de lecture, luminosité et saturation, masquage des images, arrêt des animations, mise en évidence du focus clavier, grand curseur et lecteur vocal avec choix de la voix et de la vitesse.",
        "Le widget est servi par CDN sur Cloudflare Pages, donc chaque amélioration atteint tout de suite ceux qui l'utilisent déjà. La documentation publique montre comment l'intégrer en HTML pur, Vite, Vue, Angular et Next.js avec App Router, y compris les détails de SSR et d'hydratation que j'ai résolus moi-même en l'intégrant à des projets Next.js.",
        "L'extension utilise Manifest V3, ne demande que les permissions storage et activeTab et est sur le Chrome Web Store. Rien n'est collecté : les préférences restent dans le navigateur.",
        "Aujourd'hui SeeB est intégré à mes projets, comme Carretel, Xerox Manager, Somnus, Giz, Velory, le tableau de bord Excel, l'Agência Voxx et le site institutionnel de Cresce+ Futuro. J'ai fait la partie technique du projet de fin d'études à l'ETEC Parque Belém et je continue à le maintenir comme projet ouvert sur GitHub.",
      ],
    },
    "domlayers-3d": {
      summary:
        "Extension pour Chrome et Firefox qui ouvre n'importe quelle page en couches 3D, repère les problèmes de z-index, explique pourquoi un élément passe derrière un autre et teste la correction CSS directement sur la page.",
      points: [
        "Vous mettez z-index: 9999 et l'élément reste derrière. DOMLayers 3D est né pour régler ce genre de problème : il ouvre la page comme une pile de couches en 3D et montre qui recouvre quoi.",
        "L'extension trouve les défauts toute seule, comme un z-index enfermé dans une boîte, un z-index sans effet ou un menu coupé par overflow, et explique chacun en une phrase, par exemple : « le z-index 9999 de #period-menu ne vaut qu'à l'intérieur de #toolbar ».",
        "Elle propose le CSS de la correction et le teste sur la page : elle l'applique, reprend une capture, vérifie si cela a fonctionné et vous laisse copier ou annuler. Elle prévient aussi des effets de bord, en indiquant ce qui changerait de place.",
        "En 3D, vous pouvez tourner, zoomer, regarder de dessus ou de côté et filtrer par contexte d'empilement, avec des raccourcis clavier. À la fermeture, l'extension disparaît sans laisser de trace.",
        "Réalisée avec TypeScript, Three.js et WebExtensions, avec WXT, et des tests en Vitest et Playwright. Elle fonctionne 100 % en local : aucune requête réseau, et la capture de l'onglet est supprimée à la fermeture. C'est un projet open source sous licence MIT, avec son propre site et une démo à essayer sans installation.",
      ],
      alts: [
        "Site de DOMLayers 3D, avec le titre « Votre z-index ne fonctionne pas. Voyez pourquoi. »",
        "Démo de DOMLayers 3D avec la page ouverte en couches et la liste des 4 problèmes trouvés",
        "Problème de z-index expliqué dans le panneau latéral, avec le CSS de la correction suggérée",
        "Correction en test : le menu passe maintenant devant les cartes et le CSS peut être copié",
        "Vue de côté des couches après la correction en test",
      ],
    },
    giz: {
      title: "GIZ, assistant IA",
      summary:
        "Agent IA qui reçoit un court brief et rédige les textes pour WhatsApp, Instagram et e-mail. Il protège les données personnelles avant d'appeler le modèle et ne publie qu'avec une validation humaine.",
      points: [
        "Projet pour le défi « Seu Primeiro Agente de IA » (Votre premier agent IA). Giz est une chaîne de salles de sport fictive dont l'équipe perd du temps à rédiger annonces et campagnes pour chaque canal.",
        "L'agent travaille en quatre étapes. D'abord, le serveur masque CPF (numéro fiscal brésilien), téléphone, e-mail et numéros de carte avant que quoi que ce soit parte vers le modèle. Ensuite il comprend la demande, rédige et révise. À la fin, une personne lit, modifie et valide. Rien n'est publié tout seul.",
        "Les étapes du modèle utilisent persona, méta-prompting, few-shot et vérification par questions, avec une sortie JSON pour enchaîner une étape à la suivante et une température différente par tâche (0,2 pour le tri et la révision, 0,8 pour la rédaction).",
        "Le texte de l'employé arrive délimité et est traité comme une donnée, pour éviter l'injection de prompt. Le guide de marque interdit de promettre des résultats physiques, de donner des conseils de santé et d'inventer des informations.",
        "Le back-end est fait de fonctions serverless Node.js sur Vercel, avec des réponses en streaming NDJSON. Le front-end est en HTML, CSS et modules JavaScript, sans framework. Le modèle est Gemini 3.5 Flash-Lite, avec gemini-flash-lite-latest en secours.",
      ],
    },
    profundo: {
      summary:
        "Mon site qui transforme une photo ordinaire en scène 3D interactive. L'IA estime la profondeur dans le navigateur lui-même, et vous voyez la photo dans les modes Parallax, Relevo, Pontos et Mapa. La photo reste sur l'appareil.",
      points: [
        "Profundo est mon projet : un site statique qui prend une photo et construit une scène 3D à faire tourner, éclairer et flouter. Il est en ligne sur imgprofundo.vercel.app, avec le code ouvert sur GitHub sous licence MIT.",
        "La profondeur vient du modèle Depth Anything V2 Small, qui tourne dans le navigateur, sur le GPU via WebGPU ou sur le processeur via WebAssembly. Si vous demandez le détourage, ORMBG ou MODNet séparent le sujet. La carte est agrandie en suivant les bords de la photo, et ce qui était caché derrière l'objet est rempli avec un fond volontairement flou.",
        "Il y a quatre modes pour voir la même photo : Parallax suit le regard, Relevo permet d'en faire le tour, Pontos libère chaque pixel dans l'espace et Mapa montre ce que l'IA voit, avec le proche plus clair et le lointain plus sombre.",
        "Vous pouvez choisir le point de netteté, déplacer la lumière, écrire un titre dans la scène, détourer le sujet et exporter PNG, vidéo, GLB ou la carte de profondeur. Un logo ou un PNG transparent devient une pièce solide à partir de son propre contour, sans passer par l'IA.",
        "Pas de backend, de compte, de cookie ni d'analytics. La photo ne quitte jamais l'appareil. Le modèle se télécharge une fois, de 27 à 50 Mo selon la carte, reste dans le cache et fonctionne ensuite hors ligne. Fait avec TypeScript, Vite, Three.js et des shaders GLSL.",
      ],
    },
    "neon-pulse": {
      summary:
        "Jeu de survie en rythme, directement dans le navigateur. Vous attaquez et esquivez sur le temps pour multiplier les points, pendant que la bande-son est générée sur le moment et que les ennemis arrivent en mesure. Une partie dure trois minutes et comporte un boss en chemin.",
      points: [
        "Neon Pulse est un jeu de survie rythmique fait pour le navigateur, sans inscription. L'idée est simple et addictive : toucher le temps vaut plus que simplement survivre.",
        "Vous vous déplacez avec WASD, les flèches ou la souris, lancez le pouls avec espace ou un clic, et faites un dash avec Maj ou le clic droit. Toucher le temps fait exploser l'onde et donne l'annonce PARFAIT.",
        "Il y a quatre pistes, chacune avec son tempo, sa règle et son boss : Boate, à 122 BPM, sur le sol classique ; Patins, à 112 BPM, sur la glace, où vous et les ennemis glissez ; Cratera, à 130 BPM, avec des dalles qui chauffent et éclatent sur le temps ; et Vinil, à 126 BPM, qui tourne et emporte tout le monde. Les boss sont Metrônomo, Globo, Paredão et Cassete.",
        "Quatre robots au choix : Bipe, équilibré et avec cinq points de vie ; Bumbo, lent et avec la plus grande onde ; Faísca, très rapide et fragile ; et Vitrola, qui arrive déjà avec des disques qui tournent. Chaque piste a sa musique et son classement.",
        "Fait avec PixiJS 8 et Web Audio, compilé avec Vite. L'art et les sons sont générés en code, et la musique naît d'oscillateurs, sans fichiers audio. Records et progression restent enregistrés sur l'appareil.",
      ],
      alts: [
        "Écran titre de Neon Pulse, avec le choix de la piste et du robot et le robot Bipe",
        "Partie au niveau 1, avec deux annonces PARFAIT ! après avoir touché le temps",
        "Onde du pouls touchant les ennemis sur le temps, sur les dalles allumées de la piste",
        "Dash laissant une traînée bleue sur une piste pleine d'ennemis",
        "Arène entourée d'ennemis, avec les annonces de timing et le bord de la piste",
      ],
    },
    "voo-de-papel": {
      summary:
        "Un avion en papier parmi seize îles flottantes au coucher du soleil. En vol libre, il n'y a pas d'horloge, seulement des îles à tamponner dans le passeport. Dans les six circuits, chaque anneau traversé rend des secondes.",
      points: [
        "Voo de Papel est un jeu de vol en 3D dans le navigateur, avec un aspect papier et des îles low poly. Avant le décollage, vous choisissez le mode et le pliage de l'avion.",
        "En vol libre, il n'y a pas d'horloge : le passeport enregistre les îles visitées, de 0 à 16. Dans les six circuits, comme Ronda das Ilhas, Laço do Vento et Pico e Abismo, passer les anneaux dans l'ordre maintient le temps.",
        "Trois circuits ont leur propre météo : Correio Noturno disperse des lanternes à ramasser, Aviso de Chuva souffle des rafales de côté, et Encomenda Gelada place des cerfs-volants sur le chemin.",
        "Il y a quatre pliages, chacun avec son vol : Clássico, équilibré ; Flecha ; Planador ; et Andorinha. Vous guidez avec la souris, WASD ou les flèches, et le souffle, avec espace ou un clic, accélère l'avion.",
        "Fait avec Three.js et compilé avec Vite. La géométrie des îles, l'art et les sons sont générés en code, en environ 40 draw calls. Records et progression restent enregistrés sur l'appareil.",
      ],
      alts: [
        "Écran titre de Voo de Papel, en forme d'enveloppe, avec le vol libre, les six circuits et les quatre avions",
        "Ronda das Ilhas, avec l'avion en papier devant les anneaux entre les îles flottantes",
        "Avion en papier traversant un grand anneau entre les îles, avec des montgolfières dans le ciel",
        "Vol entre les îles au coucher du soleil, avec la traînée de l'avion et le prochain anneau devant",
        "Avion planant entre des îles avec montagnes et arbres, avec 30 points et le deuxième anneau du circuit",
      ],
    },
    "alquimia-de-bolso": {
      summary:
        "Un bac à sable en pixel art avec 27 éléments qui tombent, brûlent, gèlent, poussent, explosent et réagissent entre eux. Il y a 14 cartes à chambouler, 16 défis et un carnet avec 28 réactions à découvrir.",
      points: [
        "Alquimia de Bolso est un jeu de simulation d'éléments dans le navigateur. Vous versez des matériaux sur l'établi et observez ce qui se passe quand ils se rencontrent.",
        "La palette propose sable, eau, feu, lave, glace, poudre, acide, plante, métal, huile, fusée et d'autres. Les outils pinceau, ligne, bloc et seau aident à monter la scène, avec annuler, pause, avancer d'un pas, vitesse, vent et retournement de l'établi.",
        "Les 14 cartes changent le décor, de Vulcão tampado et Ilha do tesouro à Noite de festa et Bolo de aniversário. Les 16 défis demandent des objectifs comme Chuva no copo, Jardim vertical et Destilaria.",
        "Le carnet enregistre les réactions découvertes, comme l'eau et la lave devenant pierre et vapeur, ou le mercure et la lave devenant or. Ce qui n'a pas encore été vu reste marqué comme pas encore observé.",
        "Fait avec Canvas 2D et un automate cellulaire dans un Uint8Array, sans bibliothèques, compilé avec Vite. L'art et les sons sont générés en code. La progression reste enregistrée sur l'appareil.",
      ],
      alts: [
        "Établi de départ d'Alquimia de Bolso, avec la palette d'éléments, un volcan de lave et un puits",
        "Fusées qui éclatent sur la carte Noite de festa, avec la nouvelle réaction du feu et de l'huile",
        "Lave coulant sur Ilha do tesouro, avec la nouvelle réaction du sable et de la lave devenant verre",
        "Écran des cartes, avec les 14 décors au choix",
        "Carnet de réactions, avec 7 réactions enregistrées sur 28",
        "Écran des défis, avec les 16 défis et leurs étoiles",
      ],
    },
    "turno-zero": {
      summary:
        "Casse-tête quotidien sur un panneau 5×5. Chaque coup fait glisser toutes les pièces d'un coup, et le rayon doit atteindre la prise avant la fin des tours.",
      points: [
        "Turno Zero est un puzzle de lumière dans une station spatiale, avec un chat astronaute qui dort jusqu'au retour de la lumière. Le but est de mener le faisceau jusqu'à la prise dans la limite de tours.",
        "Le miroir dévie le faisceau de 90°, la batterie doit être traversée par le faisceau, le disjoncteur s'allume et s'éteint à chaque tour, et la cloison bloque tout. À chaque coup, toutes les pièces glissent ensemble jusqu'à heurter quelque chose.",
        "Le mode Quotidien apporte un défi par jour. Le mode Infini traverse cinq secteurs de la station : Base Lunar, Estufa, Mina de Gelo, Duna Vermelha et Parque Orbital.",
        "Chaque secteur présente une nouveauté, comme le moulinet qui tourne à chaque tour, le prisme vissé et la paire de portails. Chaque niveau réussi donne un blason dans l'album, et toucher le blason rejoue le niveau.",
        "Fait avec Canvas 2D, sans bibliothèques, compilé avec Vite. Les règles, le générateur et le solveur restent séparés de l'écran, et chaque niveau généré est résolu avant d'apparaître. Il y a annuler, rétablir, recommencer et indice.",
      ],
      alts: [
        "Ouverture de Turno Zero, avec les règles du miroir, de la batterie, du disjoncteur et de la cloison",
        "Tour quotidien à la Base Lunar, avec le faisceau dévié par deux miroirs jusqu'à la prise",
        "Faisceau traversant le panneau après un coup qui a fait glisser les pièces",
        "Panneau avec miroirs et cloisons, avec le faisceau qui monte jusqu'au bord",
        "Mode Infini, niveau 1 d'échauffement à la Base Lunar",
      ],
    },
    "traco-firme": {
      summary:
        "Vous avez trois secondes pour dessiner, à main levée, la pièce qui manque à chaque ouvrage. Ensuite, la physique décide si le dessin tient.",
      points: [
        "Traço Firme est un jeu de dessin et de physique dans le navigateur. Cinq ouvrages attendent la pièce qui manque, et l'inspection complète passe par tous et se termine par une moyenne.",
        "Dans Roda, le chariot d'œufs doit arriver sans rien casser. Dans Ponte, le camion transporte un piano jusqu'à l'autre côté. Dans Contrapeso, il faut équilibrer le capybara, l'enclume ou le réfrigérateur.",
        "Dans Telhado, la grêle va tomber et le capybara dort. Dans Tobogã, le capybara est sur une bouée et la piscine est en bas.",
        "À la fin de chaque essai, un rapport montre la note et les critères, comme la portée couverte et la grêle arrêtée au-dessus, avec l'option de redessiner ou de télécharger la carte.",
        "Fait avec Canvas 2D et Matter.js, compilé avec Vite. La physique des cinq essais et le calcul de la note restent séparés de l'écran, et l'art et les sons sont générés en code.",
      ],
      alts: [
        "Écran titre de Traço Firme, avec les cinq ouvrages : Roda, Ponte, Contrapeso, Telhado et Tobogã",
        "Camion avec le piano traversant le pont dessiné au-dessus de la rivière",
        "Grêle tombant sur le toit dessiné, avec le capybara qui dort en dessous",
        "Capybara sur une bouée descendant le toboggan dessiné vers la piscine",
        "Chariot d'œufs roulant sur les roues dessinées",
        "Rapport de l'essai de toit, avec une note de 75,0 % et la portée couverte",
      ],
    },
    "steal-a-boo": {
      summary:
        "Simulateur social pour Roblox dans une fête foraine nocturne, jusqu'à 8 joueurs : attrapez des Boos, construisez votre base, générez du Cash, volez vos amis et défendez ce qui est à vous. Fait avec l'IA, pour s'amuser.",
      points: [
        "Une expérience personnelle pour apprendre le développement de jeux Roblox avec un flux professionnel, en utilisant l'IA comme appui.",
        "On attrape des Boos de 7 raretés et on les place dans sa base pour générer du Cash par seconde. On entraîne la Vitesse et la Force de lancer et on construit jusqu'à 6 étages.",
        "On peut voler les bases dont la porte est ouverte et se défendre avec des frayeurs comiques. Il y a Rebirth, un coffre quotidien et un classement. Les frayeurs sont légères, pour tous les âges.",
        "Le code vit hors de Studio, en Luau versionné dans Git, synchronisé avec Rojo, paquets via Wally et données des joueurs sauvegardées avec ProfileStore.",
      ],
    },
    "67-noites": {
      summary:
        "Survie coopérative pour 1 à 5 joueurs dans un terreiro (lieu de culte de l'umbanda) au fond des bois : gardez le chaudron allumé et survivez 67 nuits jusqu'à l'affrontement avec Zé Pilintra. Fait avec l'IA, pour s'amuser.",
      notice:
        "Ce jeu est une œuvre de fiction réalisée dans le plein respect de l'umbanda et de la culture afro-brésilienne, sans intention d'offenser. Les entités apparaissent comme des gardiens qui mettent le joueur à l'épreuve, et le jeu ne reproduit ni rituels, ni chants, ni prières réels. L'humour est dans les situations du jeu, jamais dans la religion.",
      points: [
        "Une expérience personnelle de survie coopérative sur Roblox, faite avec l'aide de l'IA et dans le plein respect de l'umbanda et de la culture afro-brésilienne.",
        "Chaque nuit, le groupe défend le chaudron contre les invasions et rencontre quatre entités, qui apparaissent comme des gardiens qui mettent le joueur à l'épreuve. Le combat est simple, avec combos, esquive et parade.",
        "La carte a des biomes comme le terreiro, la carrière et la cabane dans les bois.",
        "Le code est en Luau versionné avec Rojo et Wally, données sauvegardées avec ProfileStore, lint avec Selene, formatage avec StyLua et scripts avec Lune. Le README recense 646 tests d'équilibrage.",
      ],
    },
    offscope: {
      summary:
        "Jeu de tir en ligne à la première personne pour Roblox centré sur les no-scopes : un sniper, un couteau, trois cartes, classé avec ELO et un serveur qui valide chaque tir. Fait avec l'IA, pour s'amuser.",
      notice: "Léger, 16+, violence légère, sans sang",
      points: [
        "Un projet personnel pour apprendre le netcode et les jeux compétitifs, fait avec l'aide de l'IA (Claude Code).",
        "Modes Duel 1v1 et Duos 2v2, en partie libre et classée avec ELO, plus Équipes 4v4 et Chacun pour soi à 8 joueurs. À la fin d'une partie, un vote de 20 secondes choisit la carte suivante.",
        "Le serveur décide de chaque tir. Le client envoie l'intention avec une graine déterministe, et le serveur reconstruit la direction, remonte les hitbox dans le temps (compensation de latence à 30 Hz, jusqu'à 0,45 s) et confirme le coup. Le couteau tue d'un coup par derrière.",
        "Trois cartes entièrement construites en code, avec un vrai terrain via WriteVoxels : Cais 09, un port à l'aube, Avenida 11, le centre-ville de nuit, et Posto 47, en montagne. L'arme, les bras et le couteau sont assemblés à partir de Parts et animés en code, et les 22 sons et les textures sont aussi générés dans le dépôt.",
        "Les cosmétiques sont purement visuels, sans loot box ni pay-to-win, une boutique quotidienne identique sur tous les serveurs et des achats confirmés seulement après la sauvegarde ProfileStore. Le README compte 13,5k lignes de Luau, et la CI lance rojo build, la vérification de types avec luau-lsp et Selene à chaque push.",
      ],
    },
    mapinion: {
      summary:
        "App mobile pour découvrir et recommander des lieux, avec photo, note de 1 à 5 et commentaire, et un fil avec les recommandations des autres. J'ai fait l'app et l'API.",
      points: [
        "Les recommandations de lieux se perdent souvent dans les groupes de discussion. Mapinion garde tout dans un fil : on publie le lieu avec photo, note et commentaire et on suit ce que les autres recommandent.",
        "L'app React Native avec Expo et Expo Router a connexion, inscription et trois onglets : fil, nouvelle recommandation et profil. La session vit dans Zustand avec AsyncStorage, et la photo vient de la galerie via Expo Image Picker.",
        "Sur votre profil, vous voyez, modifiez et supprimez vos recommandations.",
        "L'API est aussi de moi : Node.js avec Express, MongoDB avec Mongoose, mots de passe avec bcrypt, connexion avec un JWT de 15 jours et images sur Cloudinary. Le fil est paginé, l'avatar est généré par DiceBear et un cron garde le serveur éveillé.",
      ],
    },
    readflow: {
      summary:
        "Application mobile pour composer votre liste de lecture : vous ajoutez des livres, les marquez comme lus et retirez ceux dont vous ne voulez plus, avec les données enregistrées dans Supabase et mises à jour en temps réel.",
      points: [
        "ReadFlow est une application de gestion de lecture faite en React Native avec Expo et TypeScript.",
        "Sur l'écran principal, vous tapez le nom du livre et l'ajoutez à la liste. Chaque livre peut être marqué comme lu ou non lu, et les livres lus apparaissent barrés et en vert. Vous pouvez aussi retirer un livre de la liste.",
        "Le backend est Supabase, qui stocke les livres et synchronise les changements en temps réel, pour garder la même liste sur tous les appareils.",
      ],
      alts: [
        "Écran de ReadFlow avec la liste de lecture, le champ pour ajouter un livre et les livres lus marqués en vert",
      ],
    },
    "fullstack-spotify": {
      summary:
        "Projet d'étude de la Jornada Fullstack : une simulation de Spotify avec artistes et titres populaires, une page par artiste et un lecteur, qui consomme sa propre API faite avec Node.js, Express et MongoDB.",
      points: [
        "L'objectif était de monter une application semblable à Spotify, de bout en bout, avec front-end, back-end et base de données.",
        "La page d'accueil montre les artistes et les titres populaires, avec une option pour en voir plus. Chaque artiste a sa propre page, avec ses titres les plus populaires et la durée de chacun, et un lecteur permet d'écouter les morceaux.",
        "Le front-end est en React avec Vite, React Router et Axios. Le back-end est une API maison en Node.js avec Express, qui récupère les artistes et les titres dans MongoDB.",
      ],
      alts: [
        "Page d'accueil de Fullstack Spotify, avec artistes et titres populaires",
        "Liste complète des artistes populaires",
        "Liste des titres populaires",
        "Page de l'artiste Henrique & Juliano, avec les titres populaires et le lecteur",
      ],
    },
    "excel-dashboard": {
      title: "Tableau de bord des ventes Excel",
      summary:
        "Test technique : vous envoyez un tableur de ventes et l'app nettoie les données et monte un tableau de bord avec indicateurs, quatre graphiques, filtres et un tableau complet, le tout dans le navigateur.",
      points: [
        "Les vrais tableurs de ventes arrivent avec des lignes vides, des catégories écrites de plusieurs façons et des mois dans des formats non standard. Le défi était d'obtenir un tableau de bord utile sans back-end.",
        "L'app lit la première feuille du fichier .xlsx ou .xls avec SheetJS, écarte les lignes sans catégorie, produit ou chiffre d'affaires et normalise catégories et mois.",
        "Le tableau de bord montre le chiffre d'affaires total, les commandes et le panier moyen, et quatre graphiques Recharts : ventes par catégorie, ventes par mois, quantité par mois et top 5 des produits par chiffre d'affaires.",
        "Les filtres de catégorie et de mois alimentent un tableau avec tri, pagination, recherche en temps réel et 10, 25, 50 ou 100 éléments par page. SeeB est ajouté dans index.html.",
      ],
    },
    "bystartup-web-qa": {
      summary:
        "Une skill pour que des agents IA comme Claude Code et Gemini CLI génèrent, exécutent et corrigent des tests E2E avec Playwright dans des applications web. Créée au Bystartup Labs.",
      points: [
        "Écrire et maintenir des tests de bout en bout prend du temps et passe souvent au second plan. La skill confie ce travail à l'agent IA, avec des règles claires.",
        "L'agent lit les fichiers du front-end, repère boutons, formulaires, navigation, appels d'API et états d'erreur, de chargement et de succès, et écrit les tests dans testes/[feature].e2e.test.ts, en créant le dossier s'il n'existe pas.",
        "Ensuite il exécute les tests, réessaie, corrige ce qui a échoué et met à jour les anciens tests sans perdre la couverture qui fonctionnait déjà.",
        "Il détecte la connexion avec JWT, cookies, localStorage, NextAuth, Clerk, Firebase Auth et Auth0, garde la session et génère des scénarios pour mobile, tablette et ordinateur, avec des sélecteurs sémantiques et accessibles.",
        "Il fonctionne avec React, Next.js, Vue, Angular et d'autres interfaces web. J'ai créé la skill dans le programme interne d'innovation de ByStartup.",
      ],
    },
    "iran-tapetes": {
      summary:
        "Page de lien en bio pour Iran Tapetes Orientais, magasin de tapis dans le quartier des Jardins à São Paulo : WhatsApp, boutique en ligne, Instagram, carte et horaires avec un look premium.",
      points: [
        "Le magasin avait besoin d'un lien en bio à la hauteur des tapis qu'il vend, avec tout ce que le client cherche à portée d'un toucher.",
        "La page réunit WhatsApp, la boutique en ligne, Instagram, l'e-mail, la carte du magasin physique et les horaires d'ouverture.",
        "Elle est mobile first, avec un dégradé animé, du glassmorphism et une mise en page en CSS Grid, une carte Google intégrée et un manifest avec icônes pour l'écran d'accueil.",
      ],
    },
    "pizzaria-relampago": {
      summary:
        "Page de lien en bio pour la Pizzaria Relâmpago, pizzeria artisanale à Itu (SP), qui mène directement à la commande en ligne, à WhatsApp, aux réseaux et à la carte.",
      points: [
        "L'objectif était simple : qui arrive d'Instagram doit pouvoir commander en un toucher.",
        "Le bouton de commande ressort, suivi de WhatsApp, Instagram, Facebook et de la carte avec l'adresse.",
        "Je l'ai fait en HTML et CSS purs, sans framework ni dépendances, pour qu'elle se charge presque instantanément sur mobile. Le fond se change par une variable CSS.",
      ],
    },
    linkbio: {
      summary:
        "Ma page de lien en bio, avec mon identité visuelle : portfolio, LinkedIn, GitHub, e-mail et la musique que j'écoute, avec des intégrations Spotify.",
      points: [
        "Elle réunit une carte de présentation avec photo, une phrase en avant et les liens vers mon portfolio, LinkedIn, GitHub, Spotify et e-mail.",
        "Elle suit l'identité de ma bannière, avec Unbounded et Montserrat Black Italic, jaune et orange sur fond sombre. Le vert n'apparaît que dans les parties Spotify, qui affichent playlists et albums favoris directement sur la page.",
        "HTML et CSS avec variables, Flexbox et animations, métadonnées Open Graph et manifest.",
      ],
    },
    "epic-musical": {
      summary:
        "Landing page de fan pour Epic: The Musical, avec des sections interactives, des animations de défilement en GSAP, un carrousel d'albums Spotify et une FAQ.",
      points: [
        "Un projet personnel pour pratiquer l'animation et la narration visuelle sur une longue page.",
        "La mise en page utilise Flexbox, Grid et des variables de couleur, avec le point de rupture principal à 768px.",
        "GSAP 3 avec ScrollTrigger gère les entrées et les effets de défilement. Les albums arrivent par l'intégration Spotify, et les icônes viennent de Font Awesome et Material Symbols.",
      ],
    },
    moviesearch: {
      summary:
        "Moteur de recherche de films qui interroge l'API de TMDb par titre et affiche les résultats en cartes avec affiche, année et titre, avec un chargement et un message quand rien n'est trouvé.",
      points: [
        "MovieSearch est un projet d'étude en React avec Vite pour pratiquer la consommation d'API et les états d'interface.",
        "Vous tapez le titre, et la recherche ramène les films de TMDb dans une grille de cartes avec affiche, année de sortie et nom.",
        "Pendant la recherche, un indicateur de chargement apparaît. Si aucun film n'est trouvé, la page le signale.",
      ],
      alts: [
        "Page d'accueil de MovieSearch, avec les films à la une",
        "Résultats de la recherche Duna, avec les affiches des films",
        "Résultats de la recherche Batman",
      ],
    },
    "dune-landing-page": {
      summary:
        "Landing page du film Dune, faite avec soin pour un univers dont je suis un grand fan. Elle présente le voyage de Paul Atréides sur Arrakis, avec la bande-annonce, des citations du film et les principaux acteurs et personnages.",
      points: [
        "Dune est l'une de mes franchises préférées, et cette landing page était une façon de mêler cette passion à l'apprentissage de Tailwind CSS.",
        "L'ouverture affiche « O Destino de Arrakis », avec le bouton pour regarder et une citation de Paul Atréides. Plus bas, la page montre un paysage d'Arrakis et présente les acteurs et leurs personnages, comme Timothée Chalamet, Florence Pugh, Jessica Chastain et Zendaya.",
        "Je l'ai faite avec HTML, Tailwind CSS et des composants Flowbite, comme des cartes, des boutons et des fenêtres modales. La page est responsive et s'adapte à l'ordinateur, à la tablette et au mobile.",
      ],
      alts: [
        "Ouverture de la landing page de Dune, avec « O Destino de Arrakis » et une citation de Paul Atréides",
        "Section « Explorando as Dunas de Arrakis », avec l'image d'une foule dans le désert",
        "Section « Conheça os atores », avec Timothée Chalamet, Florence Pugh, Jessica Chastain et Zendaya",
      ],
    },
    sandman: {
      summary:
        "Landing page inspirée de Sandman, la série de comics de Neil Gaiman, avec un carrousel d'images, une section sur les arcs narratifs, des onglets avec les figures du Rêve et un formulaire de contact.",
      points: [
        "La page présente l'univers du Rêve avec un style sombre et des polices qui rappellent les comics.",
        "Le haut de la page a un carrousel d'images, et le menu mène aux sections Sobre o Reino, Arcos Narrativos, Figuras Oníricas et Contato.",
        "Dans Figuras Oníricas, des onglets interactifs séparent Os Perpétuos, Aliados e Inimigos et Habitantes e Artefatos do Sonhar, avec les profils de personnages comme Morphée, Désir, Délire et Mort.",
        "Je l'ai faite avec HTML, CSS et Bootstrap 5, avec Bootstrap Icons, et la mise en page est responsive.",
      ],
      alts: [
        "Carrousel de la landing page de Sandman, avec Morphée montant l'escalier vers le château du Rêve",
        "Carrousel de la landing page de Sandman, avec Morphée devant la lune",
        "Section Figuras Oníricas, avec les onglets de personnages, et le formulaire de contact",
      ],
    },
    "hollow-knight": {
      summary:
        "Landing page sur Hollow Knight, avec l'atmosphère sombre du jeu, des sections sur Hallownest, une carte, une galerie d'images et une inscription pour recevoir des nouvelles.",
      points: [
        "L'idée était de capturer l'essence sombre et mystique de l'univers de Hollow Knight sur une seule page.",
        "L'ouverture invite à embarquer dans le voyage de Hallownest. Viennent ensuite la présentation du jeu, la carte de Hallownest, la galerie d'images et une section pour s'inscrire et recevoir des nouvelles.",
        "Je l'ai faite avec HTML et CSS, avec un menu de navigation vers Início, Sobre, Mapa, Galeria et Contato.",
      ],
      alts: [
        "Ouverture de la landing page de Hollow Knight, avec « Embarque na jornada de Hallownest »",
        "Sections sur le jeu et la carte de Hallownest",
        "Galerie d'images de Hollow Knight",
        "Galerie et section d'inscription pour recevoir des nouvelles de Hallownest",
      ],
    },
    velory: {
      summary:
        "Projet final du programme Engenheiro Front-end de l'EBAC : une application de livraison de restaurants en React, TypeScript et Redux Toolkit, avec panier et paiement en quatre étapes. Les données sont fictives et le paiement est simulé.",
      points: [
        "Le défi final du cours était de réunir tout ce que j'avais étudié dans un produit complet. J'ai créé Velory, une SPA de livraison au look sombre, avec l'image de chaque restaurant mise en avant et une mise en page responsive, du mobile au bureau.",
        "L'accueil liste six restaurants fictifs, avec catégorie, note, description et un badge de mise en avant. Chacun ouvre sa propre page, avec la couverture du restaurant et les plats de la carte, et une fenêtre modale affiche la description, la portion et le prix de chaque plat.",
        "Le panier vit dans Redux Toolkit : ajouter, retirer, ouvrir et fermer, avec le compteur et le total toujours à jour en haut et dans le panneau latéral.",
        "Le paiement comporte quatre étapes dans le même panneau : revue du panier, données de livraison, données de paiement et confirmation de la commande. C'est une simulation : les champs ne sont ni validés ni envoyés à un serveur.",
        "Les routes utilisent React Router, le style est fait avec styled-components et le projet tourne sur Vite. Les restaurants viennent d'un fichier de données dans le front-end lui-même, sans API. Le widget d'accessibilité SeeB, mon autre projet, est intégré au site.",
      ],
    },
    matemagika: {
      summary:
        "App éducative de mathématiques faite en travail de groupe au lycée : elle résout les équations du premier et du second degré pas à pas et fait l'interpolation linéaire avec un graphique.",
      points: [
        "Le travail demandait un outil pour aider à étudier les mathématiques computationnelles.",
        "Le calcul montre les racines et le pas à pas. Pour une équation du premier degré, le coefficient a reste vide ou nul.",
        "L'interpolation prend des paires de points et trace la droite avec Chart.js. La page indique clairement que le travail est collectif.",
      ],
    },
    "marina-kamiya": {
      title: "Cresce+ Futuro, site institutionnel",
      summary:
        "Landing page du cabinet Cresce+ Futuro, dirigé par Marina Kamiya, sur l'entrepreneuriat féminin, la technologie et l'IA appliquée aux affaires.",
      points: [
        "Le cabinet avait besoin de son propre site, séparé du SaaS, pour présenter son travail et ses programmes.",
        "Je l'ai fait en HTML, CSS et JavaScript, avec des animations de défilement GSAP et ScrollTrigger et des icônes Font Awesome.",
        "SeeB est intégré, comme dans tous mes projets récents.",
      ],
    },
    portfolio: {
      title: "Portfolio",
      summary:
        "Ce site : projets avec filtres et une fenêtre avec galerie, mode sombre, PWA, SEO complet et soin de l'accessibilité et de la performance.",
      points: [
        "Je voulais un portfolio qui montre mon travail comme je construis un produit : rapide, accessible et soigné.",
        "La grille classe les travaux par type, avec de grandes cartes en zigzag, et chaque projet ouvre une fenêtre avec galerie, stack et liens. Les images ne se chargent que lorsqu'elles apparaissent à l'écran.",
        "Le thème clair ou sombre utilise next-themes. Métadonnées, Open Graph, sitemap, robots et données structurées couvrent le SEO, et le site est une PWA avec manifest, icônes et un service worker avec page hors ligne.",
        "Le formulaire de contact envoie l'e-mail directement, les animations utilisent Motion et SeeB est intégré.",
      ],
    },
  },
  experiences: [
    {
      role: "Cofondateur & CTO",
      period: "oct. 2026 à aujourd'hui",
      mode: "À distance",
      summary:
        "Cofondateur et responsable de la direction technologique de Coach Up, une plateforme SaaS en marque blanche pour la gestion des salles de sport et des coachs personnels, centrée sur la numérisation et la simplification des processus. Chaque salle ou coach propose à ses élèves une app à sa propre marque, installable directement depuis le navigateur (PWA).",
      more: [
        "Je travaille sur la définition de l'architecture du système, le choix des technologies, la planification des fonctionnalités et le développement du produit, du prototype à la production.",
      ],
      didLabel: "Principales responsabilités :",
      did: [
        "Développement et planification de l'architecture full stack de la plateforme, avec Next.js, Node.js et TypeScript.",
        "Modélisation des données, authentification et stockage avec Supabase.",
        "Développement des solutions de gestion des élèves, de création et prescription d'entraînements, d'enregistrement des séries et des charges et d'indicateurs de performance.",
        "Structure en marque blanche, pour que chaque salle ou coach utilise la plateforme avec sa propre identité visuelle.",
        "Planification de l'infrastructure, du stockage cloud et de la sécurité de l'application, avec Cloudflare.",
        "Définition de la feuille de route technologique et de l'évolution du produit.",
        "Veille sur les nouvelles technologies et les opportunités d'innovation.",
      ],
      closing:
        "Le projet vise à rendre la gestion des salles de sport et des coachs plus efficace, accessible et centralisée, et à offrir à l'élève un suivi qui continue en dehors de la salle.",
    },
    {
      role: "Développeur Full Stack",
      period: "mai 2026 à aujourd'hui",
      mode: "À distance",
      summary:
        "Je suis le développeur full stack de T2 Educação depuis mai 2026. Je construis le site en Next.js, le design system maison, la plateforme interne d'opération, de CRM et d'automatisation, et le suivi du tunnel. Le Hub est le système central de l'opération, et le serveur MCP que j'ai créé a ouvert cette centrale aux agents IA et à une opération AI-First. Je suis arrivé comme développeur front-end et, un mois plus tard, je suis passé full stack, avec la technologie de l'entreprise dans mon périmètre.",
      did: [
        "J'ai réduit les coûts récurrents de SaaS et d'infrastructure de plus de R$ 100 mille par an (environ R$ 8,6 mille par mois), en remplaçant des outils payants de site, d'automatisation et d'e-mail marketing par du code et une architecture maison.",
        "J'ai migré le site institutionnel, le blog et le centre de supports gratuits de Framer et WordPress vers Next.js et React, avec le design system maison Midas UI : 21 pages principales et plus de 110 URL indexées.",
        "J'ai fait évoluer l'architecture du Hub, le système central de l'opération en production avec PostgreSQL et Supabase : plus de 68 mille contacts, plus de 670 routes d'API, plus de 120 écrans et 200 tables, avec un moteur maison d'e-mail marketing et des parcours automatisés WhatsApp et e-mail. J'ai créé le serveur MCP (Model Context Protocol) qui a rendu cette centrale disponible pour des agents IA et a poussé l'opération AI-First de l'entreprise. Aujourd'hui, toutes les équipes — CS, Marketing, Direction/Gestion et Technologie — utilisent le MCP au quotidien pour consulter des données et opérer des processus directement depuis le Hub, avec plus de 17 mille appels.",
        "J'ai mis en place le suivi de bout en bout avec GA4, Meta Ads (CAPI) et Google Ads, synchronisé avec le checkout et la base des ventes, ainsi qu'une automatisation maison de récupération de panier abandonné, avec plus de R$ 21 mille d'achats récupérés lors des premiers tests en production.",
      ],
      resultValue: "+17.000",
      resultLabel: "appels d'agents IA sur le MCP maison",
    },
    {
      role: "Ingénieur logiciel Full Stack, AI-First",
      period: "mars 2026 à août 2026",
      mode: "À distance",
      summary:
        "J'ai construit des SaaS, des systèmes web et des apps mobiles pour des startups, sur tout le cycle : besoins, architecture, base de données, intégrations, infrastructure, déploiement et publication sur les stores. C'est là que j'ai développé Mirante ERP, le plus grand projet que j'aie fait.",
      did: [
        "J'ai développé Mirante ERP, avec caisse, commandes et devis, stock, achats avec approbation et import XML, émission de NF-e intégrée à la SEFAZ, finances avec rapprochement bancaire, multi-entreprise avec filiales, permissions, journal d'audit et tableaux de bord avec prévision des ventes.",
        "J'ai implémenté K8 Pay, la passerelle de K8 Fintech, pour Pix et boleto dans l'ERP, ainsi que d'autres intégrations avec des passerelles de paiement, de l'authentification et des API externes dans les produits de la période.",
        "J'ai livré des MVP, des marketplaces et des apps en React Native et Expo, et géré la publication sur l'App Store et Google Play. Aujourd'hui je prépare une app pour la soumission aux stores en quelques heures.",
        "J'ai déployé et maintenu des applications sur VPS avec Docker et Coolify, avec des pipelines CI/CD, et travaillé avec Supabase, PostgreSQL, Prisma et Drizzle ORM côté base de données.",
        "J'ai travaillé dans le modèle AI-First, avec agents, MCP et outils d'IA au quotidien, en sprints hebdomadaires et réunions avec les parties prenantes. Dans le programme interne Bystartup Labs, j'ai créé bystartup-web-qa, une skill qui fait écrire et corriger des tests E2E avec Playwright par des agents IA.",
      ],
    },
    {
      role: "Développeur Full Stack",
      period: "janv. 2026 à mars 2026",
      mode: "À distance",
      summary:
        "J'ai restructuré le SaaS de Cresce+ Futuro, qui organise stock, ventes, tâches et équipe des micro et petites entreprises, et fait passer l'infrastructure de trois fournisseurs à une seule base, moins chère et plus simple à maintenir.",
      did: [
        "J'ai réécrit l'application en Next.js 16 full stack avec App Router et Tailwind CSS, avec authentification et paiements via Mercado Pago.",
        "J'ai migré la stack, éparpillée entre Azure, Railway et Hostinger, vers Neon PostgreSQL et Vercel, centralisé le domaine et laissé le produit prêt à passer à l'échelle.",
        "J'ai aussi fait le site institutionnel du cabinet, avec SeeB, le widget d'accessibilité que j'ai créé, intégré.",
      ],
    },
  ],
  studies: [
    {
      title: "Génie logiciel",
      place: "Gran Faculdade",
      period: "juin 2026 à juin 2030",
      text: "Licence en cours, avec 3 200 heures sur 8 semestres. Le programme couvre tout le cycle du logiciel : algorithmes et structures de données, bases relationnelles et NoSQL, front-end, back-end et mobile, architecture et microservices, cloud, conteneurs et DevOps, qualité et tests, sécurité de l'information, gestion agile et intelligence artificielle. J'ai choisi ce cursus parce qu'il parle la même langue que mon travail : construire des produits et résoudre de vrais problèmes.",
    },
    {
      title: "Intelligence artificielle et automatisation numérique",
      place: "UniFECAF avec la Faculdade de Tecnologia Rocketseat",
      period: "oct. 2026 à mars 2028",
      text: "Diplôme technologique en cours, de 18 mois, avec de la pratique dès le premier semestre. Le programme couvre l'IA générative, le prompt engineering, l'intégration d'API, l'automatisation de processus et de workflows, le low-code, l'UX/UI et les méthodes agiles, puis avance vers RAG, embeddings, fine-tuning et agents autonomes. C'est la base théorique de ce que j'utilise déjà au travail avec agents, MCP et automatisation.",
    },
    {
      title: "Architecture logicielle avec IA",
      place: "Formation complémentaire",
      period: "Anhanguera, en cours, 360 h",
      text: "Formation complémentaire en cours à l'Anhanguera, avec le Full Stack Club, de 360 heures. L'accent est mis sur l'architecture logicielle avec l'intelligence artificielle, à travers des projets pratiques de scalabilité, performance, tests, microservices, CI/CD et cloud.",
    },
    {
      title: "Informatique pour Internet (développement web)",
      place: "ETEC Parque Belém",
      period: "2023 à 2025",
      text: "Lycée technique terminé. Je suis entré sans vraiment savoir me servir d'un ordinateur et j'en suis sorti en programmant : j'ai étudié la logique, HTML, CSS, JavaScript, PHP, SQL, WordPress, MIT App Inventor, Figma, l'UX/UI, l'accessibilité, les protocoles HTTP, des notions de shell et la virtualisation avec VirtualBox. Mon projet de fin d'études était SeeB, une extension Chromium et un widget d'accessibilité dont j'ai assuré la partie technique ; il a été présenté à l'école et aujourd'hui il est open source et sur le Chrome Web Store.",
    },
    {
      title: "Développement personnel et employabilité",
      place: "UniFECAF",
      period: "nov. 2026",
      text: "Cours d'extension de l'UniFECAF sur le développement personnel et la préparation au marché du travail. Les modules portent sur les habitudes d'étude et l'organisation, comme la gestion du temps.",
    },
    {
      title: "Instituto PROA",
      place: "Instituto PROA",
      period: "mars 2026",
      text: "Formation de l'Instituto PROA pour le marché du travail, centrée sur la communication et le raisonnement analytique. Le parcours passe par les objectifs, l'écriture professionnelle et la communication en équipe.",
    },
    {
      title: "Méthodologies agiles",
      place: "Rocketseat",
      period: "oct. 2025",
      text: "Bases de Scrum et de Kanban pour organiser le travail d'une équipe en cycles courts et suivre l'avancement des tâches.",
    },
    {
      title: "Introduction à Go",
      place: "Rocketseat",
      period: "oct. 2025",
      text: "Premiers pas dans le langage Go, avec la syntaxe, les types et la façon dont le langage traite les erreurs. La pratique s'est faite dans des programmes de terminal, comme un jeu de devinette et un convertisseur de devises.",
    },
    {
      title: "Fondamentaux de la gestion de projet",
      place: "Rocketseat avec UniFECAF",
      period: "",
      text: "Cours sur la façon de planifier, d'organiser et de suivre un projet, suivi en parallèle du diplôme. L'idée est d'avoir un périmètre, un délai et un moyen clair de voir où en est le travail.",
    },
    {
      title: "Git et GitHub : le guide définitif à l'ère de l'IA",
      place: "Rocketseat",
      period: "",
      text: "Cours de gestion de versions avec Git et GitHub, pensé pour le flux de quelqu'un qui développe avec des outils d'IA. Il couvre le cycle quotidien de branch, commit et pull request.",
    },
    {
      title: "Agents d'IA avec n8n",
      place: "Rocketseat",
      period: "",
      text: "Cours d'automatisations et d'agents d'intelligence artificielle construits dans n8n, en reliant des services pour qu'un flux agisse à partir d'une demande.",
    },
    {
      title: "SEO pour les devs",
      place: "Rocketseat",
      period: "",
      text: "Cours sur la façon de faire mieux apparaître un site dans les recherches, du point de vue de la personne qui développe. Il passe par la structure de la page, le contenu et les détails techniques que le moteur voit.",
    },
    {
      title: "Communication assertive",
      place: "Rocketseat",
      period: "",
      text: "Cours de communication pour le travail en équipe, centré sur le fait de parler avec clarté et assurance.",
    },
    {
      title: "Carrière internationale",
      place: "Rocketseat",
      period: "",
      text: "Cours sur la façon de se préparer à des opportunités tech hors du Brésil, du positionnement à la communication avec des équipes d'un autre pays.",
    },
    {
      title: "Fondamentaux de l'IA, avec un focus sur l'IA générative",
      place: "Rocketseat",
      period: "",
      text: "Base d'intelligence artificielle avec un accent sur l'IA générative, et sur ce que ces modèles changent dans le quotidien de quelqu'un qui développe.",
    },
    {
      title: "Formation ingénieur front-end",
      place: "EBAC",
      period: "",
      text: "Formation front-end avec Git, CSS, JavaScript, Bootstrap, SASS, LESS, Gulp, Grunt, ES6, orientation objet, TypeScript, React avec Redux, tests avec Jest et Cypress, et Node. Les exercices et les projets, comme Velory et Games Shop, sont sur GitHub.",
    },
    {
      title: "Parcours full stack",
      place: "Hashtag Treinamentos",
      period: "",
      text: "Parcours pratique full stack dont le projet est une app inspirée de Spotify, avec un front-end, un back-end et un déploiement.",
    },
    {
      title: "Développement web complet",
      place: "Udemy",
      period: "",
      text: "Cours large de développement web, avec des projets pratiques de front-end pour s'entraîner à construire une page depuis zéro.",
    },
    {
      title: "Python débutant et avancé",
      place: "Alura",
      period: "",
      text: "Cours de Python du niveau débutant au niveau avancé, pratiqués en créant des jeux.",
    },
    {
      title: "50 Projects In 50 Days: HTML, CSS & JavaScript",
      place: "Udemy",
      period: "",
      text: "Défi de construire 50 mini projets en HTML, CSS et JavaScript, un par jour, pour prendre de la pratique avec le web.",
    },
    {
      title: "Intensif JavaScript",
      place: "Hashtag Treinamentos",
      period: "",
      text: "Immersion pratique en JavaScript et React, avec des projets construits depuis zéro, comme un lecteur audio en JavaScript pur.",
    },
    {
      title: "Bootcamp Ri Happy : front-end depuis zéro",
      place: "DIO",
      period: "",
      text: "Bootcamp de front-end en HTML, CSS et JavaScript, centré sur la construction d'interfaces réelles du début à la fin.",
    },
    {
      title: "Défis de projet HTML, CSS et JavaScript",
      place: "DIO",
      period: "",
      text: "Série de défis pratiques de la DIO dans lesquels on recrée des pages et des jeux, comme Stranger Things, Discord, YouTube et Detona Ralph.",
    },
    {
      title: "NLW Agents",
      place: "Rocketseat",
      period: "",
      text: "Événement pratique de Rocketseat sur les agents d'intelligence artificielle, avec un projet construit et publié au cours de la semaine.",
    },
    {
      title: "NLW Connect",
      place: "Rocketseat",
      period: "",
      text: "Événement pratique de Rocketseat dans lequel on construit une API depuis zéro en quelques jours.",
    },
    {
      title: "Créer un CLI en Go",
      place: "Rocketseat",
      period: "",
      text: "Cours pratique de construction d'un outil en ligne de commande en Go.",
    },
    {
      title: "SQL et bases de données",
      place: "",
      period: "",
      text: "Étude de SQL avec les bases d'une bibliothèque et d'un service de streaming, y compris les tables et les relations.",
    },
    {
      title: "Introduction à la programmation",
      place: "EBAC",
      period: "",
      text: "Premier contact avec la logique de programmation et les notions de base pour commencer à écrire du code.",
    },
    {
      title: "Logique de programmation en JavaScript",
      place: "DIO",
      period: "",
      text: "Défi de logique avec des structures de décision en JavaScript pour classer le niveau d'un héros.",
    },
    {
      title: "Contribuer à un projet open source sur GitHub",
      place: "DIO",
      period: "",
      text: "Laboratoire pratique sur la façon de contribuer à un projet open source : fork, branch et pull request.",
    },
    {
      title: "Semaine carrière tech",
      place: "Alura",
      period: "",
      text: "Semaine de contenus sur la carrière en technologie et l'intelligence artificielle, avec une vue du marché et des chemins possibles.",
    },
    {
      title: "Universo Photoshop",
      place: "brainstorm.academy",
      period: "",
      text: "Cours d'Adobe Photoshop et de design graphique pour créer et retoucher des images utilisées dans des interfaces et dans du contenu.",
    }
  ],

  recommendations: [
    {
      role: "Développeur Full Stack, même équipe chez ByStartup",
      date: "3 août 2026",
      paragraphs: [
        "J'ai eu l'occasion de travailler avec Rafael Henrique Blanco chez ByStartup, et je peux dire qu'il a été l'un des professionnels les plus solides et fiables avec qui j'ai travaillé.",
        "L'une de ses plus grandes forces est sa capacité à mener des projets très complexes avec rapidité et qualité, sans perdre le contrôle ni son calme. Il livre avec constance, organise bien son travail et transforme des défis techniques difficiles en solutions claires et bien exécutées.",
        "Au-delà d'excellentes connaissances techniques et d'une expérience en développement logiciel, Rafael est extrêmement professionnel, responsable et organisé. Il garde sa maturité sous pression, communique avec objectivité et élève le niveau de l'équipe autour de lui.",
        "Je recommande Rafael sans hésiter. Je suis certain qu'il sera un atout majeur pour toute équipe qui cherche quelqu'un d'expérimenté, fiable et capable de livrer des projets complexes avec excellence.",
      ],
    },
    {
      role: "COO Technologie, a supervisé Rafael directement chez ByStartup",
      date: "2 août 2026",
      paragraphs: [
        "Rafael est le genre de développeur qui apporte de la sérénité à l'équipe. Lors de nos échanges, sa grande maîtrise technique et sa proactivité étaient évidentes.",
        "Il n'attend pas que les problèmes arrivent ; il les anticipe dès les réunions de planification, propose de bonnes pratiques et veille à ce que le produit final ait la meilleure qualité possible.",
        "Excellent professionnel !",
      ],
    },
  ],
};
