# MentalKit — Portail

Landing page statique du hub [mentalkit.fr](https://mentalkit.fr) : la référence
francophone des outils numériques **gratuits, libres et privacy-first** pour le
rétablissement en santé mentale. Elle liste les applications de l'écosystème, chacune
hébergée sur son propre sous-domaine.

Projet personnel, open source, non commercial, non médical. Non affilié à un organisme
de santé.

## Stack

- **[Astro](https://astro.build)** (site statique, `dist/`)
- **CSS natif** (pas de Tailwind, pas de librairie UI)
- **Zéro JS côté client**, zéro analytics, zéro cookie, zéro CDN tiers
- **Polices auto-hébergées** (`public/fonts/`) — aucune requête sortante à l'exécution
- TypeScript en mode `strict`

## Prérequis

- **Node.js** — la version est figée par [`.nvmrc`](.nvmrc) (`lts/jod`, soit Node 22).
  Avec [nvm](https://github.com/nvm-sh/nvm) : `nvm install && nvm use`.
- **npm** (fourni avec Node).

Aucun service externe n'est requis pour développer ou builder le site. Un token Cloudflare
n'est nécessaire que pour le déploiement (voir [Configuration](#configuration)).

## Démarrage

```bash
nvm use            # lit .nvmrc → Node 22
npm install
npm run dev        # serveur de dev → http://localhost:4321
```

| Commande          | Effet                                          |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Serveur de développement                       |
| `npm run build`   | Build statique → `dist/`                       |
| `npm run preview` | Prévisualise le build de production            |
| `npm run check`   | Audite le build `dist/` (voir [Audits](#audits-et-vérifications)) |

## Structure

```
src/
├── pages/index.astro        # la page unique
├── layouts/Layout.astro     # <head>, langue, styles globaux
├── data/apps.ts             # SOURCE DE VÉRITÉ des apps listées
├── components/illustrations/ # SVG inline, un composant par dessin
└── styles/global.css        # tokens de design + styles de page
public/
├── fonts/                   # Newsreader + Inter, auto-hébergées
└── favicon.svg
```

### Ajouter ou modifier une app

Tout passe par [`src/data/apps.ts`](src/data/apps.ts). Chaque entrée est typée (`App`) :
un `slug`, un `name`, une `description`, une `meta`, un `cta`, un `accent`
(`foret` / `prune` / `brique` / `ocre` / `ciel`), une `platform`, un `status`
(`live` / `soon`) et une `url` optionnelle.

Une app en `status: 'soon'` s'affiche en gris neutre, sans lien.

### Illustrations

Les SVG de [`src/components/illustrations/`](src/components/illustrations/) sont des
**placeholders** au trait, inline dans le HTML. Ils sont isolés (un composant par dessin)
pour être remplacés sans toucher au layout, quand un jeu d'illustrations définitif sera
réalisé.

## Non-négociables

Avant toute modification visuelle ou éditoriale, lire **[`CLAUDE.md`](CLAUDE.md)** — il
fait foi pour la direction artistique, le contenu rédactionnel et les contraintes. Les
points structurants :

- **Design system canonique** : `../design-system.md` (charte de l'écosystème). Les tokens
  sont reportés dans `src/styles/global.css` ; en cas de divergence, la charte fait foi.
- **Accessibilité WCAG AA** : contraste, navigation clavier, focus visible, cibles ≥ 44px,
  `prefers-reduced-motion`.
- **Sécurité émotionnelle** : aucune gamification (streaks, scores, badges), aucun contenu
  déclencheur, aucune captation d'attention.
- **Crise 3114** : `<a href="tel:3114">` dans l'encart crise, jamais un bandeau collant.
- **Français, vouvoiement.**

## Audits et vérifications

Le garde-fou « zéro tiers » n'est pas une consigne : c'est du code, appliqué à deux moments.

- **`npm run check`** — lance [`scripts/check-build.sh`](scripts/check-build.sh) sur le
  HTML de `dist/` après un build. Il échoue si le lien de crise `tel:3114` manque, si un
  hôte tiers apparaît (Google Fonts, CDN, analytics…), si une ressource externe est
  chargée, ou si une page a plus d'un `<h1>`.

  ```bash
  npm run build && npm run check
  ```

- **Hook `Stop`** — [`.claude/hooks/no-third-party.sh`](.claude/hooks/no-third-party.sh)
  scanne `src/` et `public/` (hors `public/fonts/`) au fil de l'eau. Les deux scripts
  partagent la même liste de motifs interdits : modifier l'un impose de mettre l'autre à jour.

- **Audit visuel** — la commande `/visual-check` et l'agent `mentalkit-ds-reviewer`
  (dossier `.claude/`) confrontent le rendu (desktop/mobile, clair/sombre) aux tokens de
  `../design-system.md` et aux ratios WCAG.

> Ce projet n'a pas de suite de tests unitaires ni de linter dédié : les invariants sont
> vérifiés par les audits ci-dessus.

## Configuration

Aucune variable d'environnement n'est nécessaire pour le développement ou le build.

Le **déploiement** via Cloudflare Tunnel en requiert une, décrite dans
[`.env.example`](.env.example) :

| Variable       | Requis pour | Description                                                                 |
| -------------- | ----------- | --------------------------------------------------------------------------- |
| `TUNNEL_TOKEN` | déploiement | Token du tunnel Cloudflare dédié à MentalKit. **Secret** — jamais versionné. |

```bash
cp .env.example .env   # puis renseigner TUNNEL_TOKEN
```

## Déploiement

Statique : `npm run build` produit `dist/`, servi par n'importe quel hébergeur de fichiers.

La cible de production (Docker + Caddy + Cloudflare Tunnel sur Unraid) est documentée dans
**[`README.deploy.md`](README.deploy.md)**.

## Contribution

Projet personnel, mais les corrections et suggestions sont bienvenues.

1. **Lire [`CLAUDE.md`](CLAUDE.md)** avant toute modification visuelle ou éditoriale : il
   fait foi pour la posture, la charte et les contraintes.
2. Respecter les [Non-négociables](#non-négociables) — ils sont vérifiés automatiquement.
3. Avant de proposer un changement : `npm run build && npm run check` doit passer.
4. Contenu en **français**, **vouvoiement**.

## Licence

[À COMPLÉTER] — aucun fichier `LICENSE` n'est présent dans le dépôt. Le projet se déclare
« open source » (voir en-tête) ; préciser ici la licence retenue.

## Auteur

**Alexandre** — développeur.
