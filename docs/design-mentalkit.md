# Design — Landing MentalKit

Référence de conception de la landing. **Chargée à la demande** pendant le travail de
design ou d'intégration, pas à chaque session. Le `CLAUDE.md` ne contient que les
non-négociables ; tout le reste est ici.

> **Tokens canoniques :** `../design-system.md` fait foi. Les valeurs reproduites ci-dessous
> sont une **copie de travail** pour la lecture ; en cas de divergence, la charte gagne, et
> `src/styles/global.css` est l'implémentation. Ne pas corriger un token ici sans le
> corriger d'abord dans la charte.

---

## Direction artistique — « Éditorial illustré »

Un **index éditorial illustré** : le vocabulaire visuel d'une revue (filets horizontaux,
petites capitales espacées, grande serif, index numéroté) réchauffé par des
**illustrations au trait** et une palette chaude à cinq accents.

### Références

- **petitemu.fr** — référence FR sur la santé mentale / handicap invisible. Sa chaleur
  vient de ses **illustrations**, pas de sa palette. C'est le levier principal.
- **maisonperchee.org** — illustrations douces, ton humain, non clinique.

### Principe directeur

**La chaleur vient du dessin, pas de la couleur ajoutée partout.** Ne pas teinter chaque
élément — cela aplatit la hiérarchie. La couleur est concentrée dans les illustrations et
quelques accents précis ; le reste est encre sur papier.

---

## Palette (copie de travail — charte fait foi)

```css
:root {
  /* Encre */
  --ink:      #211F1C;  /* titres, texte principal */
  --ink-2:    #57544C;  /* corps de texte */
  --ink-3:    #6B6559;  /* labels, légendes, métadonnées (AA sur les quatre fonds) */

  /* Papier — ivoire chaud, PAS de crème gris-vert */
  --paper:    #FDFBF6;  /* fond principal */
  --band:     #F0E4CE;  /* bandeau sable (« Pourquoi ces outils existent ») */

  /* Cinq accents — utilisés dans les illustrations et les liens */
  --brique:   #A8452F;  /* accent principal : italique du titre, 3114, logo */
  --ocre:     #D9A03C;
  --foret:    #3F6B4A;
  --prune:    #6E4A63;
  --ciel:     #5B7FA3;

  /* Fonds de médaillons (teintes très pâles des accents) */
  --med-foret: #E6EFE8;
  --med-prune: #EFE7ED;
  --med-brique:#F6E5E1;
  --med-ocre:  #F7EEDC;

  --rule: rgba(33,31,28,0.12);
}
```

### Attribution des accents par outil

| Outil | Accent |
|---|---|
| Brise-Glace | forêt |
| Wiki | prune |
| RétaPhilo | brique |
| NutriGuide | ocre |
| Fictions | teal (6e accent, charte §2.2) |

Le **ciel** est en réserve pour les illustrations.

---

## Typographie

- **Titres** : **Newsreader** (serif variable). Auto-hébergée, weights 400 / 500 / 600
  + italique 500.
- **Corps** : **Inter** (sans-serif variable). Auto-hébergée, weights 400 / 500.
- Deux familles maximum.

### Échelle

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

### ⚠️ Gotcha — poids du titre

Le h1 doit être en **weight 500, pas 400**. En weight 400 à grande taille, les fûts de
Newsreader sont trop fins : le titre semble reculer dans le fond, surtout à côté de la
ligne en italique coloré qui est visuellement plus dense. Vérifier que les **deux lignes
du h1 ont la même présence**. C'est un choix de lisibilité, pas seulement esthétique — ne
pas le réduire à 400.

---

## Illustrations

**C'est l'élément qui fait la différence.** Sans illustrations, la page retombe dans le
template.

### Inventaire

Des **SVG au trait, inline** dans le HTML (pas de fichiers externes, pas de sprite) :

1. **Marque du logo** (24×24) — petite forme organique, arche + feuilles, en
   brique/forêt/ocre.
2. **Composition du hero** (~180×160) — forme organique abstraite : tige avec feuilles,
   cercle sable, courbe. Asymétrique, pas centrée.
3. **Un médaillon par outil** (48×48) — cercle de fond dans la teinte pâle de l'accent de
   l'outil, avec un pictogramme au trait :
   - Brise-Glace → bulle de conversation avec deux points
   - Wiki → livre ouvert
   - RétaPhilo → tracé d'humeur en ligne brisée
   - NutriGuide → bol
   - Fictions → écran avec symbole lecture
4. **Visage dessiné** (~96×110) dans « Pourquoi ces outils existent » — visage simple,
   sourcils, sourire discret, deux points ocre de part et d'autre. C'est ce qui porte la
   présence humaine.
5. **Trois petits pictos** (30×30) pour « Ce qui ne changera pas ».

### Style graphique

- Trait de 1.8 à 2.4px, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- Formes organiques, légèrement irrégulières — pas de géométrie parfaite, pas de grille.
- Deux ou trois couleurs par illustration maximum.
- Aucun dégradé, aucune ombre.
- `aria-hidden="true"` sur toutes les illustrations décoratives.

### ⚠️ Placeholders

Les SVG produits sont des **placeholders**. La version finale nécessitera un jeu cohérent
réalisé par une illustratrice, ou une banque au trait sous licence libre. Les SVG sont
isolés dans `src/components/illustrations/` (un composant par illustration :
`Logo.astro`, `HeroComposition.astro`, `Medallion.astro`, `Face.astro`, pictos) pour être
remplaçables sans toucher au layout.

---

## Structure de page

> **Refonte DA (2026-09-28).** La page a été repensée en une composition éditoriale plus
> affirmée (« atelier + boîte à outils + manifeste »), à **tokens couleur inchangés**. Les
> principaux écarts avec la version précédente sont notés ci-dessous.

```
┌──────────────────────────────────────────────────────┐
│ HEADER — logo SVG + « MENTALKIT » | nav ancres +      │
│ FR + « Code source ↗ » + ThemeToggle · filet bas      │
├──────────────────────────────────────────────────────┤
│ HERO — grille 1fr / 220px                             │
│  gauche : overline brique · h1 XXL deux lignes (2e    │
│           italique brique) · intro · 2 CTA            │
│  droite : composition SVG dans un cadre « MODULE »    │
├──────────────────────────────────────────────────────┤
│ OUTILS (#outils) — en-tête label/label + filet 2px    │
│  titre display « 05 outils. / À utiliser… »           │
│  GRILLE 2 colonnes de cartes sobres à filet (voir plus bas)  │
├──────────────────────────────────────────────────────┤
│ MANIFESTE (#pourquoi) — fond --band                   │
│  titre « Je n'ai pas construit une plateforme… »      │
│  triade en négation · 4 principes éditoriaux (2×2)    │
│  clôture : visage + message central + signature       │
├──────────────────────────────────────────────────────┤
│ OPEN SOURCE (#code) — grille 1fr / 300px              │
│  gauche : « Regardez sous le capot. » + CTA           │
│  droite : « spec-sheet » à filets, labels monospace   │
├──────────────────────────────────────────────────────┤
│ AIDE / CRISE — grille 1fr / 260px                     │
│  gauche : « Besoin d'aide maintenant ? » + rappel     │
│  droite : encart bordé brique, 3114 (tel:)            │
├──────────────────────────────────────────────────────┤
│ FOOTER — marque + baseline | nav liens · filet ·      │
│         mention légale | « Fait avec l'expérience… »   │
└──────────────────────────────────────────────────────┘
```

### Les outils — cartes sobres à filet (écart assumé avec §11.3)

La charte fait de l'**index en filets** le vocabulaire par défaut des listes. Sur cette
page, les cinq outils sont présentés en **cartes sobres à filet** : c'est un écart
**assumé et borné**, décidé pour cette landing (identité « boîte à outils » plus affirmée).

Contrat de ces cartes, pour rester dans l'esprit de la charte (sobriété, pas d'App Store) :

- Bordure **fine** 1px `--rule`, radius `--radius-card` (14px), **aucune ombre portée**.
- Contenu : numéro `01` (monospace) · médaillon accent · nom (Newsreader 24px) · tagline
  italique accent · description · label technique monospace (type · plateforme) · lien.
- **Hover** : la bordure prend l'accent de l'outil et la flèche du lien glisse de 4px. La
  carte **ne se soulève pas**, ne se teinte pas de couleur pleine, ne change pas de fond.
- `status: 'soon'` : fond `--surface`, texte `--ink-3`, pas de lien.

> Ce vocabulaire est **local à la landing**. Les listes longues de l'écosystème (Wiki…)
> restent en index en filets. Le test « dizaines d'items → index » (§11.3) n'est pas
> franchi ici : cinq outils tiennent en cartes sans faire un mur.

---

## Espacement

- Padding horizontal : 36px desktop / 20px mobile
- Hero : 44px top, 40px avant l'index
- Lignes d'index : 26px de padding vertical
- Bandeau sable : 40px de padding, 44px de marge au-dessus
- Sections : 44px de padding vertical

---

## Dark mode

Secondaire, via `prefers-color-scheme: dark`. **Le mode clair est la priorité** — ne pas
y passer plus de temps que nécessaire.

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

> **Gotcha :** les fonds de médaillons doivent être **re-dérivés** en versions sombres
> (teintes désaturées des accents), pas conservés en pâle.

---

## Accessibilité (détail)

- Contraste WCAG AA sur tous les textes. `--ink-3` (`#6B6559` clair / `#A6A196` sombre)
  est conforme AA sur **les quatre fonds** de la charte (`paper`, `band`, `surface`,
  `card`) — toute nouvelle couleur de texte se vérifie contre les quatre, dans les deux
  modes.
- HTML sémantique : `<main>`, `<section>`, `<nav>`, `<footer>`, un seul `<h1>`.
- `lang="fr"` sur `<html>`.
- Navigation clavier complète sur les lignes-liens ; focus visible.
- Le numéro 3114 est un `<a href="tel:3114">`.
- Toutes les illustrations décoratives en `aria-hidden="true"`.
- `prefers-reduced-motion` : désactiver les transitions de hover.
- Cibles tactiles ≥ 44px sur les lignes d'index en mobile.

---

## Données des apps

```typescript
// src/data/apps.ts
export type Platform = 'pwa' | 'web' | 'android' | 'ressource'
export type Status   = 'live' | 'soon'
export type Accent   = 'foret' | 'prune' | 'brique' | 'ocre' | 'ciel'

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

- **`status: 'soon'`** : médaillon en gris neutre, texte en `--ink-3`, **pas de lien**
  (`<div>` et non `<a>`, pas de `tabindex`), mention `Bientôt` à la place du `cta`.
- **Plateformes hétérogènes** : RétaPhilo est une app Android native — son sous-domaine
  héberge une page de présentation, pas l'app. Le libellé « Découvrir » et la méta
  « Android · hors-ligne » évitent la surprise au clic.

---

## Contenu rédactionnel (source)

**Reprendre ces textes tels quels** — ils sont travaillés. Extractible vers
`src/data/content.ts` le moment venu.

**Header** — label droite : `Outils libres · FR`

**Hero**
- Surtitre : `LA BOÎTE À OUTILS DU RÉTABLISSEMENT`
- h1 ligne 1 : `Le rétablissement n'est pas un chemin.`
- h1 ligne 2 (italique brique) : `C'est un outillage.`
- Intro : `Des applications gratuites, libres et sans collecte, conçues par des personnes directement concernées. Pas un laboratoire. Pas une startup. Pas un abonnement.`

**Index** — label gauche : `L'INDEX DES OUTILS` · label droite : `CINQ, POUR L'INSTANT`

**Pourquoi ces outils existent**
- Label : `POURQUOI CES OUTILS EXISTENT`
- Citation : `J'ai construit ces outils parce que j'en avais besoin.`
- Paragraphe : `Chacun répond à un moment précis où rien d'existant ne m'aidait. Ils sont gratuits parce que le rétablissement ne devrait pas dépendre d'un abonnement, et ouverts parce que vous avez le droit de vérifier ce qui tourne sur votre téléphone.`
- Signature : `Alexandre — développeur`

**Ce qui ne changera pas**
- **Gratuit, sans condition** — `Pas de version premium, pas de fonctionnalité bloquée, pas de mur d'inscription.`
- **Sans mesure de vous** — `Aucun score, aucune série à tenir. Un jour sans n'est jamais un échec.`
- **Code ouvert, vérifiable** — `Tout est public. Lisez-le, auditez-le, hébergez-le ailleurs si vous préférez.`

**Avertissement**
- `Ces outils ne remplacent personne.` (serif italique)
- `Ni un thérapeute, ni un médecin, ni un proche. Ils sont là pour les intervalles.`

**Encart crise**
- Label : `EN CAS DE CRISE`
- `3114` (serif, 27px, weight 600, brique)
- `Prévention du suicide. Gratuit, 24h/24.`

**Footer**
- `Projet personnel, open source, non commercial.`
- `Code source ↗` (lien GitHub, placeholder `#`)

---

## À ne pas faire (spécifique design)

- Pas de cartes blanches arrondies avec ombre — l'index est en filets.
- Pas d'emojis (les illustrations SVG les remplacent).
- Pas de fond sombre par défaut.
- Pas de témoignages ou social proof inventés.
- Pas de promesses thérapeutiques.

> Les interdits « tiers / analytics / cookies / gamification / polices externes » sont des
> **non-négociables** du `CLAUDE.md` et sont **vérifiés par les hooks** — inutile de les
> répéter ici.
