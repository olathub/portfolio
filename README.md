# Portfolio — Jean-Arthur ALAPINI

**Site en ligne :** [https://olathub.github.io](https://olathub.github.io)

Portfolio bilingue (français et anglais) de **Jean-Arthur ALAPINI**, étudiant en Intelligence Artificielle à l'Université d'Abomey-Calavi (Bénin), orienté recherche appliquée et ingénierie logicielle de bout en bout.

---

## Fonctionnalités principales

- **Bilinguisme fluide FR / EN :** sélecteur animé dans la barre de navigation avec persistance locale (`localStorage` et cookie `ja-locale`), dictionnaires strictement typés en TypeScript et mise à jour dynamique du titre de l'onglet.
- **Thème clair et sombre :** bascule instantanée sans flash au chargement (`next-themes`) autour d'une palette teal et sable lisible sur tous les écrans.
- **Études de cas interactives :** chaque carte projet ouvre une modale détaillée présentant le rôle exact, le contexte technique, le schéma d'architecture étape par étape, les branches GitHub clés et la stack complète.
- **CV PDF bilingues générés par code :** script Python (`scripts/gen-cv.py`) produisant les CV ATS modernes en noir et blanc sur 2 pages (FR et EN) avec icônes vectorielles et liens courts cliquables, téléchargeables directement depuis le site.
- **Export statique natif :** prêt pour un hébergement 24h/24 et gratuit sur GitHub Pages (`https://olathub.github.io`).

## Stack technique

- **Framework :** Next.js 16 (App Router, export statique `output: "export"`), React 19, TypeScript
- **Interface et animations :** Tailwind CSS 4, shadcn/ui (Radix UI), Framer Motion, Lucide Icons, `next-themes`
- **Génération des CV PDF :** Python 3, ReportLab
- **Déploiement continu :** GitHub Actions vers GitHub Pages

---

## Structure du projet

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Build Next.js et déploiement automatique sur GitHub Pages
├── public/
│   ├── .nojekyll                       # Empêche Jekyll d'ignorer le dossier _next/ sur GitHub Pages
│   ├── cv/
│   │   ├── CV_Jean_Arthur_ALAPINI_FR.pdf
│   │   ├── CV_Jean_Arthur_ALAPINI_EN.pdf
│   │   └── CV_Jean_Arthur_ALAPINI.pdf  # Alias FR conservé pour compatibilité
│   └── images/
│       └── projects/                   # Visuels des projets (SVG et JPG)
├── scripts/
│   └── gen-cv.py                       # Générateur des CV PDF bilingues (2 pages, noir et blanc)
├── src/
│   ├── app/
│   │   ├── globals.css                 # Palette clair/sombre, polices et animations CSS
│   │   ├── layout.tsx                  # Métadonnées SEO statiques, polices Google Fonts et providers
│   │   └── page.tsx                    # Assemblage des sections du portfolio
│   ├── components/
│   │   ├── portfolio/                  # Navbar, Hero, About, Experience, Projects, Skills, Education, Contact, Footer
│   │   └── ui/                         # Composants shadcn/ui (Dialog, DropdownMenu, Toast, etc.)
│   └── lib/
│       ├── i18n/
│       │   ├── fr.ts                   # Dictionnaire français (source de vérité du type Dictionary)
│       │   ├── en.ts                   # Dictionnaire anglais (structure vérifiée par TypeScript)
│       │   ├── index.tsx               # LanguageProvider, useI18n(), downloadCv()
│       │   └── types.ts                # Type Locale ("fr" | "en")
│       └── portfolio-data.ts           # Constantes neutres (identité, liens, bandeau techno, certifications)
├── next.config.ts                      # Configuration Next.js (output: "export", images non optimisées)
├── package.json
└── tsconfig.json
```

---

## Prérequis

- **Node.js** version 20 ou supérieure (inclut `npm`)
- **Git**
- **Python 3.9+** et la bibliothèque `reportlab` (uniquement pour régénérer les CV PDF)

---

## Installation et exécution locale

### Windows (PowerShell ou Invite de commandes)

1. **Installer les outils** (si nécessaire, via `winget` dans PowerShell) :

   ```powershell
   winget install OpenJS.NodeJS.LTS
   winget install Git.Git
   winget install Python.Python.3.12
   ```

2. **Cloner le dépôt et installer les dépendances :**

   ```powershell
   git clone https://github.com/olathub/olathub.github.io.git
   cd olathub.github.io
   npm install
   ```

3. **Lancer le serveur de développement :**

   ```powershell
   npm run dev
   ```

   *(Sous PowerShell, si la politique d'exécution bloque `npm.ps1`, utilise l'Invite de commandes CMD ou lance directement `node node_modules\next\dist\bin\next dev -p 3000`.)*

   Le portfolio est accessible sur **http://localhost:3000**.

4. **Régénérer les CV PDF (optionnel) :**

   ```powershell
   python -m pip install reportlab
   python scripts/gen-cv.py
   ```

---

### Linux (Ubuntu / Debian)

1. **Installer les prérequis :**

   ```bash
   sudo apt update
   sudo apt install -y git curl python3 python3-pip fonts-freefont-ttf
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt install -y nodejs
   ```

2. **Cloner le dépôt et installer les dépendances :**

   ```bash
   git clone https://github.com/olathub/olathub.github.io.git
   cd olathub.github.io
   npm install
   ```

3. **Lancer le serveur de développement :**

   ```bash
   npm run dev
   ```

   Ouvre ensuite **http://localhost:3000** dans ton navigateur.

4. **Régénérer les CV PDF (optionnel) :**

   ```bash
   python3 -m pip install --user reportlab
   python3 scripts/gen-cv.py
   ```

---

### macOS

1. **Installer les prérequis via Homebrew :**

   ```bash
   brew install node@20 git python
   ```

2. **Cloner le dépôt et installer les dépendances :**

   ```bash
   git clone https://github.com/olathub/olathub.github.io.git
   cd olathub.github.io
   npm install
   ```

3. **Lancer le serveur de développement :**

   ```bash
   npm run dev
   ```

   Le site est accessible sur **http://localhost:3000**.

4. **Régénérer les CV PDF (optionnel) :**

   ```bash
   python3 -m pip install reportlab
   python3 scripts/gen-cv.py
   ```

---

## Personnalisation et mise à jour

- **Modifier les textes (FR et EN) :** édite `src/lib/i18n/fr.ts` et `src/lib/i18n/en.ts`. TypeScript impose une synchronisation stricte entre les deux dictionnaires : toute clé ajoutée ou renommée dans `fr.ts` doit être reportée dans `en.ts`.
- **Modifier les coordonnées, liens ou technologies :** édite `src/lib/portfolio-data.ts`.
- **Ajouter un projet :** ajoute une nouvelle entrée dans `projects.items` dans `src/lib/i18n/fr.ts` et `src/lib/i18n/en.ts`, puis place son visuel dans `public/images/projects/`.
- **Mettre à jour les CV PDF :** modifie le dictionnaire `CONTENT` dans `scripts/gen-cv.py`, puis exécute :

  ```bash
  python scripts/gen-cv.py
  ```

  Les trois fichiers dans `public/cv/` sont régénérés automatiquement et vérifiés sur 2 pages exactes.

- **Vérifier le build statique localement avant un push :**

  ```bash
  npm run build
  ```

  Le site statique prêt pour la production est généré dans le dossier `out/`.

---

## Déploiement continu sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` se déclenche automatiquement à chaque `git push` sur la branche `main` (ou manuellement depuis l'onglet **Actions** du dépôt) :

1. Installation propre des dépendances (`npm ci`) sur Node.js 20.
2. Compilation et export statique Next.js dans `out/` (`npm run build`).
3. Ajout du fichier `out/.nojekyll` et publication directe vers GitHub Pages.

Quelques dizaines de secondes après le push, les changements sont en ligne sur **[https://olathub.github.io](https://olathub.github.io)**.
