/**
 * Dictionnaire anglais — même structure que `fr.ts` (garantie par le type
 * `Dictionary`). Règles éditoriales : aucun '&', aucun sigle 'R&D',
 * formulations fluides et synchronisées avec le CV anglais.
 */
import type { Dictionary, EducationItem, ExperienceItem, ProjectItem } from "./fr";
import type { Locale } from "./types";

export const en: Dictionary = {
  locale: "en" as Locale,
  htmlLang: "en",
  label: "English",
  other: "Français",

  meta: {
    title: "Jean-Arthur ALAPINI — AI and Software Engineering",
    description:
      "Jean-Arthur ALAPINI's portfolio: end-to-end artificial intelligence solutions, from scientific exploration and model experimentation to the deployment of reliable production services.",
    keywords: [
      "Jean-Arthur ALAPINI",
      "Artificial Intelligence",
      "Machine Learning",
      "Applied research",
      "NLP",
      "Computer Vision",
      "FastAPI",
      "Benin",
      "portfolio",
      "resume",
      "CV",
    ],
    ogTitle: "Jean-Arthur ALAPINI — AI and Software Engineering",
    ogDescription:
      "Artificial Intelligence, applied research, and end-to-end software engineering — from scientific exploration to production deployment.",
  },

  a11y: {
    themeToggle: "Switch between light and dark mode",
    themeToggleTitle: "Change theme",
    langToggle: "Switch site language",
    mainNav: "Main navigation",
    footerNav: "Footer navigation",
    backHome: "Back to home",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    backToTop: "Back to top",
    scrollToAbout: "Scroll to the About section",
    copyEmail: "Copy email address",
    heroSection: "Introduction",
  },

  cvMenu: {
    trigger: "CV",
    aria: "Download the CV in the language of your choice",
    fr: "Version française PDF",
    en: "English version PDF",
  },

  nav: [
    { href: "#accueil", label: "Home" },
    { href: "#a-propos", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projets", label: "Projects" },
    { href: "#competences", label: "Skills" },
    { href: "#formation", label: "Education" },
    { href: "#contact", label: "Contact" },
  ],

  identity: {
    title: "Artificial Intelligence and Applied Research",
    location: "Abomey-Calavi, Benin",
  },

  profile: {
    short:
      "At the intersection of applied research and software engineering, I design end-to-end artificial intelligence solutions.",
    long: "At the intersection of applied research and software engineering, I design end-to-end artificial intelligence solutions, from scientific exploration and model experimentation to the deployment of reliable production services. My approach combines methodological rigor, reproducible evaluation, and modern software architecture.",
  },

  hero: {
    greeting: "Hi, I'm",
    roles: [
      "Artificial Intelligence Student",
      "Machine Learning and Applied Research Engineer",
      "End-to-End AI Systems Builder",
      "Scientific Exploration, Data and Production",
    ],
    introPre: " From scientific exploration and ",
    introHighlight: "applied research",
    introPost:
      " to deploying reliable production services, combining methodological rigor and modern software architecture.",
    ctaProjects: "Explore my projects",
    ctaCv: "Download the CV",
    ctaCvTitle: "The CV is available in both French and English in the CV menu",
    badges: {
      ml: "Research and ML",
      vision: "Production AI",
      data: "NLP and Vision",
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
      { text: "    if not quality_check(frame):        # sharpness, brightness", cls: "text-comment" },
      { text: '        return {"status": "retry"}', cls: "text-str" },
      { text: "    spoof = anti_spoofing(frame)        # anti-spoofing check", cls: "text-comment" },
      { text: '    return {"identity": spoof is False}', cls: "text-str" },
    ],
    socials: {
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
      phone: "Phone",
    },
  },

  about: {
    aria: "About",
    eyebrow: "About",
    title: { pre: "Bridging ", gradient: "applied research", post: " and production engineering" },
    facts: [
      {
        key: "education" as const,
        label: "Education",
        value: "Bachelor's Degree in Artificial Intelligence",
        sub: "University of Abomey-Calavi · November 2023 – Present",
      },
      {
        key: "location" as const,
        label: "Based in",
        value: "Abomey-Calavi, Benin",
        sub: "Open to scientific and remote collaborations",
      },
      {
        key: "languages" as const,
        label: "Languages",
        value: "French and English level A2",
        sub: "French is my native language",
      },
      {
        key: "focus" as const,
        label: "Approach",
        value: "Applied Research and Production",
        sub: "From scientific experimentation to deployed services",
      },
    ],
    stats: [
      { value: 8, label: "Projects and hackathons" },
      { value: 3, label: "Experience and events" },
      { value: 5, label: "Completed certifications" },
      { value: 4, label: "Skill areas" },
    ],
  },

  experience: {
    aria: "Professional experience and events",
    eyebrow: "Experience and Events",
    title: { pre: "From the field to ", gradient: "production", post: "" },
    description:
      "Industry internship, scientific workshops, AI hackathons, and developer community conferences: systems built and tested against real constraints.",
    items: [
      {
        role: "Participant — DevFest Abomey-Calavi",
        company: "Google Developer Groups · GDG",
        period: "December 2026",
        location: "Abomey-Calavi, Benin",
        icon: "community",
        points: [
          "Attended technical talks and technology-watch sessions covering web and mobile development, cloud computing, artificial intelligence, and software engineering best practices.",
          "Engaged in technical exchanges and knowledge sharing with the local developer community.",
        ],
        technologies: ["AI Watch", "Cloud", "Web and Mobile", "Best practices", "GDG Community"],
      },
      {
        role: "Participant and Hackathon Developer — BWAI 2026",
        company: "Benin Workshop on Artificial Intelligence",
        period: "November 2026",
        location: "IFRI, Abomey-Calavi",
        icon: "trophy",
        points: [
          "Participated in the 6th edition of the scientific workshop and hackathon focused on artificial intelligence applied to Beninese business challenges.",
          "Co-built an automated AI invoicing assistant from WhatsApp conversations: owned the AI Block on the feat/bloc-ia branch and pursued a full personal product evolution with KauriFact IA.",
        ],
        technologies: ["Python", "DistilCamemBERT", "CRF", "FastAPI", "Streamlit", "pytest"],
        links: [
          { label: "KauriFact IA", url: "https://github.com/olathub/kaurifact-ia" },
          { label: "BWAI team repo", url: "https://github.com/benitos-ui/hackathon_bwai_2026" },
        ],
      },
      {
        role: "Development and Artificial Intelligence Intern",
        company: "Technology Forever Group",
        period: "June 2026 – September 2026",
        location: "Togoudo, Benin",
        icon: "briefcase",
        points: [
          "Designed and developed a real-time facial verification KYC microservice using FastAPI, OpenCV, and face-api.js.",
          "Implemented image quality checks and anti-spoofing liveness detection to strengthen biometric verification reliability.",
        ],
        technologies: ["FastAPI", "OpenCV", "face-api.js", "Python", "JavaScript"],
        links: [
          { label: "KYC module repository", url: "https://github.com/olathub/kyc-verification" },
        ],
      },
    ] as ExperienceItem[],
  },

  projects: {
    aria: "Projects and hackathons",
    eyebrow: "Projects and Hackathons",
    title: { pre: "What I ", gradient: "build", post: "" },
    description:
      "Ordered by level of ownership: personal projects and open-source repositories first, followed by research and team collaborations. Click any card to inspect the detailed architecture.",
    statusLabels: { ongoing: "In progress", completed: "Completed" },
    visibilityLabels: {
      public: "Public GitHub",
      private: "Private · Team code",
    },
    cardActions: {
      viewCaseStudy: "View case study",
      github: "GitHub",
      teamRepo: "Team repo",
      demo: "Live demo",
    },
    modal: {
      roleTitle: "My role and ownership",
      problemTitle: "Context and technical challenge",
      architectureTitle: "Architecture and workflow",
      highlightsTitle: "Key outcomes and highlights",
      branchesTitle: "GitHub branches and improvements",
      stackTitle: "Tech stack",
      openGithub: "View on GitHub",
      openTeamRepo: "BWAI team repo",
      openDemo: "Open demo",
      requestWalkthrough: "Discuss this project",
      privateBadge: "Case study · Non-public repository",
      close: "Close",
    },
    imageAltPrefix: "Illustration of the project",
    items: [
      {
        id: "kaurifact-ia",
        title: "KauriFact IA",
        tagline: "Intelligent WhatsApp Invoicing Assistant · Personal Product",
        description:
          "Full personal redesign and continuation after the BWAI 2026 hackathon to turn the team prototype into a standalone product: product branding, Benin-standard invoices with integrity QR Code, SHA-256 audit log, and 153 passing pytest tests.",
        period: "November 2026",
        status: "completed",
        category: "AI Product and NLP",
        context: "Personal project",
        contributionType: "solo",
        contributionLabel: "Personal project",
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
        highlight: "153 pytest tests",
        image: "/images/projects/kaurifact-ia.svg",
        repoUrl: "https://github.com/olathub/kaurifact-ia",
        teamRepoUrl: "https://github.com/benitos-ui/hackathon_bwai_2026",
        branchHighlights: [
          {
            name: "olathub/kaurifact-ia · main",
            summary:
              "Created KauriFact IA product branding and SVG logo, redesigned the Streamlit interface, built Benin-standard invoices with written-out totals and integrity QR Code, and validated 153 automated pytest tests across platforms.",
            url: "https://github.com/olathub/kaurifact-ia",
          },
          {
            name: "docs/readme-ui-showcase · PR #2 merged",
            summary:
              "Authored full architecture and setup documentation, hardened .gitignore, redesigned the UI with strictly zero business logic in the frontend, and added in-memory PDF and Word export.",
            url: "https://github.com/benitos-ui/hackathon_bwai_2026/pull/2",
          },
        ],
        details: {
          role: "Sole owner of the post-hackathon product evolution: branding, UX redesign, Beninese invoice template with QR Code, and full test suite stabilization.",
          problem:
            "Transform a hackathon prototype into a standalone, clear, and dependable product for Beninese merchants selling via WhatsApp, while preserving strict separation between AI extraction, deterministic billing math, and human approval.",
          architecture: [
            "WhatsApp thread import or local simulator",
            "Calibrated NER extraction with anti-hallucination guardrails",
            "Deterministic integer FCFA billing engine and anomaly controls",
            "Transactional four-eyes approval and SHA-256 chained audit log",
            "Benin-standard Proforma and Invoice PDF with QR Code and Word export",
          ],
          keyPoints: [
            "Core architectural principle: AI extracts, rules calculate, humans decide.",
            "Benin-standard PDF generation including written-out totals and integrity QR Code.",
            "Complete automated suite of 153 passing pytest tests on Windows and Linux.",
          ],
        },
      },
      {
        id: "kyc-verification",
        title: "KYC Module — Facial Verification and Anti-Spoofing",
        tagline: "Real-time biometric microservice · FastAPI, OpenCV and face-api.js",
        description:
          "End-to-end ID photo capture and validation service: real-time browser quality checks, active liveness verification through head turn and smile, server-side OpenCV validation, and webhook relay.",
        period: "2026",
        status: "completed",
        category: "Computer Vision",
        context: "Technology Forever Group Internship",
        contributionType: "solo",
        contributionLabel: "Solo project",
        visibility: "public",
        technologies: ["FastAPI", "OpenCV", "Python", "JavaScript", "face-api.js", "HTML", "CSS"],
        highlight: "FastAPI · OpenCV",
        image: "/images/projects/kyc-verification.svg",
        repoUrl: "https://github.com/olathub/kyc-verification",
        details: {
          role: "End-to-end architecture and implementation of the FastAPI backend and static biometric capture frontend, plus the production integration guide.",
          problem:
            "Automate compliant ID photo onboarding by filtering out blurry, poorly lit images and spoofing attempts using printed photos or screens.",
          architecture: [
            "Browser webcam capture powered by face-api.js",
            "Real-time quality checks: background, lighting, framing, sharpness, and gaze",
            "Active liveness anti-spoofing: head turn followed by smile",
            "4-second motion-monitored countdown and explicit confirmation",
            "Server-side OpenCV validation, JPEG optimization, and webhook relay",
          ],
          keyPoints: [
            "Decoupled architecture that drops cleanly into any web application or mobile WebView.",
            "Dual-layer validation pairing real-time client guidance with final OpenCV verification on the server.",
            "Fault-tolerant webhook relay logging failures server-side without blocking user capture.",
          ],
        },
      },
      {
        id: "bwai-2026-team",
        title: "Automated AI Invoicing Assistant",
        tagline: "BWAI 2026 Hackathon at IFRI · AI Block Lead",
        description:
          "Co-designed an automated invoicing prototype from WhatsApp conversations during the Benin Workshop on Artificial Intelligence at IFRI. Owned the complete AI Block on the feat/bloc-ia branch.",
        period: "November 2026",
        status: "completed",
        category: "NLP and AI Hackathon",
        context: "BWAI 2026 Hackathon · Team",
        contributionType: "lead",
        contributionLabel: "AI Block Lead · Team",
        visibility: "public",
        technologies: ["Python", "DistilCamemBERT", "CRF", "rapidfuzz", "NLP", "pytest"],
        highlight: "feat/bloc-ia branch",
        image: "/images/projects/kaurifact-ia.svg",
        repoUrl: "https://github.com/benitos-ui/hackathon_bwai_2026/tree/feat/bloc-ia",
        teamRepoUrl: "https://github.com/benitos-ui/hackathon_bwai_2026",
        branchHighlights: [
          {
            name: "feat/bloc-ia",
            summary:
              "Built the full AI Block: WhatsApp parser, calibrated DistilCamemBERT and CRF named-entity extraction, strict offset anti-hallucination guardrails, catalog normalization, and synthetic corpus evaluation.",
            url: "https://github.com/benitos-ui/hackathon_bwai_2026/tree/feat/bloc-ia",
          },
          {
            name: "docs/readme-ui-showcase · PR #2 merged",
            summary:
              "Upgraded the team repository with full architecture documentation, Streamlit UI redesign, and PDF and Word export.",
            url: "https://github.com/benitos-ui/hackathon_bwai_2026/pull/2",
          },
        ],
        details: {
          role: "AI Block owner in the BWAI 2026 team: end-to-end NLP pipeline architecture, model training and calibration, AI unit testing, and documentation.",
          problem:
            "Reliably structure natural-language orders negotiated over WhatsApp while handling product variants, partial delivery refusals, and CPU-only local environments.",
          architecture: [
            "WhatsApp conversation parser and message typology",
            "Calibrated DistilCamemBERT NER with CRF and rule-based fallbacks",
            "Anti-hallucination guardrails verifying every character offset in the source text",
            "Quantity normalization and fuzzy catalog matching via rapidfuzz",
            "Reproducible evaluation harness and dedicated AI test suite",
          ],
          keyPoints: [
            "Three-tier fallback design ensuring smooth operation even without large neural weights.",
            "Strict offset guardrails preventing fabricated values outside source messages.",
            "Core AI engine reused directly in the post-hackathon KauriFact IA product.",
          ],
        },
      },
      {
        id: "fon-nlp",
        title: "Fon to French Machine Translation",
        tagline: "Applied NLP research for a low-resource Beninese language",
        description:
          "Designed a neural machine translation system from Fon to French: bilingual corpus preparation, tone and diacritic handling, and neural sequence model training.",
        period: "October 2026",
        status: "completed",
        category: "NLP Research",
        context: "Research and Academic project",
        contributionType: "research",
        contributionLabel: "Research and Academic",
        visibility: "private",
        technologies: ["NLP", "Python", "Deep Learning", "Corpus preprocessing"],
        image: "/images/projects/fon-nlp-v2.jpg",
        details: {
          role: "Experimental design, linguistic corpus preparation, diacritic handling, and neural translation model training.",
          problem:
            "Fon is widely spoken in Benin yet remains underrepresented in modern language models, posing distinct challenges around scarce parallel data and tonal diacritic preservation.",
          architecture: [
            "Parallel Fon and French sentence collection and cleaning",
            "Unicode normalization preserving tones and diacritics",
            "Subword tokenization suited for low-resource morphology",
            "Neural sequence-to-sequence training and fine-tuning",
            "Automated evaluation and qualitative error analysis",
          ],
          keyPoints: [
            "Structured scientific workflow focused on linguistic data quality and iterative evaluation.",
            "Supports digital inclusion for local Beninese languages through natural language processing.",
          ],
          privacyNote:
            "Academic research project: source code and experimental notebooks are kept in a private academic repository.",
        },
      },
      {
        id: "ml-lib",
        title: "From-Scratch Machine Learning Library",
        tagline: "Implementing core algorithms without black boxes",
        description:
          "Team implementation of core machine learning algorithms in pure Python without high-level external libraries: complete SVM module, 20 pytest unit tests, and educational notebooks.",
        period: "2026",
        status: "completed",
        category: "ML Engineering",
        context: "Team project",
        contributionType: "team",
        contributionLabel: "Team project · SVM Module",
        visibility: "private",
        technologies: ["Python", "NumPy", "SVM", "pytest", "Jupyter Notebooks"],
        highlight: "20 unit tests",
        image: "/images/projects/ml-lib.jpg",
        details: {
          role: "Built the full Support Vector Machine module, wrote 20 pytest unit tests, and created explanatory notebooks.",
          problem:
            "Develop deep mastery of the mathematical foundations, optimization, and numerical stability behind ML algorithms by implementing a clean modular library from scratch.",
          architecture: [
            "Unified fit, predict, and score estimator API",
            "Mathematical formulation and optimization of the SVM classifier",
            "Automated verification via 20 pytest unit tests",
            "Educational notebooks illustrating margins and decision boundaries",
          ],
          keyPoints: [
            "Full SVM classifier built from scratch without prebuilt ML estimators.",
            "Backed by 20 unit tests validating mathematical correctness and edge cases.",
          ],
          privacyNote:
            "Group academic repository not hosted on my personal GitHub profile. Walkthrough available upon request.",
        },
      },
      {
        id: "data-tour",
        title: "Data-Tour ML",
        tagline: "Time-series predictive modeling on imbalanced data",
        description:
          "Built a team Machine Learning pipeline on time-series data using LightGBM, strict temporal cross-validation to prevent leakage, and optimization achieving a PR-AUC score of 0.40.",
        period: "2026",
        status: "completed",
        category: "Machine Learning",
        context: "Team project",
        contributionType: "team",
        contributionLabel: "Team project",
        visibility: "private",
        technologies: ["LightGBM", "Python", "Pandas", "Cross-validation", "Time series"],
        highlight: "PR-AUC 0.40",
        image: "/images/projects/data-tour-ml.jpg",
        details: {
          role: "Contributed to the LightGBM pipeline, temporal cross-validation strategy, and PR-AUC optimization.",
          problem:
            "Predict rare events in time-series datasets while avoiding the data leakage introduced by standard random splits.",
          architecture: [
            "Time-series exploration and data cleaning",
            "Chronological feature engineering and rolling windows",
            "Strict leakage-free temporal cross-validation",
            "LightGBM training and tuning targeting PR-AUC",
            "Final evaluation at 0.40 PR-AUC and feature importance analysis",
          ],
          keyPoints: [
            "Leakage-free temporal validation reflecting real production forecasting constraints.",
            "Achieved a 0.40 PR-AUC score on a strongly imbalanced target.",
          ],
          privacyNote:
            "Team competition project whose repository is not publicly hosted on my GitHub profile.",
        },
      },
      {
        id: "tontinechain",
        title: "TontineChain",
        tagline: "Decentralized Tontine Application · MIABE Hackathon 2026",
        description:
          "Team development of a decentralized mobile application on the Polygon blockchain to secure and bring transparency to traditional Beninese savings circles through smart contracts.",
        period: "2026",
        status: "completed",
        category: "Blockchain and FinTech",
        context: "MIABE Hackathon 2026",
        contributionType: "team",
        contributionLabel: "Team project",
        visibility: "private",
        technologies: ["Blockchain", "Polygon", "Smart Contracts", "DApp", "FinTech"],
        image: "/images/projects/tontinechain.jpg",
        details: {
          role: "Team developer during MIABE Hackathon 2026: FinTech product design, application logic, and decentralized app integration.",
          problem:
            "Traditional savings circles rely on informal trust and can lack traceability. TontineChain encodes cycle rules transparently and secures member contributions.",
          architecture: [
            "Mobile interface for creating and tracking savings circles",
            "Polygon smart contracts enforcing contribution schedules and rounds",
            "Immutable on-chain contribution traceability",
            "Shared transparency dashboard for every participant",
          ],
          keyPoints: [
            "Practical blockchain solution rooted in Beninese community finance.",
            "Working prototype designed and pitched during MIABE Hackathon 2026.",
          ],
          privacyNote:
            "Hackathon prototype hosted in a private team repository.",
        },
      },
      {
        id: "tutoriels-ia",
        title: "Video Tutorials — AI and ML",
        tagline: "Making artificial intelligence accessible to young learners",
        description:
          "A series of educational video tutorials explaining classic Machine Learning algorithms visually for a young audience, with custom graphics designed in Canva.",
        period: "2026",
        status: "completed",
        category: "Teaching",
        context: "Personal project",
        contributionType: "solo",
        contributionLabel: "Personal project",
        visibility: "private",
        technologies: ["Teaching", "Machine Learning", "Canva", "Science outreach"],
        image: "/images/projects/tutoriels.jpg",
        details: {
          role: "Curriculum scripting, Canva visual design, and science communication.",
          problem:
            "Make the mathematical intuition behind Machine Learning approachable for beginners and young learners through clear visual analogies.",
          architecture: [
            "Selection of foundational Machine Learning algorithms",
            "Breakdown into progressive visual analogies",
            "Animated diagrams and decks created in Canva",
            "Editing of concise, accessible video episodes",
          ],
          keyPoints: [
            "Demonstrates clear communication of complex AI concepts to non-technical audiences.",
            "Personal science outreach initiative for young learners.",
          ],
          privacyNote:
            "Creative and educational project using video and Canva materials, with no code repository.",
        },
      },
    ] as ProjectItem[],
    soon: {
      title: "The next project?",
      body: "An applied research collaboration, a Machine Learning challenge, or an engineering opportunity? Follow my public repositories or reach out.",
      cta: "Follow @olathub",
    },
  },

  skills: {
    aria: "Skills",
    eyebrow: "Skills",
    title: { pre: "A ", gradient: "complete", post: " toolbox" },
    description:
      "From applied research and data preprocessing to deploying APIs and user interfaces: four complementary areas proven on real projects.",
    marqueeAria: "Technologies I work with",
    groups: [
      {
        title: "Programming and data",
        icon: "code" as const,
        skills: ["Python", "SQL", "R", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Git and GitHub"],
      },
      {
        title: "Artificial intelligence",
        icon: "brain" as const,
        skills: [
          "Machine Learning",
          "Deep Learning",
          "NLP",
          "NER · DistilCamemBERT and CRF",
          "Vision · OpenCV",
          "Applied research",
        ],
      },
      {
        title: "Analysis and quality",
        icon: "chart" as const,
        skills: [
          "Data preprocessing",
          "Visualization",
          "Statistical modeling",
          "Automated pytest testing",
          "BI tools",
        ],
      },
      {
        title: "Development and production",
        icon: "globe" as const,
        skills: ["FastAPI", "Streamlit", "SQLite", "MySQL", "PHP", "HTML", "CSS", "JavaScript"],
      },
    ],
  },

  education: {
    aria: "Education and certifications",
    eyebrow: "Education",
    title: { pre: "A ", gradient: "solid", post: " and certified journey" },
    degreesTitle: "Academic and Certified Training",
    items: [
      {
        degree: "Bachelor's Degree in Artificial Intelligence",
        school: "University of Abomey-Calavi",
        period: "November 2023 – Present",
        note: "Abomey-Calavi, Benin",
      },
      {
        degree: "Training and Certification in Artificial Intelligence and Machine Learning",
        school: "Club IA Bénin Excellence",
        period: "October 2024 – June 2025",
        note: "Abomey-Calavi, Benin",
        description:
          "Hands-on program covering the foundations of artificial intelligence, associated mathematical principles, and Python data science libraries, awarded with a certificate of completion.",
      },
      {
        degree: "Scientific Baccalaureate, Series D",
        school: "Collège Jean-Piaget",
        period: "2022 – 2023",
        note: "Abomey-Calavi, Benin",
      },
    ] as EducationItem[],
    languagesTitle: "Languages",
    languages: [
      { name: "French", level: "Native speaker", value: 100 },
      { name: "English", level: "Elementary level A2", value: 30 },
    ],
    meterAria: (name: string, level: string) => `${name} level: ${level}`,
    certsTitle: "Certifications",
    certsIntro: "Five technical tracks completed in programming, data manipulation, and version control.",
  },

  contact: {
    aria: "Contact",
    eyebrow: "Contact",
    title: { pre: "Let's build something ", gradient: "intelligent", post: "" },
    description:
      "An artificial intelligence or applied research project, an engineering opportunity, or a question about my work? Write to me — I reply fast.",
    cardLabels: { email: "Email", phone: "Phone" },
    copiedToast: { title: "Email address copied" },
    copyFailToast: {
      title: "Copy failed",
      description: "Please open your mail client instead.",
    },
    timezone: "West Africa Time · UTC+1",
    cta: "Send me a message",
    mailSubject: "Contact via your portfolio",
  },

  footer: {
    madeWith: "Designed and developed with care",
  },
};
