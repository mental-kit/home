# CLAUDE.md

Ce fichier fait foi pour toute contribution future à ce sous-projet. Il décrit la direction éditoriale et technique de la landing page MentalKit — s'y référer avant toute modification visuelle ou de contenu.

## Contexte et ambition

MentalKit est un hub d'applications web en santé mentale, accessible sur `mentalkit.fr`. Chaque app vit sur un sous-domaine dédié (ex : `briseglace.mentalkit.fr`).

L'ambition n'est pas de faire une page « voici quelques outils » mais de poser MentalKit comme **la référence francophone des outils numériques gratuits pour le rétablissement en santé mentale**. La page doit affirmer un positionnement, pas seulement lister un catalogue.

Le projet est personnel, open source, non commercial, non médical. Il n'est affilié à aucun organisme de santé.

## Objectif

Créer la landing page statique du hub avec **Astro**.

## Commandes

```bash
npm run dev        # serveur de dev
npm run build      # build statique → dist/
npm run preview    # prévisualise le build
```

## Design system & non-négociables

**Source de vérité des tokens : `../design-system.md`** (charte canonique de
l'écosystème, extraite à l'origine de ce projet puis généralisée). Les valeurs
ci-dessous sont reportées dans `src/styles/global.css` ; en cas de divergence, la charte
fait foi — ne pas recopier de token périmé.

Non-négociables MentalKit (ne s'héritent pas du CLAUDE.md racine, s'appliquent ici) :

- **Crise 3114** : `<a href="tel:3114">` dans l'encart crise, en fin de flux, jamais un
  bandeau saturé collant en tête.
- **Aucune gamification**, aucune analytics, aucun cookie, **aucun CDN tiers** (polices
  auto-hébergées) — détaillé plus bas.
- **WCAG AA**, clavier, cibles ≥ 44px, `prefers-reduced-motion`.
- **Français** ; **vouvoiement** (home est un portail qui parle du projet à un visiteur —
  « vous avez le droit de vérifier » ; charte §11.8).

## Stack technique

- **Framework** : Astro (dernière version stable)
- **Style** : CSS natif (pas de Tailwind — la palette est trop spécifique, les tokens CSS sont plus lisibles ici). Pas de librairie UI.
- **Déploiement cible** : statique (`astro build` → dossier `dist/`)
- **Pas de JS côté client** sauf si strictement nécessaire (pas de React, pas de Vue)
- **Responsive** : mobile-first
- **Polices auto-hébergées** — voir la section Typographie. Aucune requête vers Google Fonts (projet santé mentale : ne rien faire fuiter vers un tiers).

---

## Direction artistique — « Éditorial illustré »

La direction est un **index éditorial illustré** : le vocabulaire visuel d'une revue (filets horizontaux, petites capitales espacées, grande serif, index numéroté) réchauffé par des **illustrations au trait** et une palette chaude à cinq accents.

### Références

- **petitemu.fr** — la référence FR sur la santé mentale / handicap invisible. Sa chaleur vient de ses **illustrations**, pas de sa palette. C'est le levier principal.
- **maisonperchee.org** — illustrations douces, ton humain, non clinique.

### Le principe directeur

**La chaleur vient du dessin, pas de la couleur ajoutée partout.** Ne pas teinter chaque élément — cela aplatit la hiérarchie. La couleur est concentrée dans les illustrations et quelques accents précis ; le reste est encre sur papier.

### Tokens de couleur

```css
:root {
  /* Encre */
  --ink:      #211F1C;  /* titres, texte principal */
  --ink-2:    #57544C;  /* corps de texte */
  --ink-3:    #6B6559;  /* labels, légendes, métadonnées (AA sur les quatre fonds) */

  /* Papier — ivoire chaud, PAS de crème gris-vert */
  --paper:    #FDFBF6;  /* fond principal */
  --band:     #F0E4CE;  /* bandeau sable (section « Pourquoi ces outils existent ») */

  /* Cinq accents — utilisés dans les illustrations et les liens */
  --brique:   #A8452F;  /* accent principal : italique du titre, 3114, logo */
  --ocre:     #D9A03C;
  --foret:    #3F6B4A;
  --prune:    #6E4A63;
  --ciel:     #5B7FA3;

  /* Fonds de médaillons d'illustration (teintes très pâles des accents) */
  --med-foret: #E6EFE8;
  --med-prune: #EFE7ED;
  --med-brique:#F6E5E1;
  --med-ocre:  #F7EEDC;

  --rule: rgba(33,31,28,0.12);
}
```

Attribution des accents par outil : Brise-Glace → forêt, Wiki → prune, RétaPhilo → brique, NutriGuide → ocre. Le ciel est en réserve pour les illustrations.

### Typographie

- **Titres** : **Newsreader** (serif variable). Auto-hébergée, weights 400 / 500 / 600 + italique 500.
- **Corps** : **Inter** (sans-serif variable). Auto-hébergée, weights 400 / 500.
- Deux familles maximum.

**Point critique — poids du titre** : le h1 doit être en **weight 500**, pas 400. En weight 400 à grande taille, les fûts de Newsreader sont trop fins et le titre semble reculer dans le fond, surtout à côté de la ligne en italique coloré qui est visuellement plus dense. Vérifier que les deux lignes du h1 ont la même présence.

Échelle :

| Élément | Police | Taille | Weight |
|---|---|---|---|
| h1 hero | Newsreader | 43px (desktop) / 30px (mobile) | 500 |
| h1 hero, 2e ligne | Newsreader italic | idem | 500, couleur brique |
| Citation « J'ai construit… » | Newsreader italic | 24px | 500 |
| Noms d'outils | Newsreader | 23px | 500 |
| Titres d'engagements | Newsreader | 18px | 500 |
| Logo « MentalKit » | Newsreader | 19px | 600 |
| Corps intro | Inter | 15px, line-height 1.7 | 400 |
| Descriptions d'outils | Inter | 13.5px, line-height 1.6 | 400 |
| Labels de section | Inter | 11px, uppercase, letter-spacing 0.15em | 500 |
| Métadonnées / footer | Inter | 11–12.5px | 400 |

---

## Illustrations

**C'est l'élément qui fait la différence.** Sans illustrations, la page retombe dans le template.

### Ce qui est demandé

Des **illustrations SVG au trait**, inline dans le HTML (pas de fichiers externes, pas de sprite) :

1. **Marque du logo** (24×24) — petite forme organique, arche + feuilles, en brique/forêt/ocre
2. **Composition du hero** (~180×160) — forme organique abstraite : une tige avec feuilles, un cercle sable, une courbe. Asymétrique, pas centrée.
3. **Un médaillon par outil** (48×48) — cercle de fond dans la teinte pâle de l'accent de l'outil, avec un pictogramme au trait dessus :
   - Brise-Glace → bulle de conversation avec deux points
   - Wiki → livre ouvert
   - RétaPhilo → tracé d'humeur en ligne brisée
   - NutriGuide → bol
4. **Visage dessiné** (~96×110) dans la section « Pourquoi ces outils existent » — visage simple, sourcils, sourire discret, deux points ocre de part et d'autre. C'est ce qui porte la présence humaine.
5. **Trois petits pictos** (30×30) pour la section « Ce qui ne changera pas »

### Style graphique

- Trait de 1.8 à 2.4px, `stroke-linecap="round"`, `stroke-linejoin="round"`
- Formes organiques, légèrement irrégulières — pas de géométrie parfaite, pas de grille
- Deux ou trois couleurs par illustration maximum
- Aucun dégradé, aucune ombre
- `aria-hidden="true"` sur toutes les illustrations décoratives

### Avertissement à transmettre

Les SVG produits sont des **placeholders**. La version finale nécessitera un jeu d'illustrations cohérent réalisé par une illustratrice, ou une banque au trait sous licence libre. Les SVG sont isolés dans `src/components/illustrations/` (un composant par illustration) pour être remplaçables sans toucher au layout.

---

## Structure de page

```
┌──────────────────────────────────────────────────────┐
│ HEADER — marque SVG + « MentalKit » | label droite   │
│ filet bas                                             │
├──────────────────────────────────────────────────────┤
│ HERO — grille 1fr / 180px                            │
│  gauche : label brique uppercase                      │
│           h1 deux lignes (2e en italique brique)      │
│  droite : composition SVG organique                   │
│  dessous : paragraphe intro (max 430px)               │
├──────────────────────────────────────────────────────┤
│ INDEX DES OUTILS                                      │
│  en-tête : « L'index des outils » | « Quatre, pour   │
│            l'instant » — filet 2px sous l'en-tête     │
│  lignes : grille 62px / 1fr / 120px                   │
│           médaillon | nom + description | méta + lien │
│           filet 1px entre chaque ligne                │
├──────────────────────────────────────────────────────┤
│ POURQUOI CES OUTILS EXISTENT — fond --band            │
│  grille 96px / 1fr : visage dessiné | citation +      │
│  paragraphe + signature                               │
├──────────────────────────────────────────────────────┤
│ CE QUI NE CHANGERA PAS — 3 colonnes                   │
│  picto + titre serif + paragraphe                     │
├──────────────────────────────────────────────────────┤
│ AVERTISSEMENT + CRISE — grille 1fr / 240px            │
│  gauche : « Ces outils ne remplacent personne. »      │
│  droite : encart bordé brique, 3114                   │
├──────────────────────────────────────────────────────┤
│ FOOTER — une ligne, mention légale | lien GitHub      │
└──────────────────────────────────────────────────────┘
```

### Ce qui remplace les cartes

**Pas de cartes blanches à coins arrondis avec ombre.** L'index utilise des **filets horizontaux** — vocabulaire de revue, non de app store. Avantage pratique : à quinze outils la liste reste lisible, là où quinze cartes font un mur.

---

## Contenu rédactionnel

Reprendre ces textes tels quels — ils sont travaillés.

### Header
- Label droite : `Outils libres · FR`

### Hero
- Surtitre : `LA BOÎTE À OUTILS DU RÉTABLISSEMENT`
- h1 ligne 1 : `Le rétablissement n'est pas un chemin.`
- h1 ligne 2 (italique brique) : `C'est un outillage.`
- Intro : `Des applications gratuites, libres et sans collecte, conçues par des personnes directement concernées. Pas un laboratoire. Pas une startup. Pas un abonnement.`

### Index
- Label gauche : `L'INDEX DES OUTILS`
- Label droite : `QUATRE, POUR L'INSTANT`

### Pourquoi ces outils existent
- Label : `POURQUOI CES OUTILS EXISTENT`
- Citation : `J'ai construit ces outils parce que j'en avais besoin.`
- Paragraphe : `Chacun répond à un moment précis où rien d'existant ne m'aidait. Ils sont gratuits parce que le rétablissement ne devrait pas dépendre d'un abonnement, et ouverts parce que vous avez le droit de vérifier ce qui tourne sur votre téléphone.`
- Signature : `Alexandre — développeur`

### Ce qui ne changera pas
- **Gratuit, sans condition** — `Pas de version premium, pas de fonctionnalité bloquée, pas de mur d'inscription.`
- **Sans mesure de vous** — `Aucun score, aucune série à tenir. Un jour sans n'est jamais un échec.`
- **Code ouvert, vérifiable** — `Tout est public. Lisez-le, auditez-le, hébergez-le ailleurs si vous préférez.`

### Avertissement
- `Ces outils ne remplacent personne.` (serif italique)
- `Ni un thérapeute, ni un médecin, ni un proche. Ils sont là pour les intervalles.`

### Encart crise
- Label : `EN CAS DE CRISE`
- `3114` (serif, 27px, weight 600, brique)
- `Prévention du suicide. Gratuit, 24h/24.`

### Footer
- `Projet personnel, open source, non commercial.`
- `Code source ↗` (lien GitHub, placeholder `#`)

---

## Données des apps

```typescript
// src/data/apps.ts

export type Platform = 'pwa' | 'web' | 'android' | 'ressource'
export type Status = 'live' | 'soon'
export type Accent = 'foret' | 'prune' | 'brique' | 'ocre' | 'ciel'

export type App = {
  slug: string
  name: string
  description: string
  meta: string          // affiché en métadonnée à droite
  cta: string           // libellé du lien
  accent: Accent
  platform: Platform
  status: Status
  url?: string
}
```

**Cas `status: 'soon'`** : médaillon en gris neutre, texte en `--ink-3`, pas de lien (`<div>` et non `<a>`, pas de `tabindex`), mention `Bientôt` à la place du `cta`.

**Note plateformes hétérogènes** : RétaPhilo est une app Android native — son sous-domaine héberge une page de présentation, pas l'app. Le libellé « Découvrir » et la méta « Android · hors-ligne » évitent la surprise au clic.

---

## Espacement

- Padding horizontal : 36px desktop / 20px mobile
- Hero : 44px top, 40px avant l'index
- Lignes d'index : 26px de padding vertical
- Bandeau sable : 40px de padding, 44px de marge au-dessus
- Sections : 44px de padding vertical

---

## Dark mode

Secondaire, via `prefers-color-scheme: dark`. Le mode clair est la priorité — ne pas y passer plus de temps que nécessaire.

```css
@media (prefers-color-scheme: dark) {
  :root {
    --paper: #1B1A17;
    --band:  #2A2621;
    --ink:   #F0EDE6;
    --ink-2: #B5B1A7;
    --ink-3: #A6A196;
    --rule:  rgba(240,237,230,0.12);
    /* accents : éclaircir légèrement pour tenir sur fond sombre */
    --brique: #D4694F;
    --ocre:   #E5B45C;
    --foret:  #6A9B74;
    --prune:  #9C7391;
    --ciel:   #7FA3C4;
  }
}
```

Les fonds de médaillons doivent être re-dérivés en versions sombres (teintes désaturées des accents), pas conservés en pâle.

---

## Accessibilité

- Contraste WCAG AA sur tous les textes. `--ink-3` (`#6B6559` clair / `#A6A196` sombre) est conforme AA sur **les quatre fonds** de la charte (`paper`, `band`, `surface`, `card`) — toute nouvelle couleur de texte se vérifie contre les quatre, dans les deux modes.
- Le h1 en weight 500 est un choix de lisibilité, pas seulement esthétique — ne pas le réduire à 400.
- HTML sémantique : `<main>`, `<section>`, `<nav>`, `<footer>`, un seul `<h1>`
- `lang="fr"` sur `<html>`
- Navigation clavier complète sur les lignes-liens ; focus visible
- Le numéro 3114 est un `<a href="tel:3114">`
- Toutes les illustrations décoratives en `aria-hidden="true"`
- `prefers-reduced-motion` : désactiver les transitions de hover
- Cibles tactiles ≥ 44px sur les lignes d'index en mobile

---

## Ce qu'il ne faut PAS faire

- Pas de cartes blanches arrondies avec ombre — l'index est en filets
- Pas d'emojis (les illustrations SVG les remplacent)
- Pas de fond sombre par défaut
- Pas de témoignages ou social proof inventés
- Pas de promesses thérapeutiques
- Pas de gamification (streaks, badges, scores, séries)
- Pas d'analytics, pas de cookies, pas de bannière de consentement
- Pas de requête vers un CDN tiers (polices auto-hébergées)
- Pas de lien vers un profil personnel ni vers les pages d'intervention de l'auteur — la signature « Alexandre — développeur » suffit
- Pas de dépendance inutile

---

## Notes d'implémentation

- Polices : les fichiers woff2 de Newsreader (400/500/600 + italique 500) et Inter (400/500) sont **auto-hébergés dans `public/fonts/`** et servis depuis le domaine du site. Ils ont été téléchargés une seule fois, à la main, au moment de l'intégration (leur origine amont était Google Fonts) ; **cette origine ne concerne que la récupération initiale des fichiers, jamais l'exécution.** À l'exécution, **aucune requête ne sort vers un CDN ou un tiers** : le navigateur de l'utilisateur final ne charge les polices que depuis `public/fonts/`. Ce n'est donc pas une dépendance runtime à Google. Si ces fichiers venaient à manquer, la pile de secours (`Georgia`/système) prend le relais via le `font-family` fallback.
- Illustrations : dossier `src/components/illustrations/`, un composant par dessin (`Logo.astro`, `HeroComposition.astro`, `Medallion.astro`, `Face.astro`, pictos). Voir l'avertissement de la section Illustrations ci-dessus.
