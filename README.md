# Next.js Bilingual Portfolio + Automated PDF Resume Starter

Un modèle de **portfolio développeur / IA moderne, bilingue (FR / EN) et 100 % statique**, accompagné d'un **générateur de CV PDF en Python (ReportLab)** sur 2 pages en noir et blanc.

Conçu pour être **forké, personnalisé et déployé gratuitement sur GitHub Pages en quelques minutes**, sans serveur ni base de données à administrer.

- **Démo en ligne :** [https://olathub.github.io/portfolio](https://olathub.github.io/portfolio)
- **Dépôt :** [https://github.com/olathub/portfolio](https://github.com/olathub/portfolio)

---

## Ce que tu obtiens prêt à l'emploi

- **Bilinguisme FR / EN typé :** tous les textes vivent dans `src/lib/i18n/fr.ts` et `src/lib/i18n/en.ts`. TypeScript impose que les deux langues gardent exactement la même structure — impossible d'oublier une traduction.
- **Thème clair et sombre persistant :** palette personnalisable via des variables CSS (`oklch`) dans `src/app/globals.css`, bascule instantanée sans flash au chargement (`next-themes`).
- **Cartes projets interactives avec modales d'étude de cas :** chaque carte ouvre une vue détaillée (rôle exact, problème, schéma visuel d'architecture, branches GitHub, stack et liens). Les projets sans dépôt public restent valorisés avec un badge dédié.
- **Générateur de CV PDF bilingues par code (`scripts/gen-cv.py`) :** produis des CV ATS propres, en noir et blanc sur 2 pages, avec icônes vectorielles et liens cliquables, directement servis dans `public/cv/`.
- **Déploiement GitHub Pages automatique et adaptatif :** le workflow `.github/workflows/deploy.yml` détecte automatiquement le nom de ton dépôt (`<user>.github.io` à la racine ou `<user>.github.io/<nom-du-repo>` en sous-dossier) et déploie `out/` à chaque `git push` sur `main`.
- **Accessibilité et animations sobres :** respect de `prefers-reduced-motion`, navigation clavier, HTML sémantique et Framer Motion.

## Stack technique

| Couche | Technologies |
| --- | --- |
| Front-end | Next.js 16 (App Router, `output: "export"`), React 19, TypeScript |
| Style et UI | Tailwind CSS 4, shadcn/ui (Radix UI), Framer Motion, Lucide Icons, `next-themes` |
| Génération CV PDF | Python 3, ReportLab |
| CI / Déploiement | GitHub Actions vers GitHub Pages |

---

## Démarrage rapide

### Prérequis

- **Node.js 20+** (inclut `npm`)
- **Git**
- **Python 3.9+** avec `reportlab` *(uniquement si tu souhaites régénérer les CV PDF)*

### 1. Forker ou cloner le projet

Clique sur **Fork** sur GitHub (recommandé si tu veux déployer ta propre version), puis clone ton dépôt :

```bash
git clone https://github.com/<ton-username>/portfolio.git
cd portfolio
```

### 2. Installer et lancer en local selon ton système

#### Windows (PowerShell ou CMD)

```powershell
# Installer les outils si nécessaire
winget install OpenJS.NodeJS.LTS
winget install Git.Git
winget install Python.Python.3.12

# Installer les dépendances et démarrer le serveur local
npm install
npm run dev
```

> **Astuce Windows :** si PowerShell bloque l'exécution de `npm.ps1`, utilise l'Invite de commandes (`cmd.exe`) ou lance `node node_modules\next\dist\bin\next dev -p 3000`.

#### Linux (Ubuntu / Debian)

```bash
sudo apt update
sudo apt install -y git curl python3 python3-pip fonts-freefont-ttf
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

npm install
npm run dev
```

#### macOS (Homebrew)

```bash
brew install node@20 git python

npm install
npm run dev
```

Ouvre ensuite **[http://localhost:3000](http://localhost:3000)** dans ton navigateur.

---

## Adapter le portfolio à ton profil (Check-list)

Le projet est organisé pour séparer strictement **les données** du **design**. Tu peux te l'approprier en modifiant 5 endroits :

1. **Identité, réseaux et liens neutres** → `src/lib/portfolio-data.ts`
   - Modifie `identity` (prénom, nom, initiales, e-mail, téléphone, GitHub, LinkedIn, `portfolioUrl`), la liste `marqueeTech` et `certifications`.
2. **Textes français et anglais** → `src/lib/i18n/fr.ts` et `src/lib/i18n/en.ts`
   - Mets à jour `meta` (SEO), `profile`, `hero`, `about`, `experience`, `projects.items`, `skills` et `education`.
   - L'extrait de code animé dans le Hero se trouve dans `hero.code` (tu peux y mettre un extrait de ton langage favori).
3. **Visuels et icône** → `public/`
   - Remplace les couvertures de projets dans `public/images/projects/` (SVG ou JPG/PNG).
   - Remplace le favicon dans `public/ja-icon.svg`.
4. **Couleurs et typographie** → `src/app/globals.css` et `src/app/layout.tsx`
   - Ajuste les variables CSS (`--primary`, `--sand`, `--background`, `--card`) dans `:root` (mode clair) et `.dark` (mode sombre).
   - Change les polices Google Fonts (`Sora`, `Inter`, `JetBrains_Mono`) dans `src/app/layout.tsx`.
5. **CV PDF personnalisés** → `scripts/gen-cv.py`
   - Mets à jour tes coordonnées et le dictionnaire `CONTENT` (`fr` et `en`), puis génère les PDF :

   ```bash
   python -m pip install reportlab
   python scripts/gen-cv.py
   ```

   Les PDF générés dans `public/cv/` sont automatiquement reliés aux boutons de téléchargement du site.

### Ajouter une troisième langue (exemple : espagnol)

1. Étends le type `Locale` dans `src/lib/i18n/types.ts` (`"fr" | "en" | "es"`).
2. Crée `src/lib/i18n/es.ts` typé `Dictionary` (TypeScript te guidera sur chaque champ requis).
3. Enregistre le dictionnaire dans `src/lib/i18n/index.tsx` et ajoute l'option dans `src/components/portfolio/language-toggle.tsx`.

---

## Architecture du dépôt

```text
.
├── .github/workflows/deploy.yml    # Build et déploiement GitHub Pages (basePath auto-détecté)
├── public/
│   ├── .nojekyll                   # Indispensable pour servir _next/ sur GitHub Pages
│   ├── cv/                         # CV PDF téléchargeables (FR et EN)
│   └── images/projects/            # Visuels des cartes projets
├── scripts/
│   └── gen-cv.py                   # Script Python ReportLab générant les CV 2 pages
├── src/
│   ├── app/                        # layout.tsx, page.tsx, globals.css
│   ├── components/
│   │   ├── portfolio/              # Sections modulaires (Navbar, Hero, About, Projects, etc.)
│   │   └── ui/                     # Primitives shadcn/ui (Dialog, DropdownMenu, Toast...)
│   └── lib/
│       ├── i18n/                   # Dictionnaires FR/EN et provider client
│       └── portfolio-data.ts       # Constantes neutres + helper withBasePath()
├── next.config.ts                  # Export statique Next.js (output: "export")
└── package.json
```

---

## Déployer ta version sur GitHub Pages

1. Pousse ton dépôt personnalisé sur GitHub sur la branche `main` (nommé `portfolio`, `<ton-username>.github.io` ou n'importe quel autre nom).
2. Dans ton dépôt GitHub, ouvre **Settings → Pages → Build and deployment → Source** et sélectionne **GitHub Actions**.
3. À chaque `git push` sur `main`, GitHub Actions compile le site statique et le publie automatiquement :
   - Si le dépôt s'appelle **`<ton-username>.github.io`** → `https://<ton-username>.github.io/`
   - Sinon (ex. **`portfolio`**) → `https://<ton-username>.github.io/portfolio/`

Pour tester le build statique localement avant de pousser :

```bash
npm run build
```

Le résultat prêt à héberger (GitHub Pages, Netlify, Cloudflare Pages, Vercel) est généré dans `out/`.

---

## Idées d'améliorations et contributions

Ce dépôt est pensé comme une base saine que tu peux enrichir librement. Quelques pistes faciles à ajouter :

- **Palette de commandes (`Ctrl + K`)** pour naviguer au clavier (`cmdk` est déjà installé).
- **Statistiques GitHub en direct** (dépôts épinglés ou graphe de contributions).
- **Articles / notes techniques en MDX** pour documenter tes projets en profondeur.
- **Formulaire de contact connecté** (Formspree, Web3Forms ou Resend) en complément des liens directs.
- **Domaine personnalisé** via un fichier `public/CNAME` sur GitHub Pages.

Les issues, suggestions et Pull Requests d'amélioration du modèle sont les bienvenues !

---

## Crédits

Créé initialement par **Jean-Arthur ALAPINI** ([@olathub](https://github.com/olathub)). Libre à toi de réutiliser, adapter et faire évoluer cette base pour ton propre portfolio.
