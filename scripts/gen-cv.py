# -*- coding: utf-8 -*-
"""CV académique et ingénieur moderne, noir et blanc, aéré sur 2 pages (FR / EN).

Règles strictes respectées :
- En-tête épuré : nom seul en grand et gras centré (sans sous-titre), suivi de
  2 lignes de coordonnées centrées avec icônes vectorielles et liens courts cliquables.
- Zéro barre verticale '|', alignement propre sur 2 colonnes (gauche / droite).
- Noir et blanc pur (fond blanc, texte noir/gris foncé, filets fins).
- Aucun '&' (remplacé par 'et' / 'and'), aucun sigle 'R&D', très peu de parenthèses,
  aucune URL brute dans les descriptions.
- Exactement 2 pages équilibrées avec pied de page centré en italique.

Sorties :
  - public/cv/CV_Jean_Arthur_ALAPINI_FR.pdf
  - public/cv/CV_Jean_Arthur_ALAPINI_EN.pdf
  - public/cv/CV_Jean_Arthur_ALAPINI.pdf (alias FR pour compatibilité)

Usage : python scripts/gen-cv.py
"""
from pathlib import Path

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm, mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT, TA_JUSTIFY
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    HRFlowable,
    Table,
    TableStyle,
    Flowable,
    KeepTogether,
    PageBreak,
)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import registerFontFamily, stringWidth


# ── Polices (serif académique moderne, multi-plateforme Windows / Linux) ──────
def _register_fonts():
    candidates = [
        (
            'CVSerif',
            '/usr/share/fonts/truetype/freefont/FreeSerif.ttf',
            '/usr/share/fonts/truetype/freefont/FreeSerifBold.ttf',
            '/usr/share/fonts/truetype/freefont/FreeSerifItalic.ttf',
            '/usr/share/fonts/truetype/freefont/FreeSerifBoldItalic.ttf',
        ),
        (
            'CVSerif',
            r'C:\Windows\Fonts\georgia.ttf',
            r'C:\Windows\Fonts\georgiab.ttf',
            r'C:\Windows\Fonts\georgiai.ttf',
            r'C:\Windows\Fonts\georgiaz.ttf',
        ),
        (
            'CVSerif',
            r'C:\Windows\Fonts\times.ttf',
            r'C:\Windows\Fonts\timesbd.ttf',
            r'C:\Windows\Fonts\timesi.ttf',
            r'C:\Windows\Fonts\timesbi.ttf',
        ),
    ]
    for family, regular, bold, italic, bold_italic in candidates:
        if all(Path(p).is_file() for p in (regular, bold, italic, bold_italic)):
            pdfmetrics.registerFont(TTFont(family, regular))
            pdfmetrics.registerFont(TTFont(f'{family}-Bold', bold))
            pdfmetrics.registerFont(TTFont(f'{family}-Italic', italic))
            pdfmetrics.registerFont(TTFont(f'{family}-BoldItalic', bold_italic))
            registerFontFamily(
                family,
                normal=family,
                bold=f'{family}-Bold',
                italic=f'{family}-Italic',
                boldItalic=f'{family}-BoldItalic',
            )
            return family, f'{family}-Bold', f'{family}-Italic', f'{family}-BoldItalic'
    return 'Times-Roman', 'Times-Bold', 'Times-Italic', 'Times-BoldItalic'


FONT_REG, FONT_BOLD, FONT_ITAL, FONT_BI = _register_fonts()

# ── Palette monochrome (noir et blanc pur) ────────────────────────────────────
BLACK = colors.HexColor('#111111')
DARK = colors.HexColor('#262626')
MUTED = colors.HexColor('#4A4A4A')
RULE = colors.HexColor('#222222')

# ── Coordonnées neutres ───────────────────────────────────────────────────────
CONTACT_EMAIL = 'alapiniola2600@gmail.com'
CONTACT_PHONE = '+229 01 50 24 24 96'
CONTACT_PHONE_HREF = 'tel:+2290150242496'
LINKEDIN_URL = 'https://linkedin.com/in/jean-arthur-alapini'
LINKEDIN_SHORT = 'jean-arthur-alapini'
GITHUB_URL = 'https://github.com/olathub'
GITHUB_SHORT = 'olathub'
PORTFOLIO_URL = 'https://olathub.github.io/portfolio'
PORTFOLIO_SHORT = 'olathub.github.io/portfolio'


# ── Flowable d'en-tête avec icônes vectorielles et liens cliquables ───────────
class ContactHeaderRow(Flowable):
    """Dessine une ligne centrée d'éléments [icône vectorielle + texte court cliquable]."""

    def __init__(self, items, page_content_width, font_size=9.2, gap=13.0):
        super().__init__()
        self.items = items  # list of (icon_type, label, url_or_none)
        self.width = page_content_width
        self.font_size = font_size
        self.icon_size = 8.4
        self.icon_pad = 4.0
        self.gap = gap
        self.height = font_size + 5.5

    def _draw_icon(self, c, kind, x, y, s):
        """Dessine une petite icône vectorielle monochrome nette dans un carré (x, y, s, s)."""
        c.saveState()
        c.setStrokeColor(DARK)
        c.setFillColor(DARK)
        c.setLineWidth(0.75)
        c.setLineCap(1)
        c.setLineJoin(1)

        if kind == 'phone':
            # Combiné téléphonique stylisé
            p = c.beginPath()
            p.moveTo(x + s * 0.22, y + s * 0.85)
            p.lineTo(x + s * 0.40, y + s * 0.85)
            p.lineTo(x + s * 0.46, y + s * 0.62)
            p.lineTo(x + s * 0.34, y + s * 0.52)
            p.curveTo(x + s * 0.40, y + s * 0.38, x + s * 0.46, y + s * 0.32, x + s * 0.58, y + s * 0.28)
            p.lineTo(x + s * 0.68, y + s * 0.40)
            p.lineTo(x + s * 0.88, y + s * 0.34)
            p.lineTo(x + s * 0.88, y + s * 0.16)
            p.curveTo(x + s * 0.45, y + s * 0.12, x + s * 0.16, y + s * 0.42, x + s * 0.22, y + s * 0.85)
            c.drawPath(p, stroke=1, fill=0)

        elif kind == 'mail':
            # Enveloppe
            c.rect(x + s * 0.08, y + s * 0.18, s * 0.84, s * 0.64, stroke=1, fill=0)
            p = c.beginPath()
            p.moveTo(x + s * 0.08, y + s * 0.80)
            p.lineTo(x + s * 0.50, y + s * 0.46)
            p.lineTo(x + s * 0.92, y + s * 0.80)
            c.drawPath(p, stroke=1, fill=0)

        elif kind == 'linkedin':
            # Carré arrondi rempli avec "in" blanc
            c.roundRect(x + s * 0.06, y + s * 0.08, s * 0.88, s * 0.84, s * 0.15, stroke=0, fill=1)
            c.setFillColor(colors.white)
            c.setFont('Helvetica-Bold', s * 0.68)
            c.drawCentredString(x + s * 0.50, y + s * 0.26, 'in')

        elif kind == 'github':
            # Cercle + silhouette Octocat minimaliste
            cx, cy, r = x + s * 0.50, y + s * 0.50, s * 0.44
            c.circle(cx, cy, r, stroke=0, fill=1)
            c.setFillColor(colors.white)
            # Tête ronde + oreilles triangulaires
            c.circle(cx, cy + s * 0.02, s * 0.24, stroke=0, fill=1)
            # Oreille gauche
            p1 = c.beginPath()
            p1.moveTo(cx - s * 0.20, cy + s * 0.12)
            p1.lineTo(cx - s * 0.25, cy + s * 0.30)
            p1.lineTo(cx - s * 0.08, cy + s * 0.22)
            p1.close()
            c.drawPath(p1, stroke=0, fill=1)
            # Oreille droite
            p2 = c.beginPath()
            p2.moveTo(cx + s * 0.20, cy + s * 0.12)
            p2.lineTo(cx + s * 0.25, cy + s * 0.30)
            p2.lineTo(cx + s * 0.08, cy + s * 0.22)
            p2.close()
            c.drawPath(p2, stroke=0, fill=1)
            # Bas du buste
            c.rect(cx - s * 0.14, y + s * 0.04, s * 0.28, s * 0.22, stroke=0, fill=1)

        elif kind == 'globe':
            # Globe avec méridien et équateur
            cx, cy, r = x + s * 0.50, y + s * 0.50, s * 0.42
            c.circle(cx, cy, r, stroke=1, fill=0)
            c.ellipse(cx - r * 0.46, cy - r, cx + r * 0.46, cy + r, stroke=1, fill=0)
            c.line(cx - r, cy, cx + r, cy)

        elif kind == 'pin':
            # Épingle de localisation
            cx = x + s * 0.50
            p = c.beginPath()
            p.moveTo(cx, y + s * 0.08)
            p.curveTo(cx - s * 0.38, y + s * 0.42, cx - s * 0.36, y + s * 0.88, cx, y + s * 0.90)
            p.curveTo(cx + s * 0.36, y + s * 0.88, cx + s * 0.38, y + s * 0.42, cx, y + s * 0.08)
            p.close()
            c.drawPath(p, stroke=1, fill=0)
            c.circle(cx, y + s * 0.60, s * 0.13, stroke=0, fill=1)

        c.restoreState()

    def draw(self):
        c = self.canv
        c.saveState()
        c.setFont(FONT_REG, self.font_size)
        c.setFillColor(DARK)

        # Calcul de la largeur totale pour centrer parfaitement
        item_widths = []
        for _kind, label, _url in self.items:
            tw = stringWidth(label, FONT_REG, self.font_size)
            item_widths.append(self.icon_size + self.icon_pad + tw)

        total_w = sum(item_widths) + self.gap * max(0, len(self.items) - 1)
        cur_x = (self.width - total_w) / 2.0
        text_y = 3.2
        icon_y = text_y - 1.0

        for (kind, label, url), iw in zip(self.items, item_widths):
            self._draw_icon(c, kind, cur_x, icon_y, self.icon_size)
            tx = cur_x + self.icon_size + self.icon_pad
            c.setFont(FONT_REG, self.font_size)
            c.setFillColor(DARK)
            c.drawString(tx, text_y, label)

            if url:
                # Zone cliquable couvrant l'icône et le texte
                rect = (cur_x - 1, text_y - 2, cur_x + iw + 1, text_y + self.font_size + 1)
                c.linkURL(url, rect, relative=1)

            cur_x += iw + self.gap

        c.restoreState()


# ── Contenu strictement synchronisé (FR / EN) ─────────────────────────────────
CONTENT = {
    'fr': {
        'file': 'CV_Jean_Arthur_ALAPINI_FR.pdf',
        'title': 'CV - Jean-Arthur ALAPINI (FR)',
        'subject': 'Intelligence Artificielle, recherche appliquée et ingénierie logicielle',
        'name': 'Jean-Arthur ALAPINI',
        'city': 'Abomey-Calavi, Bénin',
        'footer_tpl': 'Jean-Arthur ALAPINI – Page {page} sur {total}',
        'sections': {
            'profile': 'Profil',
            'education': 'Formation',
            'experience': 'Expérience',
            'projects': 'Projets et Hackathons',
            'events': 'Événements et Conférences',
            'skills': 'Compétences et Certifications',
        },
        'profile': (
            "À la croisée de la recherche appliquée et de l'ingénierie logicielle, je conçois "
            "des solutions d'intelligence artificielle de bout en bout, de l'exploration "
            "scientifique et l'expérimentation de modèles jusqu'au déploiement de services "
            "fiables en production. Ma démarche allie rigueur méthodologique, évaluation "
            "reproductible et maîtrise des architectures logicielles modernes."
        ),
        'education': [
            {
                'org': "Université d'Abomey-Calavi",
                'date': 'Novembre 2023 – En cours',
                'degree': 'Licence en Intelligence Artificielle',
                'location': 'Abomey-Calavi, Bénin',
                'bullets': [],
            },
            {
                'org': 'Club IA Bénin Excellence',
                'date': 'Octobre 2024 – Juin 2025',
                'degree': 'Formation et certification en Intelligence Artificielle et Machine Learning',
                'location': 'Abomey-Calavi, Bénin',
                'bullets': [
                    "Parcours pratique couvrant les fondements de l'intelligence artificielle, "
                    "les bases mathématiques associées et les bibliothèques Python de science "
                    "des données, sanctionné par une certification de réussite.",
                ],
            },
            {
                'org': 'Collège Jean-Piaget',
                'date': '2022 – 2023',
                'degree': 'Baccalauréat Scientifique, Série D',
                'location': 'Abomey-Calavi, Bénin',
                'bullets': [],
            },
        ],
        'experience': [
            {
                'role': 'Stagiaire en Développement et Intelligence Artificielle',
                'date': 'Juin 2026 – Septembre 2026',
                'company': 'Technology Forever Group',
                'location': 'Togoudo, Bénin',
                'bullets': [
                    "Conception et développement d'un microservice KYC de vérification faciale "
                    "en temps réel avec FastAPI, OpenCV et face-api.js.",
                    "Implémentation des contrôles de qualité d'image et de détection d'usurpation "
                    "d'identité anti-spoofing pour fiabiliser la validation biométrique.",
                ],
            },
        ],
        'projects': [
            {
                'title': 'KauriFact IA',
                'subtitle': 'Assistant intelligent de facturation WhatsApp, Projet personnel',
                'date': 'Novembre 2026',
                'bullets': [
                    "Reprise et refonte personnelle complète après le hackathon BWAI 2026 pour "
                    "transformer le prototype d'équipe en un produit complet et autonome.",
                    "Création de l'identité produit, refonte de l'interface utilisateur, génération "
                    "de factures au format Standard Bénin avec arrêté en toutes lettres et Code QR "
                    "d'intégrité, journal d'audit SHA-256 et validation de 153 tests automatisés pytest.",
                ],
            },
            {
                'title': 'Assistant IA de facturation automatisée',
                'subtitle': "Hackathon BWAI 2026, Projet d'équipe",
                'date': 'Novembre 2026',
                'bullets': [
                    "Conception en équipe d'un prototype de facturation automatisée depuis des "
                    "conversations WhatsApp lors du Benin Workshop on Artificial Intelligence à l'IFRI.",
                    "Responsable du Bloc IA sur la branche feat/bloc-ia : développement du parseur "
                    "WhatsApp, extraction d'entités nommées par modèles DistilCamemBERT et CRF "
                    "calibrés, garde-fous contre les hallucinations et normalisation des articles.",
                ],
            },
            {
                'title': 'Traduction automatique du fon vers le français',
                'subtitle': 'Projet de recherche et académique',
                'date': 'Octobre 2026',
                'bullets': [
                    "Conception d'un système de traduction automatique neuronale pour le fon, "
                    "langue à faibles ressources du Bénin, vers le français : préparation du "
                    "corpus, traitement des tons et diacritiques, et entraînement de modèles neuronaux.",
                ],
            },
            {
                'title': 'Bibliothèque de Machine Learning codée de zéro',
                'subtitle': "Projet d'équipe",
                'date': '2026',
                'bullets': [
                    "Implémentation des algorithmes fondamentaux d'apprentissage automatique sans "
                    "bibliothèques externes haut niveau : développement complet du module SVM, "
                    "rédaction de 20 tests unitaires pytest et notebooks pédagogiques.",
                ],
            },
            {
                'title': 'Data-Tour ML',
                'subtitle': "Modélisation prédictive sur séries temporelles, Projet d'équipe",
                'date': '2026',
                'bullets': [
                    "Développement d'un pipeline de Machine Learning sur séries temporelles avec "
                    "LightGBM, validation croisée temporelle et optimisation sur données "
                    "déséquilibrées atteignant un score PR-AUC de 0,40.",
                ],
            },
            {
                'title': 'TontineChain',
                'subtitle': 'Application décentralisée de tontine, MIABE Hackathon 2026',
                'date': '2026',
                'bullets': [
                    "Développement d'une application mobile décentralisée sur la blockchain "
                    "Polygon pour sécuriser la gestion des tontines béninoises via des contrats intelligents.",
                ],
            },
        ],
        'events': [
            {
                'title': 'Benin Workshop on Artificial Intelligence — BWAI 2026',
                'date': 'Novembre 2026',
                'role': 'Participant et Développeur Hackathon',
                'location': 'IFRI, Abomey-Calavi',
                'bullets': [
                    "Participation à la 6<sup>e</sup> édition du workshop scientifique et au hackathon "
                    "consacré à l'intelligence artificielle appliquée aux problématiques des "
                    "entreprises béninoises.",
                ],
            },
            {
                'title': 'DevFest Abomey-Calavi — GDG',
                'date': 'Décembre 2026',
                'role': 'Participant',
                'location': 'Abomey-Calavi, Bénin',
                'bullets': [
                    "Participation aux conférences et sessions de veille technologique autour du "
                    "développement web et mobile, du cloud, de l'intelligence artificielle et des "
                    "bonnes pratiques logicielles.",
                ],
            },
        ],
        'skills': [
            ('Programmation et données :', 'Python, SQL, R, Pandas, NumPy, Matplotlib, Seaborn, Git et GitHub'),
            ('Intelligence artificielle :', 'Machine Learning, Deep Learning, NLP, NER avec DistilCamemBERT et CRF, Vision par ordinateur avec OpenCV, Recherche appliquée'),
            ('Analyse et qualité :', 'Prétraitement de données, Visualisation, Modélisation statistique, Tests automatisés pytest, Outils BI'),
            ('Développement et production :', 'FastAPI, Streamlit, SQLite, MySQL, PHP, HTML, CSS, JavaScript'),
            ('Langues :', 'Français langue maternelle, Anglais niveau élémentaire A2'),
            ('Certifications :', 'Introduction to Python, Data Manipulation with pandas, Introduction to SQL, Introduction to Git, Introduction to Excel.'),
        ],
    },
    'en': {
        'file': 'CV_Jean_Arthur_ALAPINI_EN.pdf',
        'title': 'CV - Jean-Arthur ALAPINI (EN)',
        'subject': 'Artificial Intelligence, applied research, and software engineering',
        'name': 'Jean-Arthur ALAPINI',
        'city': 'Abomey-Calavi, Benin',
        'footer_tpl': 'Jean-Arthur ALAPINI – Page {page} of {total}',
        'sections': {
            'profile': 'Summary',
            'education': 'Education',
            'experience': 'Experience',
            'projects': 'Projects and Hackathons',
            'events': 'Events and Conferences',
            'skills': 'Technologies and Certifications',
        },
        'profile': (
            "At the intersection of applied research and software engineering, I design "
            "end-to-end artificial intelligence solutions, from scientific exploration and "
            "model experimentation to the deployment of reliable production services. My "
            "approach combines methodological rigor, reproducible evaluation, and modern "
            "software architecture."
        ),
        'education': [
            {
                'org': 'University of Abomey-Calavi',
                'date': 'November 2023 – Present',
                'degree': "Bachelor's Degree in Artificial Intelligence",
                'location': 'Abomey-Calavi, Benin',
                'bullets': [],
            },
            {
                'org': 'Club IA Bénin Excellence',
                'date': 'October 2024 – June 2025',
                'degree': 'Training and Certification in Artificial Intelligence and Machine Learning',
                'location': 'Abomey-Calavi, Benin',
                'bullets': [
                    "Hands-on program covering the foundations of artificial intelligence, "
                    "associated mathematical principles, and Python data science libraries, "
                    "awarded with a certificate of completion.",
                ],
            },
            {
                'org': 'Collège Jean-Piaget',
                'date': '2022 – 2023',
                'degree': 'Scientific Baccalaureate, Series D',
                'location': 'Abomey-Calavi, Benin',
                'bullets': [],
            },
        ],
        'experience': [
            {
                'role': 'Development and Artificial Intelligence Intern',
                'date': 'June 2026 – September 2026',
                'company': 'Technology Forever Group',
                'location': 'Togoudo, Benin',
                'bullets': [
                    "Designed and developed a real-time facial verification KYC microservice "
                    "using FastAPI, OpenCV, and face-api.js.",
                    "Implemented image quality checks and anti-spoofing liveness detection "
                    "to strengthen biometric verification reliability.",
                ],
            },
        ],
        'projects': [
            {
                'title': 'KauriFact IA',
                'subtitle': 'Intelligent WhatsApp Invoicing Assistant, Personal Project',
                'date': 'November 2026',
                'bullets': [
                    "Full personal redesign and continuation after the BWAI 2026 hackathon to "
                    "turn the team prototype into a standalone, production-minded product.",
                    "Created product branding, redesigned the user interface, built Benin-standard "
                    "invoices with written-out totals and integrity QR Code, implemented a SHA-256 "
                    "chained audit log, and validated 153 automated pytest tests.",
                ],
            },
            {
                'title': 'Automated AI Invoicing Assistant',
                'subtitle': 'BWAI 2026 Hackathon, Team Project',
                'date': 'November 2026',
                'bullets': [
                    "Co-designed an automated invoicing prototype from WhatsApp conversations "
                    "during the Benin Workshop on Artificial Intelligence at IFRI.",
                    "Owned the AI Block on the feat/bloc-ia branch: built the WhatsApp parser, "
                    "calibrated DistilCamemBERT and CRF named-entity extraction, anti-hallucination "
                    "guardrails, and catalog item normalization.",
                ],
            },
            {
                'title': 'Fon to French Machine Translation',
                'subtitle': 'Research and Academic Project',
                'date': 'October 2026',
                'bullets': [
                    "Designed a neural machine translation system from Fon, a low-resource "
                    "language of Benin, to French: bilingual corpus preparation, tone and "
                    "diacritic handling, and neural sequence model training.",
                ],
            },
            {
                'title': 'From-Scratch Machine Learning Library',
                'subtitle': 'Team Project',
                'date': '2026',
                'bullets': [
                    "Implemented core machine learning algorithms without high-level external "
                    "libraries: built the full SVM module, authored 20 pytest unit tests, and "
                    "created educational notebooks.",
                ],
            },
            {
                'title': 'Data-Tour ML',
                'subtitle': 'Time-Series Predictive Modeling, Team Project',
                'date': '2026',
                'bullets': [
                    "Built a time-series Machine Learning pipeline using LightGBM, temporal "
                    "cross-validation, and imbalanced-data optimization achieving a PR-AUC score of 0.40.",
                ],
            },
            {
                'title': 'TontineChain',
                'subtitle': 'Decentralized Tontine Application, MIABE Hackathon 2026',
                'date': '2026',
                'bullets': [
                    "Developed a decentralized mobile application on the Polygon blockchain to "
                    "secure traditional Beninese savings circles through smart contracts.",
                ],
            },
        ],
        'events': [
            {
                'title': 'Benin Workshop on Artificial Intelligence — BWAI 2026',
                'date': 'November 2026',
                'role': 'Participant and Hackathon Developer',
                'location': 'IFRI, Abomey-Calavi',
                'bullets': [
                    "Participated in the 6th edition of the scientific workshop and hackathon "
                    "focused on artificial intelligence applied to Beninese business challenges.",
                ],
            },
            {
                'title': 'DevFest Abomey-Calavi — GDG',
                'date': 'December 2026',
                'role': 'Participant',
                'location': 'Abomey-Calavi, Benin',
                'bullets': [
                    "Attended technical talks and technology-watch sessions covering web and "
                    "mobile development, cloud computing, artificial intelligence, and software "
                    "engineering best practices.",
                ],
            },
        ],
        'skills': [
            ('Programming and data:', 'Python, SQL, R, Pandas, NumPy, Matplotlib, Seaborn, Git and GitHub'),
            ('Artificial intelligence:', 'Machine Learning, Deep Learning, NLP, NER with DistilCamemBERT and CRF, Computer Vision with OpenCV, Applied research'),
            ('Analysis and quality:', 'Data preprocessing, Visualization, Statistical modeling, Automated pytest testing, BI tools'),
            ('Development and production:', 'FastAPI, Streamlit, SQLite, MySQL, PHP, HTML, CSS, JavaScript'),
            ('Languages:', 'French native speaker, English elementary level A2'),
            ('Certifications:', 'Introduction to Python, Data Manipulation with pandas, Introduction to SQL, Introduction to Git, Introduction to Excel.'),
        ],
    },
}


# ── Styles typographiques (noir et blanc aéré, 2 pages équilibrées) ───────────
MARGIN_X = 1.65 * cm
MARGIN_TOP = 1.35 * cm
MARGIN_BOTTOM = 1.55 * cm
CONTENT_W = A4[0] - 2 * MARGIN_X

style_name = ParagraphStyle(
    'Name',
    fontName=FONT_BOLD,
    fontSize=22,
    leading=26,
    alignment=TA_CENTER,
    textColor=BLACK,
    spaceAfter=5,
)

style_section = ParagraphStyle(
    'Section',
    fontName=FONT_BOLD,
    fontSize=11.5,
    leading=14,
    textColor=BLACK,
    spaceBefore=12,
    spaceAfter=2,
)

style_summary = ParagraphStyle(
    'Summary',
    fontName=FONT_REG,
    fontSize=10,
    leading=14.8,
    textColor=DARK,
    alignment=TA_JUSTIFY,
    spaceAfter=4,
)

style_row_left_bold = ParagraphStyle(
    'RowLeftBold',
    fontName=FONT_BOLD,
    fontSize=10.2,
    leading=13.5,
    textColor=BLACK,
    alignment=TA_LEFT,
)

style_row_right_bold = ParagraphStyle(
    'RowRightBold',
    fontName=FONT_BOLD,
    fontSize=9.8,
    leading=13.5,
    textColor=BLACK,
    alignment=TA_RIGHT,
)

style_row_left_ital = ParagraphStyle(
    'RowLeftItal',
    fontName=FONT_ITAL,
    fontSize=9.6,
    leading=13,
    textColor=MUTED,
    alignment=TA_LEFT,
)

style_row_right_ital = ParagraphStyle(
    'RowRightItal',
    fontName=FONT_ITAL,
    fontSize=9.4,
    leading=13,
    textColor=MUTED,
    alignment=TA_RIGHT,
)

style_proj_header = ParagraphStyle(
    'ProjHeader',
    fontName=FONT_REG,
    fontSize=10.1,
    leading=13.8,
    textColor=BLACK,
    alignment=TA_LEFT,
)

style_bullet = ParagraphStyle(
    'Bullet',
    fontName=FONT_REG,
    fontSize=9.8,
    leading=14.2,
    leftIndent=14,
    firstLineIndent=-9,
    textColor=DARK,
    alignment=TA_LEFT,
    spaceBefore=2,
    spaceAfter=2.5,
    allowWidows=0,
    allowOrphans=0,
)

style_skill = ParagraphStyle(
    'Skill',
    fontName=FONT_REG,
    fontSize=9.8,
    leading=14.5,
    textColor=DARK,
    alignment=TA_LEFT,
    spaceBefore=2.2,
    spaceAfter=3.2,
)


def two_col_row(left_html, right_html, left_style, right_style, right_width=5.4 * cm, bottom_pad=1):
    t = Table(
        [[Paragraph(left_html, left_style), Paragraph(right_html, right_style)]],
        colWidths=[CONTENT_W - right_width, right_width],
    )
    t.setStyle(TableStyle([
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), bottom_pad),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
    ]))
    return t


def section_block(title):
    return [
        Paragraph(title, style_section),
        HRFlowable(width='100%', thickness=0.65, color=RULE, spaceBefore=0, spaceAfter=6.5),
    ]


def build(lang, c, out_path):
    doc = SimpleDocTemplate(
        str(out_path),
        pagesize=A4,
        leftMargin=MARGIN_X,
        rightMargin=MARGIN_X,
        topMargin=MARGIN_TOP,
        bottomMargin=MARGIN_BOTTOM,
        title=c['title'],
        author='Jean-Arthur ALAPINI',
        creator='Jean-Arthur ALAPINI',
        subject=c['subject'],
    )

    story = []

    # ── 1. En-tête épuré : nom uniquement + 2 lignes centrées avec icônes ──
    story.append(Paragraph(c['name'], style_name))
    story.append(ContactHeaderRow(
        [
            ('phone', CONTACT_PHONE, CONTACT_PHONE_HREF),
            ('mail', CONTACT_EMAIL, f'mailto:{CONTACT_EMAIL}'),
            ('linkedin', LINKEDIN_SHORT, LINKEDIN_URL),
            ('github', GITHUB_SHORT, GITHUB_URL),
            ('globe', PORTFOLIO_SHORT, PORTFOLIO_URL),
        ],
        CONTENT_W,
        font_size=8.6,
        gap=8.5,
    ))
    story.append(Spacer(1, 1.5))
    story.append(ContactHeaderRow(
        [('pin', c['city'], None)],
        CONTENT_W,
        font_size=9.1,
        gap=10.0,
    ))
    story.append(Spacer(1, 4))

    # ── 2. Profil / Summary ──
    story.extend(section_block(c['sections']['profile']))
    story.append(Paragraph(c['profile'], style_summary))

    # ── 3. Formation / Education ──
    story.extend(section_block(c['sections']['education']))
    for idx, edu in enumerate(c['education']):
        block = [
            two_col_row(edu['org'], edu['date'], style_row_left_bold, style_row_right_bold, right_width=6.2 * cm, bottom_pad=1.5),
            two_col_row(edu['degree'], edu['location'], style_row_left_ital, style_row_right_ital, right_width=4.6 * cm, bottom_pad=2),
        ]
        for b in edu['bullets']:
            block.append(Paragraph(f'•  {b}', style_bullet))
        if idx < len(c['education']) - 1:
            block.append(Spacer(1, 6))
        story.append(KeepTogether(block))

    # ── 4. Expérience / Experience ──
    story.extend(section_block(c['sections']['experience']))
    for idx, exp in enumerate(c['experience']):
        block = [
            two_col_row(exp['role'], exp['date'], style_row_left_bold, style_row_right_bold, right_width=5.8 * cm, bottom_pad=1.5),
            two_col_row(exp['company'], exp['location'], style_row_left_ital, style_row_right_ital, right_width=4.6 * cm, bottom_pad=2.5),
        ]
        for b in exp['bullets']:
            block.append(Paragraph(f'•  {b}', style_bullet))
        if idx < len(c['experience']) - 1:
            block.append(Spacer(1, 6))
        story.append(KeepTogether(block))

    # ── 5. Projets et Hackathons (3 premiers sur page 1, suite équilibrée sur page 2) ──
    story.extend(section_block(c['sections']['projects']))
    for idx, proj in enumerate(c['projects']):
        header_html = f"<b>{proj['title']}</b> — <i>{proj['subtitle']}</i>"
        block = [
            two_col_row(header_html, proj['date'], style_proj_header, style_row_right_bold, right_width=2.9 * cm, bottom_pad=2),
        ]
        for b in proj['bullets']:
            block.append(Paragraph(f'•  {b}', style_bullet))
        if idx < len(c['projects']) - 1:
            block.append(Spacer(1, 6.5))
        story.append(KeepTogether(block))
        # Saut naturel équilibré après les 2 premiers projets majeurs pour une page 1 et une page 2 harmonieuses
        if idx == 1:
            story.append(PageBreak())

    # ── 6. Événements et Conférences ──
    story.extend(section_block(c['sections']['events']))
    for idx, ev in enumerate(c['events']):
        block = [
            two_col_row(ev['title'], ev['date'], style_row_left_bold, style_row_right_bold, right_width=4.4 * cm, bottom_pad=1.5),
            two_col_row(ev['role'], ev['location'], style_row_left_ital, style_row_right_ital, right_width=4.6 * cm, bottom_pad=2),
        ]
        for b in ev['bullets']:
            block.append(Paragraph(f'•  {b}', style_bullet))
        if idx < len(c['events']) - 1:
            block.append(Spacer(1, 6.5))
        story.append(KeepTogether(block))

    # ── 7. Compétences et Certifications ──
    story.extend(section_block(c['sections']['skills']))
    for label, values in c['skills']:
        story.append(Paragraph(f'<b>{label}</b>  {values}', style_skill))

    # Pied de page centré en italique avec total exact (2 pages)
    pages = {'count': 0}

    def _draw_footer(canvas, _doc):
        p = canvas.getPageNumber()
        pages['count'] = max(pages['count'], p)
        canvas.saveState()
        canvas.setFont(FONT_ITAL, 8.8)
        canvas.setFillColor(MUTED)
        canvas.drawCentredString(A4[0] / 2.0, 0.85 * cm, c['footer_tpl'].format(page=p, total=2))
        canvas.restoreState()

    doc.build(story, onFirstPage=_draw_footer, onLaterPages=_draw_footer)
    print(f"PDF généré ({pages['count']} page(s), police={FONT_REG}) : {out_path}")
    return pages['count']


BASE = Path(__file__).resolve().parent.parent / 'public' / 'cv'

if __name__ == '__main__':
    BASE.mkdir(parents=True, exist_ok=True)
    p_fr = build('fr', CONTENT['fr'], BASE / 'CV_Jean_Arthur_ALAPINI_FR.pdf')
    p_en = build('en', CONTENT['en'], BASE / 'CV_Jean_Arthur_ALAPINI_EN.pdf')
    build('fr', CONTENT['fr'], BASE / 'CV_Jean_Arthur_ALAPINI.pdf')
    if p_fr != 2 or p_en != 2:
        raise SystemExit(f"ATTENTION : pagination inattendue (FR={p_fr}, EN={p_en}, attendu=2)")
