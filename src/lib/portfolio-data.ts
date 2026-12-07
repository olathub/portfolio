/**
 * Constantes NEUTRES (identiques en français et en anglais) :
 * identité, liens, technologies du bandeau, certifications.
 * Tout le texte traduit (données du CV, titres, libellés) vit dans
 * `src/lib/i18n/fr.ts` et `src/lib/i18n/en.ts` — source unique par langue.
 */

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Préfixe un chemin d'asset public avec `NEXT_PUBLIC_BASE_PATH` (utile sur GitHub Pages). */
export function withBasePath(path: string): string {
  if (!BASE_PATH) return path;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export const identity = {
  firstName: "Jean-Arthur",
  lastName: "ALAPINI",
  fullName: "Jean-Arthur ALAPINI",
  initials: "JA",
  email: "alapiniola2600@gmail.com",
  phone: "+229 01 50 24 24 96",
  phoneHref: "tel:+2290150242496",
  linkedin: "https://linkedin.com/in/jean-arthur-alapini",
  linkedinHandle: "in/jean-arthur-alapini",
  github: "https://github.com/olathub",
  githubUsername: "olathub",
  githubHandle: "@olathub",
  portfolioUrl: "https://olathub.github.io/portfolio",
  portfolioDisplay: "olathub.github.io/portfolio",
} as const;

/** CV téléchargeable — une version par langue. */
export const cvFiles = {
  fr: { url: "/cv/CV_Jean_Arthur_ALAPINI_FR.pdf", fileName: "CV_Jean_Arthur_ALAPINI_FR.pdf" },
  en: { url: "/cv/CV_Jean_Arthur_ALAPINI_EN.pdf", fileName: "CV_Jean_Arthur_ALAPINI_EN.pdf" },
} as const;

/** Bandeau défilant — technologies issues des compétences + projets. */
export const marqueeTech = [
  "Python",
  "SQL",
  "R",
  "Pandas",
  "NumPy",
  "FastAPI",
  "OpenCV",
  "Streamlit",
  "DistilCamemBERT",
  "LightGBM",
  "Machine Learning",
  "Deep Learning",
  "NLP",
  "Git",
  "GitHub",
  "JavaScript",
  "face-api.js",
  "SQLite WAL",
  "PHP",
  "MySQL",
  "pytest",
  "Matplotlib",
  "Seaborn",
];

/** Métadonnées des certifications DataCamp (intitulés officiels en anglais). */
export const certifications = {
  provider: "DataCamp",
  year: "2026",
  courses: [
    "Introduction to Python",
    "Data Manipulation with pandas",
    "Introduction to Excel",
    "Introduction to SQL",
    "Introduction to Git",
  ],
} as const;
