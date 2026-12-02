# Portfolio - Daniel Nagoloum Talla

Portfolio personnel de **Daniel Nagoloum Talla**, développeur Full-Stack · Data · IA.
Diplômé d'un Bachelor Développement / Data (INGETIS Paris), en Mastère Développement Logiciel,
disponible en **alternance de 24 mois pour l'année scolaire 2026 / 2027** (3 semaines entreprise / 1 semaine formation).

---

## 🚀 Stack technique

| Couche | Technologie |
|---|---|
| Framework | React + Vite + react-router-dom |
| 3D / animation | Three.js (sphère de particules) + GSAP, chargés à la demande |
| Styles | CSS Variables (design tokens) + un fichier CSS par composant |
| Icons | Unicons Line + Boxicons (CDN) |
| Email | EmailJS (`@emailjs/browser`) |
| Fonts | Syne (titres) · DM Sans (texte) via Google Fonts |
| Hébergement | Vercel (`vercel.json` : réécriture SPA) |

---

## 📁 Structure du projet

```
content/                     # Tout le contenu du site : un dossier = un élément (voir content/README.md)
├── projets/<nom>/           # Un projet : 12 dossiers numérotés (01-apercu ... 12-liens)
├── blog/<nom>/              # Un article : 01-infos, 02-couverture, 03-article, 04-points
├── etudes/<nom>/            # Une ligne de la frise « Éducation »
├── experiences/<nom>/       # Une ligne de la frise « Expérience »
├── certifications/<nom>/    # Une certification : infos.json + PDF
└── cv/                      # Le PDF du CV (remplacer le fichier suffit)
public/
├── og-image.png             # Image de partage 1200×630 (Open Graph / Twitter)
├── robots.txt · sitemap.xml (généré par scripts/generate-sitemap.mjs)
src/
├── assets/                  # Images WebP du site
├── components/
│   ├── about/               # « À propos » + bouton de téléchargement du CV
│   ├── blog/                # Articles avec filtres et modal
│   ├── contact/             # Formulaire EmailJS + moyens de contact
│   ├── cursor/              # Curseur personnalisé (desktop)
│   ├── footer/
│   ├── gallery/             # Galerie d'images d'un projet + lightbox accessible (<dialog>)
│   ├── github/              # Calendrier de contributions et graphiques d'activité par dépôt
│   ├── header/              # Nav fixe (desktop) / bottom sheet (mobile)
│   ├── home/                # Hero, réseaux sociaux, bascule de thème
│   ├── particles/           # Sphère de particules Three.js
│   ├── qualifications/      # Timeline formation / expérience / certifications
│   ├── scrollup/            # Bouton retour en haut
│   ├── services/            # Domaines d'expertise avec modal détail
│   ├── skills/              # Compétences classées par catégorie (tags)
│   └── work/                # Projets : filtres, cartes et modal
├── hooks/
│   ├── useMediaQuery.js     # Media query réactive (grand écran : ≥ 993 px)
│   ├── useModalDismiss.js   # Escape + page verrouillée pour les modals
│   ├── usePageMeta.js       # Titre / description / canonical / OG par page
│   └── useScrollReveal.js   # Animations d'apparition au scroll
├── lib/contenu/             # Lecteurs du dossier content/ (projets, blog, parcours, CV)
├── lib/github.js            # Client GitHub côté navigateur, avec cache localStorage
├── pages/                   # HomePage, PortfolioPage, ProjectPage, BlogPage, NotFoundPage (404)
├── App.jsx                  # Layout + routes (pages secondaires en lazy loading)
├── App.css                  # Design tokens, styles globaux, fond aurora
└── main.jsx
```

---

## ⚙️ Installation & démarrage

```bash
git clone https://github.com/nagoloumdaniel/Nagos.git
cd Nagos
npm install
npm run dev       # développement
npm run lint      # ESLint
npm run build     # build de production (régénère aussi public/sitemap.xml)
npm run sitemap   # régénérer le sitemap seul
npm run preview   # prévisualiser le build
```

---

## 🧭 Routes

| Route | Page |
|---|---|
| `/` | Accueil : hero, à propos, compétences, services, qualifications, contact (`#contact`) |
| `/portfolio` | Projets |
| `/portfolio/:id` | Page détaillée d'un projet (sommaire latéral, galerie, activité GitHub) |
| `/blog` | Articles |
| `/contact` | Redirection vers `/#contact` (anciens liens) |
| `*` | Page 404 (`noindex`) |

Ordre de la navigation : Accueil · À propos · Compétences · Services · Contact · Portfolio · Blog.

Sur Vercel, `vercel.json` renvoie toutes les URL vers `index.html` : sans lui, un rechargement
de `/blog` ou `/portfolio` renvoie une 404 serveur.

---

## 🎨 Système de design

Tous les tokens sont définis dans `src/App.css` sous `:root` (accent `#7B61FF`, couleurs, typographie,
rayons, ombres, z-index). Le **thème sombre** redéfinit les variables sous `body.dark-theme`.

- Choix persisté dans `localStorage` (clé `theme`), appliqué **avant le rendu** par un script inline
  dans `index.html` (pas de flash, et thème correct sur toutes les pages).
- Animation « wave » circulaire depuis le point de clic (`ThemeToggle.jsx`).

---

## 🐙 Activité GitHub

Aucune clé ni serveur : tout est lu côté navigateur, avec un cache `localStorage`.

- **Page d'accueil** : calendrier de contributions des 12 derniers mois (lundi à dimanche) avec le total
  sur 12 mois, la série en cours et le record sur un jour. Source : API publique de contributions.
- **Pages projet** : graphiques bleus des commits par semaine, nombre de branches, de commits et de
  contributeurs, comptes d'IA exclus. Un dépôt privé ou introuvable n'affiche pas de graphique.

---

## 🪟 Modals

`BlogModal`, `ServiceModal` et `ProjectModal` sont rendues via `createPortal(…, document.body)` pour
échapper au stacking context de `<main>`. Chacune se ferme avec `Escape`, au clic sur l'overlay ou
sur la croix, et place le focus sur le bouton de fermeture à l'ouverture.

Le hook commun **`useModalDismiss(isOpen, onClose)`** (`src/hooks/`) gère `Escape` et le verrouillage
de la page de fond. `overflow: hidden` sur `<body>` seul ne suffisait pas (c'est `<html>` qui défile) :
les deux sont verrouillés, la largeur de la barre de défilement est compensée par un padding pour
éviter un saut de la page, et les ouvertures sont comptées pour ne rendre le scroll qu'à la dernière
fermeture.

`ProjectModal` garde en plus le focus clavier à l'intérieur de la modal et le rend à la carte
d'origine à la fermeture.

---

## 🗂️ Projets

Chaque projet est un dossier de `content/projets/<nom>/`, détecté automatiquement (aucune liste à
modifier). Les fichiers reconnus sont décrits dans `content/README.md`; une section sans fichier
n'est pas affichée. Une carte par produit, même quand il a plusieurs dépôts (plusieurs lignes dans
`liens.txt`).

- **Logo** : fichier `logo.*` du dossier du projet. Sans logo, la carte affiche un monogramme.
- **Liens** : uniquement des liens vérifiés (`liens.txt`). Un dépôt privé (`depot.txt` = `prive`) n'a
  jamais de lien vers son code.
- **Carte cliquable** : le titre est un bouton dont la zone s'étend à toute la carte (`.work__open::after`) ;
  les liens de la carte passent au-dessus et restent utilisables séparément. Aucun déplacement au survol.
- **Page détail** (`ProjectPage.jsx`) : chaque projet a sa page, pilotée par les données. Un sommaire
  latéral fixe suit le défilement (`useSectionNav`) ; une section sans contenu disparaît (situation,
  fonctionnement, architecture, modélisation, stack, difficultés, défis d'interface, galerie, liens).
- **Galerie** : toute image déposée dans `04-galerie/` apparaît (10 maximum, la 11e n'est jamais lue), la légende est le nom du fichier
  (`02 - Acheter.webp` donne « Acheter »). Écran moyen et grand : rangées justifiées façon Google Photos,
  calculées avec le format réel de chaque image. Petit écran (moins de 640 px) : un cadre groupé façon
  WhatsApp avec « +N », qui ouvre la visionneuse. Chargement différé, visionneuse accessible
  (pagination, Échap, flèches, balayage tactile, croix, focus rendu à la vignette). N'y mettre ni donnée
  personnelle, ni secret, ni photo de client.
- **Statut** : `statut.txt` = `en-cours` affiche « en cours » ; les chiffres ne viennent que des dépôts ou rapports.
- **Pagination** : 6 projets par page à partir de 993 px de large (grille à 3 colonnes), gérée dans
  `Works.jsx` avec `matchMedia`. En dessous (tablette, mobile), tous les projets restent affichés.

---

## 📜 Scroll Reveal

`useScrollReveal.js` (IntersectionObserver) ajoute `.revealed` une seule fois par élément :

| Classe | Effet |
|---|---|
| `.reveal` | Fondu + glissement vers le haut |
| `.reveal-left` / `.reveal-right` | Glissement latéral |
| `.reveal-scale` | Zoom in |

Délais : `.d1` à `.d6` (0,1 s à 0,6 s).

---

## ✉️ Formulaire de contact

EmailJS, avec état d'envoi (bouton désactivé) et toast de confirmation. Les identifiants EmailJS sont
publics par conception ; ils peuvent être surchargés par des variables d'environnement Vite :

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

Le modèle HTML du mail reçu (minimaliste, aux couleurs du design system, clair/sombre) est dans
`emails/contact-notification.html` : à coller dans EmailJS (Email Templates > Edit Content > Code Editor).
Variables : `{{name}}`, `{{email}}`, `{{message}}`, `{{date}}` ; Reply To = `{{email}}`.

---

## 🔍 SEO

- Métadonnées de base, Open Graph, Twitter Card (`summary_large_image`) et JSON-LD `Person` dans `index.html`.
- `usePageMeta` met à jour titre, description, canonical et balises OG à chaque changement de page.
- Pour régénérer `public/og-image.png`, faire une capture 1200×630 d'une page HTML dédiée
  (ex. Edge/Chrome headless : `--headless=new --window-size=1200,630 --screenshot=…`).

---

## ⚡ Performance

- Pages secondaires et sphère 3D (Three.js + GSAP) chargées en lazy loading : bundle initial ≈ 250 kB.
- Images en WebP redimensionnées (≈ 5 Mo → 0,6 Mo).
- La sphère ne réalloue aucun objet par frame et se met en pause hors écran.
- La sphère n'est rendue que sur grand écran (≥ 993 px, hook `useMediaQuery`) : sur tablette et mobile,
  Three.js et GSAP ne sont même pas téléchargés.

---

## 📄 CV

Le CV téléchargeable est le PDF de `content/cv/`. Pour le mettre à jour, remplacer ce fichier : le
bouton de `Home.jsx` et `About.jsx` le charge tout seul, sous le nom du fichier. Avec plusieurs PDF,
le dernier par ordre alphabétique est pris.

---

## 🔗 Liens

- **Portfolio :** https://nagoloum.dev
- **LinkedIn :** [linkedin.com/in/nagoloum](https://www.linkedin.com/in/nagoloum)
- **GitHub :** [github.com/nagoloumdaniel](https://github.com/nagoloumdaniel)
- **Contact :** nagoloumtalladanielparfait@gmail.com · 06 25 83 90 07

---

## Licence

Code source sous licence MIT (voir `LICENSE`). Le contenu personnel (`content/`, logos, captures, CV) reste
tous droits réservés (voir `content/LICENSE.md`).

© 2026 Daniel Nagoloum Talla
