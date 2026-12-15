# guilhempoties.fr

Portfolio de Guilhem Poties — ingénieur créatif (IMAC, ESIEE Paris).

Site statique généré avec [Astro](https://astro.build) : pas de base de données, pas de framework JS côté client, des
images optimisées automatiquement (WebP, tailles responsives) et un thème sombre unique.

## Développement

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère le site dans dist/
npm run preview  # sert dist/ en local
npm run check    # vérification des types et du contenu
```

## Ajouter une création

Créer un fichier Markdown dans `src/content/projets/` (le nom du fichier devient l'URL `/projets/<nom>/`) :

```markdown
---
title: Mon projet
date: 2026-03-01            # sert au tri ; l'année est affichée
period: 2025 — 2026         # optionnel, remplace l'année
disciplines: [code, cinema] # code · cinema · video · graphisme · musique · scene · ecriture
summary: Une ou deux phrases affichées sur la carte et en description SEO.
role: Réalisation, montage  # optionnel
context: IMAC 3             # optionnel
tools: [C++, OpenGL]        # optionnel
featured: 1                 # optionnel : position dans la sélection de l'accueil
cover: ../../assets/mon-projet/cover.jpg   # optionnel (sinon miniature YouTube ou icône)
coverAlt: Description de l'image
videos:
  - { id: dQw4w9WgXcQ, title: "Titre optionnel", note: "Texte optionnel" }
gallery:
  - { src: ../../assets/mon-projet/1.jpg, alt: "Description" }
galleryFit: contain         # pour les affiches / icônes à ne pas recadrer
links:
  - { label: Code source, href: "https://github.com/…" }
---

Texte libre en Markdown.
```

Ajouter aussi sa traduction anglaise dans `src/content/projets-en/` sous **le même nom de fichier** (sinon la page
anglaise affiche le texte français, avec un avertissement au build). Seul le texte s'y trouve ; le reste vient du
fichier français :

```markdown
---
title: My project
summary: One or two sentences.
role: Direction, editing                   # optionnel
context: IMAC 3                            # optionnel
coverAlt: Image description                # optionnel
videos:                                    # optionnel, associé par id
  - { id: dQw4w9WgXcQ, title: "Title", note: "Text" }
gallery: ["Description 1", "Description 2"] # optionnel, dans l'ordre des images
links: ["Source code"]                     # optionnel, dans l'ordre des liens
---

Free text in Markdown.
```

Les images vont dans `src/assets/<projet>/` ; Astro les redimensionne et les compresse au build.
Pensez à mettre entre guillemets les valeurs YAML qui contiennent une virgule ou deux-points.

Le CV en ligne (`/cv/`, `/en/cv/`) est alimenté par `src/data/cv.ts` (chaque entrée en français et en anglais), et le
PDF téléchargeable est `public/files/CV-Guilhem-POTIES.pdf`.
Liens, e-mail et hébergeur : `src/data/site.ts`.

## Version anglaise

Le français reste à la racine du site, l'anglais est sous `/en/` (`/en/projects/…`, `/en/cv/`, `/en/legal/`).

- Textes de l'interface (menus, boutons, titres) : `src/i18n/ui.ts`, une clé par texte dans les deux langues.
- Correspondance des adresses entre les langues : `src/i18n/index.ts`.
- Chaque page a un gabarit unique dans `src/views/`, utilisé par `src/pages/` (français) et `src/pages/en/` (anglais).
- Détection automatique : à la première page d'une visite, un petit script envoie le visiteur vers la même page dans
  sa langue (choix fait avec le bouton FR/EN s'il existe, sinon la langue du navigateur ; anglais si le navigateur ne
  préfère ni le français ni l'anglais). Les robots des moteurs de recherche ne sont pas redirigés et les balises
  `hreflang` leur signalent les deux versions.

## Déploiement

`npm run build` puis copier le **contenu** de `dist/` à la racine de l'hébergement (FTP/SFTP), en remplaçant
l'ancien WordPress. Le build génère aussi un `.htaccess` (Apache) avec :

- les redirections 301 des anciennes URL WordPress vers les nouvelles (`src/data/redirects.mjs`) ;
- HTTPS et `www` → domaine nu, cache long des assets, compression, en-têtes de sécurité.

Le site fonctionne aussi tel quel sur Netlify, Vercel, Cloudflare Pages ou GitHub Pages (les redirections y sont
assurées par des pages `meta refresh`).

> ⚠️ Avant de supprimer WordPress, faire une sauvegarde complète (fichiers + base de données).
