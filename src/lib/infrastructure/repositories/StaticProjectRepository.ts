import type { Project } from '../../domain/entities/Project';
import type { ProjectRepository } from '../../domain/repositories/ProjectRepository';

/**
 * Mise en œuvre statique du dépôt de projets.
 */
export class StaticProjectRepository implements ProjectRepository {
    private projects: Project[] = [
        {
            id: 'linkyza',
            title: 'Linkyza - Boutique en ligne en un seul lien',
            description: "Plateforme de vente en ligne pensée pour l'Afrique : chaque vendeur partage sa boutique par un lien ou un QR code, y vend e-books, formations et services, et ses clients paient en FCFA avec Notch Pay, sans créer de compte.",
            image: '/projects/linkyza.png',
            tags: ['LangGraph', 'Langfuse', 'MCP', 'Docker', 'TypeScript', 'Next.js 16', 'Inngest', 'Prisma', 'Supabase', 'Better Auth', 'NotchPay'],
            tagJustifications: {
                'LangGraph': "Il pilote l'agent de surveillance : les limites d'appels et de tokens sont dans le graphe, hors de portée du modèle.",
                'Langfuse': "Chaque appel aux modèles y est tracé, une fois les textes privés retirés.",
                'MCP': "Les agents reçoivent leurs outils par ce protocole : je contrôle au même endroit ce qu'ils ont le droit de faire.",
                'Docker': "Image en plusieurs étapes, sans droits root, avec une image à part pour les migrations.",
                'TypeScript': "Avec ~40 modèles métier, je ne prends pas de risque : le typage strict me permet de refactoriser l'esprit tranquille.",
                'Next.js 16': "Je l'ai pris pour l'App Router et le rendu serveur : les boutiques restent bien référencées tout en offrant des interactions riches.",
                'Inngest': "Je m'en sers pour fiabiliser les paiements : synchronisation des transactions et emails, avec retries automatiques.",
                'Prisma': "Le schéma dépasse 40 modèles, et Prisma me garde type-safe de bout en bout avec des migrations maîtrisées.",
                'Supabase': "J'y garde la base PostgreSQL managée ; les comptes et les fichiers vendus ont maintenant leurs propres services.",
                'Better Auth': "J'y ai déplacé les comptes et les sessions : tout vit dans ma propre base, avec la connexion par code reçu par e-mail.",
                'NotchPay': "C'est la passerelle pensée pour l'Afrique : paiements Mobile Money en FCFA, je n'ai rien trouvé d'aussi adapté."
            },
            demoUrl: 'https://linkyza.store',
            featured: true,
            isPrivate: true,
            features: [
                "Boutique à l'adresse du vendeur, partagée par un lien ou un QR code",
                "Produits numériques, formations vidéo en modules, services et articles physiques avec stock",
                "Achat sans compte, payé en FCFA avec Notch Pay et vérifié avant la livraison",
                "Téléchargement réservé à l'acheteur et suivi de chaque commande",
                "Espace vendeur : ventes sur 7, 30 ou 90 jours, fichier clients et export CSV",
                "Connexion par mot de passe ou code reçu par e-mail, et contrôle des appareils connectés",
                "Application installable sur téléphone et ordinateur"
            ],
            longDescription: "Linkyza donne à chaque vendeur une boutique en ligne qui tient dans un lien. Il y vend des produits numériques, des formations vidéo, des services et des articles physiques, sans abonnement : seule une commission est retenue sur les ventes payées. Ses clients ouvrent le lien, paient en FCFA avec Notch Pay sans créer de compte, puis retrouvent leur achat avec un code reçu par e-mail. Chaque paiement est vérifié avant la livraison, et le vendeur suit ses commandes, ses clients et ses revenus depuis son espace. L'application repose sur Next.js 16 et TypeScript, avec PostgreSQL et Prisma (plus de 40 modèles métier) pour les données, Better Auth pour les comptes et Inngest pour les tâches de fond. Le site est en ligne et le produit est toujours en développement.",
            stackDetails: [
                {
                    category: "Frontend",
                    items: [
                        "Next.js 16 et React 19 : App Router et pages publiques rendues par le serveur pour le référencement",
                        "TypeScript : typage strict sur l'ensemble du code",
                        "Tailwind CSS 4 et TanStack Query : interface et accès aux données"
                    ]
                },
                {
                    category: "Données & Paiements",
                    items: [
                        "Supabase et Prisma 7 : PostgreSQL managé, plus de 40 modèles métier",
                        "Better Auth : comptes, sessions et codes de connexion par e-mail",
                        "Backblaze B2 : stockage privé des fichiers vendus, avec liens temporaires",
                        "Notch Pay : paiements en FCFA, confirmés par webhook et relecture des transactions"
                    ]
                },
                {
                    category: "Automatisation & Qualité",
                    items: [
                        "Inngest : synchronisation des transactions, emails et reprises sur échec",
                        "GitHub Actions : code, types, tests et build vérifiés à chaque pull request"
                    ]
                }
            ]
        },
        {
            id: 'facturello',
            title: 'Facturello - Facturation simplifiée pour freelances',
            description: "Micro-SaaS de facturation pour freelances et solopreneurs : factures élégantes, paiements en ligne multi-providers (NotchPay, KPay, PayPal), relances automatiques et assistant IA intégré pour gérer toute son activité en un seul endroit.",
            image: '/projects/facturello.png',
            tags: ['LangGraph', 'MCP', 'RAG pgvector', 'Inngest', 'TypeScript', 'Astro', 'Svelte', 'Prisma', 'Supabase', 'Tailwind CSS', 'Vercel'],
            tagJustifications: {
                'LangGraph': "L'assistant est un graphe : il cherche le contexte, réfléchit, appelle ses outils et recommence si besoin.",
                'MCP': "L'agent découvre ses outils par ce protocole. J'en ajoute un sans toucher au graphe.",
                'RAG pgvector': "Factures et clients sont cherchés par le sens dans PostgreSQL, sans base vectorielle à part.",
                'Inngest': "Je l'intègre pour tout ce qui doit tourner en tâche de fond : relances et expirations se déclenchent seules, avec reprise sur échec.",
                'TypeScript': "Un seul langage pour l'interface, l'API et l'agent.",
                'Astro': "Je l'ai choisi pour son hydratation partielle : les pages se chargent quasi instantanément, car le JavaScript n'est embarqué que là où j'ai besoin d'interactivité.",
                'Svelte': "J'aime sa compacité : des composants compilés sans virtual DOM, ça me donne une interface réactive et très légère.",
                'Prisma': "Je ne me passe plus de son typage : le schéma me sert de contrat et mes évolutions restent sûres.",
                'Supabase': "Ça m'a évité de monter un backend : auth, PostgreSQL et stockage sont gérés, je me concentre sur le produit.",
                'Tailwind CSS': "Je l'utilise pour itérer vite : tout le design system tient dans le markup, responsive inclus, sans feuilles de style à maintenir.",
                'Vercel': "Je déploie sans y penser : chaque push est en production en quelques minutes, zéro configuration."
            },
            demoUrl: 'https://facturello.work',
            isPrivate: true,
            features: [
                "Création de factures professionnelles en 60 secondes",
                "Paiements en ligne multi-providers (NotchPay, KPay, PayPal) avec webhooks et déduplication des transactions",
                "Relances automatiques des factures en retard par email",
                "Assistant IA conversationnel avec RAG documentaire et serveur MCP",
                "Abonnements à plans payants avec upgrade/downgrade automatique",
                "MFA et passkeys WebAuthn pour une authentification renforcée"
            ],
            longDescription: "Facturello est bien plus qu'un outil de facturation : une plateforme complète pour freelances et solopreneurs. Elle permet de créer des factures élégantes, d'encaisser en ligne via plusieurs providers de paiement (NotchPay, KPay, PayPal), d'automatiser les relances de factures en retard, de gérer ses clients et de s'abonner à des plans payants. Un assistant IA conversationnel (LangChain/LangGraph, RAG, serveur MCP) assiste la rédaction et l'analyse. L'application repose sur Astro 7 pour le rendu, Svelte 5 pour l'interactivité, Tailwind CSS 4 pour l'interface, et Supabase avec Prisma 7 pour la persistance des données.",
            stackDetails: [
                {
                    category: "Frontend & Performance",
                    items: [
                        "Astro 7 : Rendu statique et hydratation partielle pour des performances optimales",
                        "Svelte 5 : Composants interactifs réactifs avec runes",
                        "Tailwind CSS 4 : Styling utilitaire moderne et responsive"
                    ]
                },
                {
                    category: "Backend, Données & Paiements",
                    items: [
                        "Supabase : Authentification (MFA, passkeys WebAuthn), PostgreSQL et stockage",
                        "Prisma 7 : ORM type-safe avec migrations structurées",
                        "NotchPay, KPay & PayPal : Paiements en ligne avec webhooks et déduplication",
                        "Inngest : Relances automatiques et expiration d'abonnements"
                    ]
                },
                {
                    category: "IA & Automatisation",
                    items: [
                        "LangChain & LangGraph : Assistant IA conversationnel avec RAG documentaire",
                        "Emails transactionnels avec Resend",
                        "Génération de PDF professionnels",
                        "Déploiement Vercel"
                    ]
                }
            ]
        },
        {
            id: 'chartiste',
            title: 'Chartiste - Signaux de trading par agents IA',
            description: "Application de trading où cinq agents IA lisent les graphiques et l'actualité économique, puis publient des signaux d'achat et de vente sur le Forex et l'or, avec entrée, stop et objectif.",
            image: '/projects/chartiste/miniature.webp',
            tags: ['Multi-agent LLM', 'Docker', 'TypeScript', 'Next.js 16', 'PostgreSQL', 'SSE', 'Oanda API'],
            tagJustifications: {
                'Multi-agent LLM': "Je préfère plusieurs agents qui se relisent à un seul modèle : chacun a un rôle précis et le chef peut refuser un signal.",
                'Docker': "Les agents tournent jour et nuit : le conteneur redémarre seul et ils reprennent leur travail.",
                'TypeScript': "Quand un calcul fixe un stop, je ne veux pas d'approximation : le typage strict sécurise les règles de trading.",
                'Next.js 16': "J'ai réuni l'interface, l'API et les agents dans une seule application : un seul déploiement à surveiller.",
                'PostgreSQL': "Signaux, positions et leçons sont liés entre eux : j'ai besoin de ses garanties d'intégrité.",
                'SSE': "L'activité des agents arrive en direct à l'écran, avec une simple connexion HTTP.",
                'Oanda API': "Elle me donne de vrais prix et l'exécution au même endroit, sur compte démo ou réel."
            },
            gallery: [
                { type: 'image', src: '/projects/chartiste/accueil.webp' },
                { type: 'image', src: '/projects/chartiste/accueil-fonctions.webp' },
                { type: 'image', src: '/projects/chartiste/apercu.webp' },
                { type: 'image', src: '/projects/chartiste/signaux.webp' },
                { type: 'image', src: '/projects/chartiste/graphique.webp' },
                { type: 'image', src: '/projects/chartiste/agents.webp' },
                { type: 'image', src: '/projects/chartiste/backtest.webp' },
                { type: 'image', src: '/projects/chartiste/positions.webp' },
                { type: 'image', src: '/projects/chartiste/journal.webp' },
                { type: 'image', src: '/projects/chartiste/parametres.webp' }
            ],
            galleryLayout: 'landscape',
            demoUrl: 'https://ob.microminds.ink',
            isPrivate: true,
            features: [
                "Cinq agents IA spécialisés, suivis en direct étape par étape",
                "Détection des figures chartistes sur 8 marchés, toutes les 5 minutes",
                "Signaux complets avec entrée, stop, objectif et ratio",
                "Backtest bougie par bougie, avec les écarts de prix de l'époque",
                "Prise de position automatique optionnelle sur le compte Oanda de l'utilisateur",
                "Journal automatique dont les leçons sont transmises aux agents",
                "Alertes push et Telegram, connexion par passkey"
            ],
            longDescription: "Chartiste repère les figures chartistes (doubles sommets, triangles, biseaux, canaux...) sur les prix Oanda, puis les fait relire par une équipe d'agents IA. L'agent technique juge la cassure, l'agent macroéconomique lit l'actualité, le chef décide de publier ou non, un agent de gestion suit les signaux ouverts et un agent journal tire les leçons de chaque trade. L'entrée, le stop et l'objectif de départ viennent toujours du calcul, jamais du modèle. La prise de position automatique est désactivée par défaut. L'application repose sur Next.js 16, TypeScript et PostgreSQL.",
            stackDetails: [
                {
                    category: "Agents IA",
                    items: [
                        "Orchestration : cinq agents aux rôles séparés, seul le chef peut publier un signal",
                        "Fournisseurs au choix : Anthropic, OpenAI ou DeepSeek, avec la clé de l'utilisateur",
                        "Garde-fous : niveaux de prix calculés par le code et quota d'appels quotidien"
                    ]
                },
                {
                    category: "Application & Données",
                    items: [
                        "Next.js 16 & React 19 : interface et API dans une seule application TypeScript",
                        "PostgreSQL : signaux, journal, leçons et réglages",
                        "Server-Sent Events : activité des agents diffusée en direct",
                        "Lightweight Charts : bougies, tracés des agents et niveaux des signaux"
                    ]
                },
                {
                    category: "Sécurité & Déploiement",
                    items: [
                        "Passkeys WebAuthn : connexion sans mot de passe",
                        "AES-256-GCM : chiffrement des clés Oanda et IA",
                        "Docker Compose : application et base sur un réseau privé"
                    ]
                }
            ]
        },
        {
            id: 'hubwren',
            title: 'Hubwren - Vos outils MCP dans votre poche',
            description: "Application Android qui relie Claude, OpenAI ou Gemini à vos serveurs MCP. L'IA propose d'utiliser un outil, l'app montre exactement ce qui sera envoyé, et rien ne part sans votre accord.",
            image: '/projects/hubwren/banniere.jpg',
            tags: ['MCP', 'Human-in-the-loop', 'Dart', 'Flutter', 'OAuth', 'Riverpod', 'Drift'],
            tagJustifications: {
                'MCP': "C'est le standard ouvert pour donner des outils à une IA : un serveur ajouté, et ses outils sont utilisables sans code spécifique.",
                'Human-in-the-loop': "L'IA propose, l'utilisateur lit les paramètres exacts et décide.",
                'Dart': "La boucle d'agent et le streaming des trois fournisseurs sont écrits directement en Dart.",
                'Flutter': "Une seule base Dart pour toute l'app, avec la maîtrise du rendu qu'il me fallait pour les effets de verre et les animations.",
                'OAuth': "Pour les serveurs protégés, l'utilisateur se connecte dans son navigateur : l'app ne voit jamais son mot de passe.",
                'Riverpod': "Il me sert d'état et d'injection de dépendances : je remplace un service par un faux dans les tests sans toucher aux écrans.",
                'Drift': "Du SQLite typé avec des migrations contrôlées : les conversations restent sur le téléphone."
            },
            githubUrl: 'https://github.com/m6tm/hubwren',
            gallery: [
                { type: 'image', src: '/projects/hubwren/accueil.jpg' },
                { type: 'image', src: '/projects/hubwren/premiers_pas.jpg' },
                { type: 'image', src: '/projects/hubwren/conversation.jpg' },
                { type: 'image', src: '/projects/hubwren/accord.jpg' },
                { type: 'image', src: '/projects/hubwren/serveurs.jpg' },
                { type: 'image', src: '/projects/hubwren/journal.jpg' },
                { type: 'image', src: '/projects/hubwren/reglages_clair.jpg' }
            ],
            features: [
                "Conversations avec Claude, OpenAI ou Gemini, avec sa propre clé",
                "Connexion à des serveurs MCP distants, y compris protégés par OAuth",
                "Accord demandé avant chaque outil, avec les paramètres exacts à l'écran",
                "Règles par outil (toujours autoriser, bloquer) et journal des actions",
                "Signalement des valeurs recopiées d'un résultat, contre les consignes cachées",
                "Verrouillage de l'app par empreinte, visage ou code du téléphone"
            ],
            longDescription: "Hubwren est un client MCP pour téléphone. On y ajoute sa propre clé d'IA et l'adresse de ses serveurs MCP (notes, agenda, code), puis on discute : l'IA peut demander à utiliser un outil, et l'app affiche les paramètres exacts avant de demander l'accord. L'application n'a ni compte ni serveur intermédiaire : les clés sont dans le coffre sécurisé du téléphone, et les échanges vont directement vers le fournisseur d'IA et les serveurs choisis. Elle est écrite en Flutter, avec une interface en verre dépoli, en clair et en sombre, en français et en anglais. Le code est open source, sous licence Apache 2.0. La version 0.2.0 est une première version pour Android, et le produit est toujours en développement.",
            stackDetails: [
                {
                    category: "Application Mobile",
                    items: [
                        "Flutter et Dart : interface animée, en thème clair et sombre",
                        "Riverpod et GoRouter : gestion d'état et navigation",
                        "Drift (SQLite) : conversations, règles et journal gardés sur le téléphone"
                    ]
                },
                {
                    category: "IA & Protocole MCP",
                    items: [
                        "MCP : découverte et appel des outils, ressources et prompts des serveurs",
                        "Claude, OpenAI et Gemini : un adaptateur par fournisseur, réponses en continu",
                        "OAuth avec PKCE : connexion aux serveurs protégés"
                    ]
                },
                {
                    category: "Sécurité & Qualité",
                    items: [
                        "Coffre du téléphone : clés chiffrées, jamais dans la base ni dans les journaux",
                        "Serveur piégé : un test vérifie qu'une consigne cachée ne déclenche aucun outil sans accord",
                        "GitHub Actions : tests et parcours complets joués sur un émulateur Android"
                    ]
                }
            ],
            downloadUrl: 'https://github.com/m6tm/hubwren/releases/latest',
            downloadSize: '47,8 Mo'
        },
        {
            id: 'k-sport',
            title: 'K-Sport Agency',
            description: "Agence de management sportif spécialisée dans l'accompagnement d'athlètes de haut niveau (football, basketball et plus). Gestion de carrière, négociation et développement d'image.",
            image: '/projects/k-sportagency.png',
            tags: ['TypeScript', 'SvelteKit', 'Prisma', 'PostgreSQL', 'Supabase'],
            tagJustifications: {
                'TypeScript': "Le même langage du formulaire public jusqu'à la base de données.",
                'SvelteKit': "Je voulais un site premium et très rapide : le rendu serveur et les transitions fluides font le job.",
                'Prisma': "Il lit et écrit les données du tableau de bord, derrière des interfaces que je peux remplacer.",
                'PostgreSQL': "Candidatures, contacts, actualités et galeries y sont rangés.",
                'Supabase': "Je lui confie la connexion à l'espace d'administration et le stockage des fichiers."
            },
            features: [
                "Management de carrière global et stratégique",
                "Recherche et négociation de contrats professionnels",
                "Gestion de l'image et communication médiatique",
                "Conseil stratégique et accompagnement personnalisé"
            ],
            longDescription: "K-Sport est une agence de management sportif dédiée à l'accompagnement, au développement et à la valorisation de la carrière des athlètes, avec une vision moderne, stratégique et humaine du sportif professionnel. Fondée avec l'ambition de révéler et de structurer les talents, K-Sport intervient comme un partenaire de confiance auprès des athlètes, de leurs familles et des clubs.",
            stackDetails: [
                {
                    category: "Mission & Vision",
                    items: [
                        "Optimisation de la progression sportive de l'athlète",
                        "Sécurisation et orientation des choix de carrière",
                        "Développement de la visibilité et de l'image de marque",
                        "Facilitation d'opportunités avec les clubs internationaux"
                    ]
                },
                {
                    category: "Expertise métier",
                    items: [
                        "Management de carrière : Gestion globale du terrain aux choix stratégiques",
                        "Négociation : Recherche active de clubs et contrats avec agents agréés",
                        "Image & Com : Développement de la visibilité médiatique et digitale",
                        "Conseil : Accompagnement personnalisé à chaque étape du parcours"
                    ]
                }
            ],
        },
        {
            id: 'meetly',
            title: 'Meetly - AI Meeting Hub',
            description: "Plateforme de visioconférence assistée par IA : réunions instantanées ou planifiées, salles LiveKit avec enregistrement S3, transcription Gemini AI, résumés intelligents, gestion d'équipes et analytics.",
            image: '/projects/meetly-ai.png',
            tags: ['Next.js', 'Supabase', 'LiveKit', 'Gemini AI', 'Inngest', 'AWS S3'],
            tagJustifications: {
                'Next.js': "J'ai aimé garder une seule base de code : l'app et ses API routes vivent ensemble, ça simplifie tout.",
                'Supabase': "Je m'appuie dessus pour l'auth OAuth, la 2FA et PostgreSQL : réunions, équipes et enregistrements y trouvent leur place.",
                'LiveKit': "J'ai choisi du WebRTC open source et auto-hébergeable : pas de dépendance à un service de visio propriétaire.",
                'Gemini AI': "Je l'utilise pour transcrire et résumer les réunions automatiquement, directement via l'API Gemini.",
                'Inngest': "Ça orchestre mon pipeline transcription puis résumé en asynchrone, sans que je gère les pannes à la main.",
                'AWS S3': "J'y stocke les enregistrements : durable, économique, et les URLs pré-signées sécurisent l'accès."
            },
            demoUrl: 'https://meetly-six.vercel.app/',
            githubUrl: 'https://github.com/m6tm/meetly',
            hidden: true
        },
        {
            id: 'medin-plus',
            title: 'Medin Plus - Reseau Medical',
            description: 'Application web de reseau social pour medecins avec partage de cas cliniques et collaboration professionnelle. Accès fermé et sécurisé disponible uniquement pour les medecins inscrits.',
            image: '/projects/medin-plus.png',
            tags: ['TypeScript', 'Angular', 'PHP', 'Laravel', 'Supabase'],
            tagJustifications: {
                'Angular': "Pour une application métier complexe, je préfère sa structure typée : ça reste maintenable sur la durée.",
                'Laravel': "Je connais bien son écosystème PHP : mature, avec un ORM expressif, parfait pour l'API.",
                'Supabase': "Les données médicales sont sensibles : auth managée et RLS pour bien isoler chaque médecin."
            },
            demoUrl: 'https://www.medinplus.com/',
            isPrivate: true
        },
        {
            id: 'fluidio',
            title: 'Fluidio Shop',
            description: "Marketplace e-commerce full-stack connectant vendeurs, acheteurs et affiliés : app mobile Flutter, API Flask et boutiques à retrouver sur une carte. Le paiement mobile money (Orange Money, MTN MoMo) est en cours d'intégration.",
            image: '/projects/fluidio/bannier.png',
            tags: ['Docker', 'Inngest', 'Offline-first', 'Python', 'Flutter', 'Flask', 'Redis', 'Soketi', 'PostgreSQL'],
            tagJustifications: {
                'Docker': "Ça me garantit que dev, staging et prod sont identiques, et je déploie en une commande.",
                'Inngest': "Il porte les tâches de fond, comme la création d'une boutique, et relance celles qui échouent.",
                'Offline-first': "Le réseau coupe souvent : les modifications attendent sur le téléphone et repartent toutes seules.",
                'Python': "Tout le backend est en Python, avec SQLAlchemy et 42 migrations de base.",
                'Flutter': "Je ne voulais pas écrire deux apps : une seule base Dart me donne Android et iOS avec des performances natives.",
                'Flask': "Je l'ai choisi léger et modulaire : l'architecture hexagonale me permet de faire grandir l'API proprement.",
                'Redis': "Il garde les derniers événements pour rattraper une déconnexion, et compte les requêtes pour les limiter.",
                'Soketi': "Je l'héberge moi-même : du temps réel compatible Pusher sans payer chaque connexion.",
                'PostgreSQL': "Pour des commandes, commissions et stocks, je veux de l'intégrité : ses contraintes relationnelles me la garantissent."
            },
            gallery: [
                { type: 'video', src: '/projects/fluidio/acheteur.mp4' },
                { type: 'video', src: '/projects/fluidio/affilie.mp4' },
                { type: 'image', src: '/projects/fluidio/acheteur.jpg' },
                { type: 'image', src: '/projects/fluidio/affilie.jpg' },
                { type: 'image', src: '/projects/fluidio/affilie_2.jpg' },
                { type: 'image', src: '/projects/fluidio/vendeur_1.jpg' },
                { type: 'image', src: '/projects/fluidio/vendeur_2.jpg' }
            ],
            features: [
                "Trois espaces utilisateurs (acheteur, vendeur, affilié) avec conversion de profil",
                "Boutiques privées : code boutique, QR code, deep links et thème personnalisable",
                "Parcours de paiement Orange Money et MTN MoMo, en cours d'intégration",
                "Messagerie entre acheteurs et vendeurs, en cours de branchement au temps réel",
                "Espace affilié avec parrainage et demandes de retrait",
                "Localisation des boutiques sur une carte OpenStreetMap"
            ],
            longDescription: "Fluidio Shop est une marketplace multi-acteurs conçue pour le marché camerounais, et plus largement l'Afrique centrale. L'écosystème comprend une app mobile Flutter (espaces acheteur, vendeur et affilié à thèmes dédiés), une API Flask en architecture hexagonale, un service temps réel et une orchestration Docker multi-environnements. Le produit est en développement : le parcours de paiement Orange Money et MTN MoMo et les écrans de messagerie sont dessinés dans l'app, et leur branchement au backend est en cours.",
            stackDetails: [
                {
                    category: "Backend & Infrastructure",
                    items: [
                        "API Flask 3 en architecture hexagonale : JWT, rate limiting, documentation Swagger",
                        "PostgreSQL avec migrations Alembic/SQLAlchemy",
                        "Orchestration Docker multi-environnements (dev, staging, prod)",
                        "Emails transactionnels Resend et jobs d'arrière-plan Inngest"
                    ]
                },
                {
                    category: "Temps réel",
                    items: [
                        "Soketi (serveur WebSocket compatible protocole Pusher), avec Redis pour rejouer les événements manqués",
                        "Firebase Cloud Messaging pour les notifications push",
                        "Accès contrôlé canal par canal, refusé par défaut"
                    ]
                },
                {
                    category: "Application Mobile",
                    items: [
                        "Flutter : BLoC pour la gestion d'état, GoRouter, injection de dépendances GetIt",
                        "Isar : file locale des modifications faites hors-ligne",
                        "Un seul renouvellement de session pour toutes les requêtes en attente quand le jeton expire"
                    ]
                },
                {
                    category: "Géolocalisation & Expérience Utilisateur",
                    items: [
                        "OpenStreetMap (flutter_map, geolocator, geocoding) : cartes interactives sans dépendance propriétaire",
                        "FL Chart : tableaux de bord vendeurs et affiliés",
                        "QR codes (qr_flutter, mobile_scanner) : boutiques et validation rapide",
                        "Multimédia : choix d'images, enregistrement vocal, lecteur vidéo"
                    ]
                }
            ],
            credentials: [
                { role: "Acheteur", email: "acheteur@test.com" },
                { role: "Vendeur", email: "vendeur@test.com" },
                { role: "Affilié", email: "affilie@test.com" }
            ],
            downloadUrl: '/projects/fluidio/fluidio-shop.apk',
            downloadSize: '63.8 Mo'
        },
        {
            id: 'pepites-academy',
            title: 'Pépites Academy',
            description: "Plateforme complète de gestion d'académie de football : site web et back-office (SvelteKit), API REST (Flask), app mobile de terrain (Flutter) avec scan QR des présences, bulletins et SMS — le pôle formation de K-Sport Agency.",
            image: '/projects/pepites-acedemy.png',
            tags: ['Docker', 'Traefik', 'Python', 'Flask', 'SvelteKit', 'TypeScript', 'Flutter', 'PostgreSQL', 'Inngest'],
            tagJustifications: {
                'Docker': "Je reproduis le même backend du dev à la prod : fini les « ça marchait sur ma machine ».",
                'Traefik': "Il reçoit le trafic devant les deux instances de l'API.",
                'Python': "L'API est en Python 3.12, avec plus de 200 fonctions de test.",
                'Flask': "J'ai exposé tous les modules métier en REST, avec Swagger : les autres composants s'y branchent facilement.",
                'SvelteKit': "J'ai réuni le site public et le back-office dans une seule app : rapide, et bien référencée.",
                'TypeScript': "Le site et le back-office sont typés de bout en bout.",
                'Flutter': "Sur le terrain, le réseau n'est pas garanti : j'ai conçu l'app hors-ligne d'abord, les présences se scannent même sans réseau.",
                'PostgreSQL': "Présences et bulletins ne souffrent aucune erreur : j'ai besoin de ses garanties d'intégrité.",
                'Inngest': "Il lance les sauvegardes planifiées, étape par étape, avec reprise en cas d'échec."
            },
            gallery: [
                { type: 'image', src: '/projects/pepites-academy/onboarding-1.png' },
                { type: 'image', src: '/projects/pepites-academy/onboarding-2.png' },
                { type: 'image', src: '/projects/pepites-academy/onboarding-3.png' },
                { type: 'image', src: '/projects/pepites-academy/onboarding-4.png' },
                { type: 'image', src: '/projects/pepites-academy/onboarding-5.png' },
                { type: 'image', src: '/projects/pepites-academy/login.png' },
                { type: 'image', src: '/projects/pepites-academy/dashboard-admin.png' },
                { type: 'image', src: '/projects/pepites-academy/academie-joueurs.png' },
                { type: 'image', src: '/projects/pepites-academy/inscription-academicien.png' },
                { type: 'image', src: '/projects/pepites-academy/inscription-remplie.png' },
                { type: 'image', src: '/projects/pepites-academy/fiche-joueur.png' },
                { type: 'image', src: '/projects/pepites-academy/badge-academicien-qr.png' },
                { type: 'image', src: '/projects/pepites-academy/evaluation-joueur.png' },
                { type: 'image', src: '/projects/pepites-academy/annotation-recapitulatif.png' },
                { type: 'image', src: '/projects/pepites-academy/bulletin-config.png' },
                { type: 'image', src: '/projects/pepites-academy/bulletin-historique.png' },
                { type: 'image', src: '/projects/pepites-academy/bulletin-formation.png' },
                { type: 'image', src: '/projects/pepites-academy/bulletin-pdf.png' },
                { type: 'image', src: '/projects/pepites-academy/seances-admin.png' },
                { type: 'image', src: '/projects/pepites-academy/seance-detail.png' },
                { type: 'image', src: '/projects/pepites-academy/dashboard-encadreur.png' },
                { type: 'image', src: '/projects/pepites-academy/mes-seances-encadreur.png' },
                { type: 'image', src: '/projects/pepites-academy/ajouter-atelier.png' },
                { type: 'image', src: '/projects/pepites-academy/annotations-encadreur.png' },
                { type: 'image', src: '/projects/pepites-academy/communication-sms.png' },
                { type: 'image', src: '/projects/pepites-academy/sms-nouveau.png' },
                { type: 'image', src: '/projects/pepites-academy/sms-destinataires.png' },
                { type: 'image', src: '/projects/pepites-academy/sms-selection.png' },
                { type: 'image', src: '/projects/pepites-academy/sms-filtres.png' },
                { type: 'image', src: '/projects/pepites-academy/sms-confirmation.png' },
                { type: 'image', src: '/projects/pepites-academy/parametres.png' },
                { type: 'image', src: '/projects/pepites-academy/gestion-roles.png' },
                { type: 'image', src: '/projects/pepites-academy/referentiels.png' },
                { type: 'image', src: '/projects/pepites-academy/referentiel-postes.png' },
                { type: 'image', src: '/projects/pepites-academy/securite.png' }
            ],
            demoUrl: 'https://pepitesacademy.com',
            features: [
                "Back-office complet : académiciens, encadreurs, séances, présences, bulletins",
                "Scan QR des entrées et sorties au stade",
                "App mobile de terrain : annotations, ateliers, bulletins PDF avec graphiques radar",
                "Module SMS (passerelle NEXAH) avec import CSV/Excel et envois groupés",
                "Notifications push Firebase et emails transactionnels (Resend)",
                "Mode hors-ligne avec synchronisation dans l'app mobile"
            ],
            longDescription: "Pépites Academy est passée d'un site vitrine à une plateforme complète de gestion d'académie en trois composants : un site web SvelteKit avec back-office (académiciens, séances, présences, bulletins, candidatures, SMS), une API REST Flask documentée Swagger et une app mobile Flutter dédiée au terrain (scan QR des présences, annotations, bulletins PDF). Un microservice temps réel NestJS/Socket.io est écrit et reste à brancher aux autres composants.",
            stackDetails: [
                {
                    category: "Site Web & Back-office",
                    items: [
                        "SvelteKit 2 / Svelte 5, Tailwind CSS 4, éditeur riche TipTap",
                        "Dexie (IndexedDB) : garde la clé qui chiffre les jetons de session",
                        "Scan QR web (html5-qrcode), imports/exports Excel (xlsx)",
                        "Déploiement Vercel"
                    ]
                },
                {
                    category: "API REST",
                    items: [
                        "Flask 3, SQLAlchemy, PostgreSQL/Supabase, authentification JWT",
                        "Documentation Swagger (Flasgger) et rate limiting",
                        "Backend de stockage interchangeable (SQLite, PostgreSQL, MySQL, MongoDB)",
                        "SMS via passerelle NEXAH, emails transactionnels Resend"
                    ]
                },
                {
                    category: "Application Mobile",
                    items: [
                        "Flutter : scan QR (mobile_scanner), base locale sqflite, synchro résiliente",
                        "Firebase Messaging pour les notifications push, authentification biométrique",
                        "Bulletins PDF avec graphiques radar (fl_chart, pdf, printing)"
                    ]
                },
                {
                    category: "Temps réel",
                    items: [
                        "Microservice NestJS 11 avec gateways Socket.io, pas encore branché aux autres composants",
                        "Redis Streams pour rejouer les événements manqués"
                    ]
                }
            ],
        },
        {
            id: 'poweralert',
            title: 'PowerAlert - Desktop Battery Monitoring',
            description: "Solution desktop moderne et performante pour surveiller la batterie de votre ordinateur : alertes intelligentes aux seuils configurables, dashboard de santé (cycles, usure, température, consommation) et historique analytique. Conçue avec Tauri et Rust.",
            image: '/projects/poweralert/poweralert.jpeg',
            gallery: [
                { type: 'image', src: '/projects/poweralert/dashboard.png' },
                { type: 'image', src: '/projects/poweralert/notification.png' },
                { type: 'image', src: '/projects/poweralert/tray.png' }
            ],
            tags: ['Rust', 'Tauri', 'Tokio', 'TypeScript', 'Astro'],
            tagJustifications: {
                'Rust': "Pour accéder à la batterie en bas niveau, je voulais de la fiabilité : pas de fuite mémoire, pas de crash.",
                'Tauri': "Je voulais une app de 2 Mo, pas un Chromium embarqué : le webview du système suffisait largement.",
                'Tokio': "La surveillance tourne en asynchrone, sans bloquer l'interface.",
                'TypeScript': "Ça me sécurise les échanges entre l'interface et les commandes Rust via les IPC de Tauri.",
                'Astro': "C'est une app qui vit en tâche de fond : je lui ai fait une interface quasi sans JavaScript, discrète et rapide."
            },
            isPrivate: true,
            featured: false,
            features: [
                "Surveillance précise et temps réel du niveau de batterie",
                "Alertes intelligentes pour les seuils critiques et de fin de charge",
                "Dashboard de santé de la batterie : cycles, usure, température et consommation en watts",
                "Historique analytique de la batterie avec persistance locale",
                "Option de lancement automatique au démarrage système (Windows)",
                "Accès rapide via une icône dédiée dans la barre des tâches (Systray)",
                "Architecture hexagonale robuste et hautement testable"
            ],
            longDescription: "PowerAlert est une application desktop premium conçue pour maximiser l'autonomie et la durée de vie de votre batterie. En combinant la puissance de Rust pour les accès système bas niveau et la flexibilité d'Astro pour l'interface utilisateur, elle offre une expérience utilisateur fluide et moderne. Son architecture, basée sur les principes de la Clean Architecture, garantit une maintenance simplifiée et une robustesse à toute épreuve.",
            stackDetails: [
                {
                    category: "Architecture Logicielle",
                    items: [
                        "Clean Architecture (Hexagonale) : Séparation stricte du domaine, de l'application et de l'infrastructure.",
                        "Ports & Adaptateurs : Découplage total des services externes et de l'interface utilisateur.",
                        "Inversion de Dépendances : Favorise la testabilité et l'évolution modulaire du système."
                    ]
                },
                {
                    category: "Stack de Développement",
                    items: [
                        "Tauri 2.10 & Rust : moteur backend léger, sécurisé et performant (crates battery, tokio).",
                        "Astro 6 : framework moderne pour une UI ultra-rapide et responsive.",
                        "TypeScript : typage fort et meilleure fiabilité du code frontend.",
                        "Pnpm : gestionnaire de paquets optimisé pour la rapidité."
                    ]
                }
            ],
            downloadUrl: '/projects/poweralert/PowerAlert_1.2.0_x64-setup.exe',
            downloadSize: '2.1 Mo'
        },
    ];

    async findAll(): Promise<Project[]> {
        return this.projects.filter(p => !p.hidden);
    }

}
