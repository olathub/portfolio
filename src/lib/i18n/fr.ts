/**
 * Dictionnaire français — source de vérité de la forme du dictionnaire.
 * `Dictionary = typeof fr` : le fichier anglais doit implémenter exactement
 * la même structure (vérifié par TypeScript à la compilation).
 * Règles éditoriales : aucun '&', aucun sigle 'R&D', formulations fluides et synchronisées avec le CV.
 */
import type { Locale } from "./types";

export interface ExperienceLink {
  label: string;
  url: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  icon: "briefcase" | "trophy" | "community" | "users";
  points: string[];
  technologies: string[];
  links?: ExperienceLink[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  note: string;
  description?: string;
}

export interface ProjectBranchHighlight {
  name: string;
  summary: string;
  url?: string;
}

export interface ProjectDetails {
  role: string;
  problem: string;
  architecture: string[];
  keyPoints: string[];
  privacyNote?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  period: string;
  status: "ongoing" | "completed";
  category: string;
  context: string;
  contributionType: "solo" | "lead" | "research" | "team";
  contributionLabel: string;
  visibility: "public" | "private";
  technologies: string[];
  highlight?: string;
  image: string;
  repoUrl?: string;
  teamRepoUrl?: string;
  demoUrl?: string;
  branchHighlights?: ProjectBranchHighlight[];
  details: ProjectDetails;
}

export const fr = {
  locale: "fr" as Locale,
  htmlLang: "fr",
  /** Nom affiché dans le sélecteur de langue. */
  label: "Français",
  other: "English",

  meta: {
    title: "Jean-Arthur ALAPINI — IA et Ingénierie Logicielle",
    description:
      "Portfolio de Jean-Arthur ALAPINI : conception de solutions d'intelligence artificielle de bout en bout, de l'exploration scientifique et l'expérimentation de modèles jusqu'au déploiement de services fiables en production.",
    keywords: [
      "Jean-Arthur ALAPINI",
      "Intelligence Artificielle",
      "Machine Learning",
      "Recherche appliquée",
      "NLP",
      "Vision par ordinateur",
      "FastAPI",
      "Bénin",
      "portfolio",
      "CV",
    ],
    ogTitle: "Jean-Arthur ALAPINI — IA et Ingénierie Logicielle",
    ogDescription:
      "Intelligence Artificielle, recherche appliquée et ingénierie logicielle de bout en bout — de l'exploration scientifique à la mise en production.",
  },

  a11y: {
    themeToggle: "Basculer entre mode clair et mode sombre",
    themeToggleTitle: "Changer de thème",
    langToggle: "Changer de langue du site",
    mainNav: "Navigation principale",
    footerNav: "Navigation pied de page",
    backHome: "Revenir à l'accueil",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    backToTop: "Retour en haut de page",
    scrollToAbout: "Défiler vers la section À propos",
    copyEmail: "Copier l'adresse e-mail",
    heroSection: "Introduction",
  },

  /** Bouton CV de la barre de navigation. */
  cvMenu: {
    trigger: "CV",
    aria: "Télécharger le CV dans la langue de votre choix",
    fr: "Version française PDF",
    en: "English version PDF",
  },

  nav: [
    { href: "#accueil", label: "Accueil" },
    { href: "#a-propos", label: "À propos" },
    { href: "#experience", label: "Expérience" },
    { href: "#projets", label: "Projets" },
    { href: "#competences", label: "Compétences" },
    { href: "#formation", label: "Formation" },
    { href: "#contact", label: "Contact" },
  ],

  identity: {
    title: "Intelligence Artificielle et Recherche Appliquée",
    location: "Abomey-Calavi, Bénin",
  },

  profile: {
    short:
      "À la croisée de la recherche appliquée et de l'ingénierie logicielle, je conçois des solutions d'intelligence artificielle de bout en bout.",
    long: "À la croisée de la recherche appliquée et de l'ingénierie logicielle, je conçois des solutions d'intelligence artificielle de bout en bout, de l'exploration scientifique et l'expérimentation de modèles jusqu'au déploiement de services fiables en production. Ma démarche allie rigueur méthodologique, évaluation reproductible et maîtrise des architectures logicielles modernes.",
  },

  hero: {
    greeting: "Hello, je suis",
    roles: [
      "Étudiant en Intelligence Artificielle",
      "Ingénieur Machine Learning et Recherche Appliquée",
      "Conception de systèmes IA de bout en bout",
      "Exploration scientifique, Data et Production",
    ],
    introPre: " De l'exploration scientifique et la ",
    introHighlight: "recherche appliquée",
    introPost:
      " jusqu'au déploiement de services fiables en production, avec rigueur méthodologique et architectures modernes.",
    ctaProjects: "Découvrir mes projets",
    ctaCv: "Télécharger le CV",
    ctaCvTitle: "Le CV est proposé en français et en anglais dans le menu CV",
    badges: {
      ml: "Recherche et ML",
      vision: "Systèmes IA en prod",
      data: "NLP et Vision",
    },
    codeTitle: "kyc_service.py — FastAPI · OpenCV",
    code: [
      { text: "from fastapi import FastAPI", cls: "text-keyword" },
      { text: "import cv2", cls: "text-keyword" },
      { text: "", cls: "" },
      { text: 'app = FastAPI(title="KYC Service")', cls: "text-plain" },
      { text: "", cls: "" },
      { text: '@app.post("/verify")', cls: "text-decorator" },
      { text: "async def verify_identity(image: UploadFile):", cls: "text-plain" },
      { text: "    frame = preprocess(await image.read())", cls: "text-fn" },
      { text: "    if not quality_check(frame):        # netteté, luminosité", cls: "text-comment" },
      { text: '        return {"status": "retry"}', cls: "text-str" },
      { text: "    spoof = anti_spoofing(frame)        # détection d'usurpation", cls: "text-comment" },
      { text: '    return {"identity": spoof is False}', cls: "text-str" },
    ],
    socials: {
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
      phone: "Téléphone",
    },
  },

  about: {
    aria: "À propos",
    eyebrow: "À propos",
    title: { pre: "Entre ", gradient: "recherche appliquée", post: " et ingénierie de production" },
    facts: [
      {
        key: "education" as const,
        label: "Formation",
        value: "Licence en Intelligence Artificielle",
        sub: "Université d'Abomey-Calavi · Novembre 2023 – En cours",
      },
      {
        key: "location" as const,
        label: "Basé à",
        value: "Abomey-Calavi, Bénin",
        sub: "Ouvert aux collaborations scientifiques et à distance",
      },
      {
        key: "languages" as const,
        label: "Langues",
        value: "Français et Anglais niveau A2",
        sub: "Français langue maternelle",
      },
      {
        key: "focus" as const,
        label: "Approche",
        value: "Recherche appliquée et Production",
        sub: "De l'expérimentation scientifique au service déployé",
      },
    ],
    stats: [
      { value: 8, label: "Projets et hackathons" },
      { value: 3, label: "Expérience et événements" },
      { value: 5, label: "Certifications validées" },
      { value: 4, label: "Domaines de compétences" },
    ],
  },

  experience: {
    aria: "Expérience professionnelle et événements",
    eyebrow: "Expérience et Événements",
    title: { pre: "Du terrain à la ", gradient: "production", post: "" },
    description:
      "Stage en entreprise, ateliers scientifiques, hackathons IA et conférences communautaires : des systèmes conçus et confrontés aux enjeux réels.",
    items: [
      {
        role: "Participant — DevFest Abomey-Calavi",
        company: "Google Developer Groups · GDG",
        period: "Décembre 2026",
        location: "Abomey-Calavi, Bénin",
        icon: "community",
        points: [
          "Participation aux conférences et sessions de veille technologique autour du développement web et mobile, du cloud, de l'intelligence artificielle et des bonnes pratiques logicielles.",
          "Échanges techniques et partages d'expérience avec la communauté des développeurs locaux.",
        ],
        technologies: ["Veille IA", "Cloud", "Web et Mobile", "Bonnes pratiques", "Communauté GDG"],
      },
      {
        role: "Participant et Développeur Hackathon — BWAI 2026",
        company: "Benin Workshop on Artificial Intelligence",
        period: "Novembre 2026",
        location: "IFRI, Abomey-Calavi",
        icon: "trophy",
        points: [
          "Participation à la 6e édition du workshop scientifique et au hackathon consacré à l'intelligence artificielle appliquée aux problématiques des entreprises béninoises.",
          "Conception en équipe d'un assistant IA de facturation automatisée depuis WhatsApp : responsabilité du Bloc IA sur la branche feat/bloc-ia puis poursuite personnelle avec le produit KauriFact IA.",
        ],
        technologies: ["Python", "DistilCamemBERT", "CRF", "FastAPI", "Streamlit", "pytest"],
        links: [
          { label: "KauriFact IA", url: "https://github.com/olathub/kaurifact-ia" },
          { label: "Dépôt d'équipe BWAI", url: "https://github.com/benitos-ui/hackathon_bwai_2026" },
        ],
      },
      {
        role: "Stagiaire en Développement et Intelligence Artificielle",
        company: "Technology Forever Group",
        period: "Juin 2026 – Septembre 2026",
        location: "Togoudo, Bénin",
        icon: "briefcase",
        points: [
          "Conception et développement d'un microservice KYC de vérification faciale en temps réel avec FastAPI, OpenCV et face-api.js.",
          "Implémentation des contrôles de qualité d'image et de détection d'usurpation d'identité anti-spoofing pour fiabiliser la validation biométrique.",
        ],
        technologies: ["FastAPI", "OpenCV", "face-api.js", "Python", "JavaScript"],
        links: [
          { label: "Code du module KYC", url: "https://github.com/olathub/kyc-verification" },
        ],
      },
    ] as ExperienceItem[],
  },

  projects: {
    aria: "Projets et hackathons",
    eyebrow: "Projets et Hackathons",
    title: { pre: "Ce que je ", gradient: "construis", post: "" },
    description:
      "Classés par degré d'implication : mes projets personnels et dépôts open source en tête, suivis de mes travaux de recherche et projets d'équipe. Clique sur chaque carte pour explorer l'architecture détaillée.",
    statusLabels: { ongoing: "En cours", completed: "Terminé" },
    visibilityLabels: {
      public: "GitHub public",
      private: "Code privé · Équipe",
    },
    cardActions: {
      viewCaseStudy: "Voir l'étude de cas",
      github: "GitHub",
      teamRepo: "Dépôt équipe",
      demo: "Démo",
    },
    modal: {
      roleTitle: "Mon rôle et contribution",
      problemTitle: "Contexte et défi technique",
      architectureTitle: "Architecture et flux de fonctionnement",
      highlightsTitle: "Réalisations et résultats clés",
      branchesTitle: "Branches et améliorations GitHub",
      stackTitle: "Stack technique",
      openGithub: "Voir sur GitHub",
      openTeamRepo: "Dépôt d'équipe BWAI",
      openDemo: "Ouvrir la démo",
      requestWalkthrough: "Échanger sur ce projet",
      privateBadge: "Étude de cas · Dépôt non public",
      close: "Fermer",
    },
    imageAltPrefix: "Illustration du projet",
    items: [
      {
        id: "kaurifact-ia",
        title: "KauriFact IA",
        tagline: "Assistant intelligent de facturation WhatsApp · Produit personnel",
        description:
          "Reprise et refonte personnelle complète après le hackathon BWAI 2026 pour transformer le prototype d'équipe en un produit complet : identité visuelle, factures Standard Bénin avec Code QR d'intégrité, journal d'audit SHA-256 et 153 tests pytest validés.",
        period: "Novembre 2026",
        status: "completed",
        category: "Produit IA et NLP",
        context: "Projet personnel",
        contributionType: "solo",
        contributionLabel: "Projet personnel",
        visibility: "public",
        technologies: [
          "Python",
          "FastAPI",
          "Streamlit",
          "SQLite",
          "ReportLab",
          "DistilCamemBERT",
          "CRF",
          "pytest",
        ],
        highlight: "153 tests pytest",
        image: "/images/projects/kaurifact-ia.svg",
        repoUrl: "https://github.com/olathub/kaurifact-ia",
        teamRepoUrl: "https://github.com/benitos-ui/hackathon_bwai_2026",
        branchHighlights: [
          {
            name: "olathub/kaurifact-ia · main",
            summary:
              "Création de l'identité produit KauriFact IA et du logo SVG, refonte complète de l'interface Streamlit, génération de factures Standard Bénin avec arrêté en toutes lettres et Code QR d'intégrité, et validation multi-plateforme de 153 tests pytest.",
            url: "https://github.com/olathub/kaurifact-ia",
          },
          {
            name: "docs/readme-ui-showcase · PR #2 fusionnée",
            summary:
              "Documentation complète d'architecture et d'installation, sécurisation du .gitignore, refonte de l'interface sans logique métier côté UI et export PDF et Word en mémoire.",
            url: "https://github.com/benitos-ui/hackathon_bwai_2026/pull/2",
          },
        ],
        details: {
          role: "Porteur unique de la reprise produit post-hackathon : conception de la marque, refonte UX, gabarit de facturation béninois avec Code QR et fiabilisation complète de la suite de tests.",
          problem:
            "Faire évoluer un prototype de hackathon vers un outil autonome, clair et fiable pour les commerces vendant sur WhatsApp au Bénin, tout en conservant la séparation stricte entre extraction IA, calcul déterministe et validation humaine.",
          architecture: [
            "Import de fil WhatsApp ou simulateur local",
            "Extraction NER calibrée et garde-fous anti-hallucination",
            "Moteur de calcul déterministe en entiers FCFA et détection d'anomalies",
            "Validation transactionnelle quatre yeux et journal d'audit SHA-256",
            "Facture Proforma et Facture Standard Bénin avec Code QR et export Word",
          ],
          keyPoints: [
            "Principe architectural strict : l'IA extrait, les règles calculent, l'humain décide.",
            "Génération PDF Standard Bénin incluant montant TTC en toutes lettres et Code QR d'intégrité.",
            "Suite automatisée complète de 153 tests pytest verts sur Windows et Linux.",
          ],
        },
      },
      {
        id: "kyc-verification",
        title: "Module KYC — Vérification faciale et Anti-spoofing",
        tagline: "Microservice biométrique temps réel · FastAPI, OpenCV et face-api.js",
        description:
          "Service complet de capture et validation de photo d'identité : contrôles de qualité en temps réel côté navigateur, vérification de vie active par rotation de tête et sourire, validation serveur OpenCV et relais webhook.",
        period: "2026",
        status: "completed",
        category: "Vision par ordinateur",
        context: "Stage Technology Forever Group",
        contributionType: "solo",
        contributionLabel: "Projet individuel",
        visibility: "public",
        technologies: ["FastAPI", "OpenCV", "Python", "JavaScript", "face-api.js", "HTML", "CSS"],
        highlight: "FastAPI · OpenCV",
        image: "/images/projects/kyc-verification.svg",
        repoUrl: "https://github.com/olathub/kyc-verification",
        details: {
          role: "Conception et développement complet du microservice backend FastAPI et de l'interface statique de capture biométrique, ainsi que du guide d'intégration en production.",
          problem:
            "Automatiser la capture de photos d'identité conformes en éliminant les images floues, mal éclairées ou les tentatives d'usurpation par photo ou écran.",
          architecture: [
            "Capture webcam navigateur via face-api.js",
            "Contrôle qualité temps réel : fond, lumière, cadrage, netteté et regard",
            "Vérification de vie anti-spoofing : rotation de tête puis sourire",
            "Décompte 4 secondes anti-mouvement et confirmation explicite",
            "Validation serveur OpenCV, optimisation JPEG et relais webhook",
          ],
          keyPoints: [
            "Architecture découplée facilement intégrable dans une application web ou une WebView mobile.",
            "Double validation combinant guidage temps réel côté client et contrôle final OpenCV côté serveur.",
            "Tolérance aux pannes avec journalisation serveur lorsque le système principal est indisponible.",
          ],
        },
      },
      {
        id: "bwai-2026-team",
        title: "Assistant IA de facturation automatisée",
        tagline: "Hackathon BWAI 2026 à l'IFRI · Responsable du Bloc IA",
        description:
          "Conception en équipe d'un prototype de facturation automatisée depuis des conversations WhatsApp lors du Benin Workshop on Artificial Intelligence à l'IFRI. Responsable du Bloc IA complet sur la branche feat/bloc-ia.",
        period: "Novembre 2026",
        status: "completed",
        category: "NLP et Hackathon IA",
        context: "Hackathon BWAI 2026 · Équipe",
        contributionType: "lead",
        contributionLabel: "Lead Bloc IA · Équipe",
        visibility: "public",
        technologies: ["Python", "DistilCamemBERT", "CRF", "rapidfuzz", "NLP", "pytest"],
        highlight: "Branche feat/bloc-ia",
        image: "/images/projects/kaurifact-ia.svg",
        repoUrl: "https://github.com/benitos-ui/hackathon_bwai_2026/tree/feat/bloc-ia",
        teamRepoUrl: "https://github.com/benitos-ui/hackathon_bwai_2026",
        branchHighlights: [
          {
            name: "feat/bloc-ia",
            summary:
              "Développement complet du Bloc IA : parseur WhatsApp, extraction d'entités nommées par modèles DistilCamemBERT et CRF calibrés, garde-fous anti-hallucination par offsets stricts, normalisation des articles et évaluation sur corpus synthétique.",
            url: "https://github.com/benitos-ui/hackathon_bwai_2026/tree/feat/bloc-ia",
          },
          {
            name: "docs/readme-ui-showcase · PR #2 fusionnée",
            summary:
              "Amélioration du dépôt collectif : rédaction du README d'architecture, refonte de l'interface Streamlit et ajout de l'export PDF et Word.",
            url: "https://github.com/benitos-ui/hackathon_bwai_2026/pull/2",
          },
        ],
        details: {
          role: "Responsable du Bloc IA au sein de l'équipe BWAI 2026 : conception du pipeline NLP de bout en bout, entraînement et calibration des modèles, tests unitaires IA et documentation.",
          problem:
            "Structurer automatiquement des commandes négociées en langage naturel sur WhatsApp tout en gérant les variantes produits, les refus partiels et l'absence de GPU en environnement local.",
          architecture: [
            "Parseur de conversations WhatsApp et typologie des messages",
            "Extraction NER calibrée DistilCamemBERT avec repli CRF puis règles",
            "Garde-fous anti-hallucination vérifiant chaque offset dans le texte source",
            "Normalisation des quantités et rapprochement flou sur le catalogue via rapidfuzz",
            "Protocole d'évaluation reproductible et suite de tests dédiée",
          ],
          keyPoints: [
            "Architecture à trois niveaux de repli garantissant un fonctionnement fluide même sans poids neuronaux lourds.",
            "Garde-fous stricts empêchant toute génération d'information absente de la conversation.",
            "Socle IA repris ensuite tel quel dans l'évolution produit KauriFact IA.",
          ],
        },
      },
      {
        id: "fon-nlp",
        title: "Traduction automatique du fon vers le français",
        tagline: "Recherche appliquée en NLP sur une langue à faibles ressources du Bénin",
        description:
          "Conception d'un système de traduction automatique neuronale pour le fon vers le français : préparation du corpus bilingue, traitement des tons et diacritiques, et entraînement de modèles neuronaux.",
        period: "Octobre 2026",
        status: "completed",
        category: "Recherche NLP",
        context: "Projet de recherche et académique",
        contributionType: "research",
        contributionLabel: "Recherche et Académique",
        visibility: "private",
        technologies: ["NLP", "Python", "Deep Learning", "Prétraitement corpus"],
        image: "/images/projects/fon-nlp-v2.jpg",
        details: {
          role: "Conception expérimentale, préparation du corpus linguistique, traitement des diacritiques et entraînement des modèles neuronaux.",
          problem:
            "Le fon est largement parlé au Bénin mais demeure peu couvert par les grands modèles de langue, avec des enjeux spécifiques de rareté de corpus parallèles et de préservation des marques tonales.",
          architecture: [
            "Collecte et nettoyage de phrases parallèles fon et français",
            "Normalisation Unicode et préservation des tons et diacritiques",
            "Tokenisation sous-mots adaptée aux faibles ressources",
            "Entraînement et ajustement de modèles neuronaux séquentiels",
            "Évaluation automatique et analyse qualitative des erreurs",
          ],
          keyPoints: [
            "Démarche scientifique structurée autour de la qualité des données linguistiques et de l'évaluation itérative.",
            "Contribution à l'inclusion numérique des langues locales béninoises par le traitement automatique du langage.",
          ],
          privacyNote:
            "Projet académique et de recherche : le code et les expérimentations sont conservés dans un espace académique privé.",
        },
      },
      {
        id: "ml-lib",
        title: "Bibliothèque de Machine Learning codée de zéro",
        tagline: "Implémentation des algorithmes fondamentaux sans boîte noire",
        description:
          "Implémentation en équipe d'une bibliothèque d'apprentissage automatique en Python pur sans bibliothèques externes haut niveau : développement complet du module SVM, 20 tests unitaires pytest et notebooks pédagogiques.",
        period: "2026",
        status: "completed",
        category: "Ingénierie ML",
        context: "Projet d'équipe",
        contributionType: "team",
        contributionLabel: "Projet d'équipe · Module SVM",
        visibility: "private",
        technologies: ["Python", "NumPy", "SVM", "pytest", "Jupyter Notebooks"],
        highlight: "20 tests unitaires",
        image: "/images/projects/ml-lib.jpg",
        details: {
          role: "Développement complet du module Support Vector Machine, rédaction de 20 tests unitaires pytest et création de notebooks pédagogiques.",
          problem:
            "Maîtriser les fondements mathématiques, l'optimisation et la stabilité numérique des algorithmes d'apprentissage automatique en concevant une bibliothèque modulaire inspirée des standards professionnels.",
          architecture: [
            "Interface unifiée d'estimateurs fit, predict et score",
            "Formulation mathématique et optimisation du classifieur SVM",
            "Validation automatisée par 20 tests unitaires pytest",
            "Notebooks explicatifs sur les marges et frontières de décision",
          ],
          keyPoints: [
            "Module SVM complet développé sans recours aux implémentations prêtes à l'emploi.",
            "Couverture par 20 tests unitaires garantissant la justesse numérique et les cas limites.",
          ],
          privacyNote:
            "Dépôt académique collectif non hébergé sur mon profil GitHub personnel. Présentation détaillée disponible sur demande.",
        },
      },
      {
        id: "data-tour",
        title: "Data-Tour ML",
        tagline: "Modélisation prédictive sur séries temporelles déséquilibrées",
        description:
          "Développement en équipe d'un pipeline de Machine Learning sur séries temporelles avec LightGBM, validation croisée temporelle anti-fuite de données et optimisation atteignant un score PR-AUC de 0,40.",
        period: "2026",
        status: "completed",
        category: "Machine Learning",
        context: "Projet d'équipe",
        contributionType: "team",
        contributionLabel: "Projet d'équipe",
        visibility: "private",
        technologies: ["LightGBM", "Python", "Pandas", "Validation croisée", "Séries temporelles"],
        highlight: "PR-AUC 0,40",
        image: "/images/projects/data-tour-ml.jpg",
        details: {
          role: "Contribution au pipeline LightGBM, à la stratégie de validation croisée temporelle et à l'optimisation ciblée sur la métrique PR-AUC.",
          problem:
            "Prédire des événements rares dans des séries temporelles tout en évitant toute fuite de données liée à un découpage aléatoire classique.",
          architecture: [
            "Exploration et nettoyage des séries temporelles",
            "Création de variables chronologiques et fenêtres glissantes",
            "Validation croisée temporelle stricte sans fuite de données",
            "Entraînement et réglage LightGBM orienté PR-AUC",
            "Évaluation finale à 0,40 PR-AUC et analyse des variables",
          ],
          keyPoints: [
            "Protocole temporel rigoureux reflétant les conditions réelles de prédiction en production.",
            "Score PR-AUC de 0,40 atteint sur des données fortement déséquilibrées.",
          ],
          privacyNote:
            "Projet de compétition en équipe dont le dépôt n'est pas public sur mon profil GitHub.",
        },
      },
      {
        id: "tontinechain",
        title: "TontineChain",
        tagline: "Application décentralisée de tontine · MIABE Hackathon 2026",
        description:
          "Développement en équipe d'une application mobile décentralisée sur la blockchain Polygon pour sécuriser et rendre transparente la gestion des tontines béninoises via des contrats intelligents.",
        period: "2026",
        status: "completed",
        category: "Blockchain et FinTech",
        context: "MIABE Hackathon 2026",
        contributionType: "team",
        contributionLabel: "Projet d'équipe",
        visibility: "private",
        technologies: ["Blockchain", "Polygon", "Smart Contracts", "DApp", "FinTech"],
        image: "/images/projects/tontinechain.jpg",
        details: {
          role: "Développement en équipe lors du MIABE Hackathon 2026 : conception FinTech, logique applicative et intégration de l'application décentralisée.",
          problem:
            "Les tontines traditionnelles reposent sur la confiance informelle et manquent parfois de traçabilité. TontineChain automatise les règles de cycle et sécurise les cotisations.",
          architecture: [
            "Interface mobile de création et suivi des groupes de tontine",
            "Contrats intelligents sur Polygon gérant cotisations et tours",
            "Traçabilité immuable des paiements sur la blockchain",
            "Tableau de suivi transparent pour chaque membre",
          ],
          keyPoints: [
            "Application concrète de la blockchain à un mécanisme d'épargne ancré au Bénin.",
            "Prototype fonctionnel conçu et présenté durant le MIABE Hackathon 2026.",
          ],
          privacyNote:
            "Prototype de hackathon hébergé sur un dépôt d'équipe privé.",
        },
      },
      {
        id: "tutoriels-ia",
        title: "Tutoriels vidéo — IA et ML",
        tagline: "Vulgariser l'intelligence artificielle pour un jeune public",
        description:
          "Série de tutoriels vidéo pédagogiques expliquant les algorithmes classiques de Machine Learning de façon visuelle et accessible, avec des supports conçus sur Canva.",
        period: "2026",
        status: "completed",
        category: "Pédagogie",
        context: "Projet personnel",
        contributionType: "solo",
        contributionLabel: "Projet personnel",
        visibility: "private",
        technologies: ["Pédagogie", "Machine Learning", "Canva", "Vulgarisation"],
        image: "/images/projects/tutoriels.jpg",
        details: {
          role: "Scénarisation pédagogique, conception des supports visuels sur Canva et vulgarisation scientifique.",
          problem:
            "Rendre intuitifs les principes mathématiques du Machine Learning pour des débutants et un jeune public grâce à des analogies visuelles claires.",
          architecture: [
            "Sélection des algorithmes fondamentaux de Machine Learning",
            "Traduction en analogies visuelles progressives",
            "Conception des schémas et animations sur Canva",
            "Montage de capsules vidéo courtes et accessibles",
          ],
          keyPoints: [
            "Capacité à vulgariser des concepts IA complexes pour des interlocuteurs non techniques.",
            "Initiative personnelle d'éducation scientifique à destination des jeunes apprenants.",
          ],
          privacyNote:
            "Projet créatif et pédagogique sur supports vidéo et Canva, sans dépôt de code.",
        },
      },
    ] as ProjectItem[],
    soon: {
      title: "Le prochain projet ?",
      body: "Une collaboration en recherche appliquée, un défi Machine Learning ou une opportunité d'ingénierie ? Suis mes dépôts publics ou écrivons-nous.",
      cta: "Suivre @olathub",
    },
  },

  skills: {
    aria: "Compétences",
    eyebrow: "Compétences",
    title: { pre: "Une boîte à outils ", gradient: "complète", post: "" },
    description:
      "De la recherche appliquée et du prétraitement de données jusqu'au déploiement d'API et d'interfaces : quatre domaines complémentaires éprouvés sur des projets réels.",
    marqueeAria: "Technologies maîtrisées",
    groups: [
      {
        title: "Programmation et données",
        icon: "code" as const,
        skills: ["Python", "SQL", "R", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Git et GitHub"],
      },
      {
        title: "Intelligence artificielle",
        icon: "brain" as const,
        skills: [
          "Machine Learning",
          "Deep Learning",
          "NLP",
          "NER · DistilCamemBERT et CRF",
          "Vision · OpenCV",
          "Recherche appliquée",
        ],
      },
      {
        title: "Analyse et qualité",
        icon: "chart" as const,
        skills: [
          "Prétraitement de données",
          "Visualisation",
          "Modélisation statistique",
          "Tests automatisés pytest",
          "Outils BI",
        ],
      },
      {
        title: "Développement et production",
        icon: "globe" as const,
        skills: ["FastAPI", "Streamlit", "SQLite", "MySQL", "PHP", "HTML", "CSS", "JavaScript"],
      },
    ],
  },

  education: {
    aria: "Formation et certifications",
    eyebrow: "Formation",
    title: { pre: "Un parcours ", gradient: "solide", post: " et certifié" },
    degreesTitle: "Formation académique et certifiante",
    items: [
      {
        degree: "Licence en Intelligence Artificielle",
        school: "Université d'Abomey-Calavi",
        period: "Novembre 2023 – En cours",
        note: "Abomey-Calavi, Bénin",
      },
      {
        degree: "Formation et certification en Intelligence Artificielle et Machine Learning",
        school: "Club IA Bénin Excellence",
        period: "Octobre 2024 – Juin 2025",
        note: "Abomey-Calavi, Bénin",
        description:
          "Parcours pratique couvrant les fondements de l'intelligence artificielle, les bases mathématiques associées et les bibliothèques Python de science des données, sanctionné par une certification de réussite.",
      },
      {
        degree: "Baccalauréat Scientifique, Série D",
        school: "Collège Jean-Piaget",
        period: "2022 – 2023",
        note: "Abomey-Calavi, Bénin",
      },
    ] as EducationItem[],
    languagesTitle: "Langues",
    languages: [
      { name: "Français", level: "Langue maternelle", value: 100 },
      { name: "Anglais", level: "Niveau élémentaire A2", value: 30 },
    ],
    meterAria: (name: string, level: string) => `Niveau ${name} : ${level}`,
    certsTitle: "Certifications",
    certsIntro: "Cinq parcours techniques validés en programmation, données et gestion de versions.",
  },

  contact: {
    aria: "Contact",
    eyebrow: "Contact",
    title: { pre: "Construisons quelque chose d'", gradient: "intelligent", post: "" },
    description:
      "Un projet en intelligence artificielle ou en recherche appliquée, une opportunité technique ou une question sur mon parcours ? Écrivez-moi, je réponds vite.",
    cardLabels: { email: "E-mail", phone: "Téléphone" },
    copiedToast: { title: "Adresse e-mail copiée" },
    copyFailToast: {
      title: "Copie impossible",
      description: "Ouvrez votre client mail à la place.",
    },
    timezone: "Heure d'Afrique de l'Ouest · UTC+1",
    cta: "M'envoyer un message",
    mailSubject: "Contact via votre portfolio",
  },

  footer: {
    madeWith: "Conçu et développé avec soin",
  },
};

export type Dictionary = typeof fr;

/** Un groupe de compétences (élément de `skills.groups`). */
export type SkillGroupItem = Dictionary["skills"]["groups"][number];
