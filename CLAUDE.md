# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# MentalKit (landing)

Hub d'applications web en santé mentale (`mentalkit.fr`), une app par sous-domaine
(ex. `briseglace.mentalkit.fr`). Cette landing est la porte d'entrée statique du hub.
Projet **personnel, open source, non commercial, non médical**, affilié à aucun organisme.

Positionnement : poser MentalKit comme la référence francophone des outils numériques
gratuits pour le rétablissement — affirmer une posture, pas lister un catalogue.

## Commandes

**Node géré par nvm** — un `.nvmrc` fige la version (`lts/jod`, soit Node 22). Avant toute
commande npm, activer la bonne version :

```bash
nvm use              # lit .nvmrc → Node 22 (installer d'abord : nvm install)
```

```bash
npm run dev          # serveur de dev
npm run build        # build statique → dist/
npm run preview      # prévisualise le build
npm run check        # audit du build (voir Non-négociables)
```

## Stack

Astro (dernière stable) · CSS natif (**pas de Tailwind ni de lib UI** — palette trop
spécifique, tokens CSS plus lisibles) · **pas de JS côté client** sauf strict besoin ·
mobile-first · déploiement statique (`dist/`).

## Architecture

**Page unique.** `src/pages/index.astro` est la seule route ; `src/layouts/Layout.astro`
porte le `<head>`, la langue et l'import de `src/styles/global.css`. Aucun routing, aucune
hydratation : Astro rend du HTML statique, le seul JS embarqué étant le `ThemeToggle`.

**`apps.ts` pilote le rendu.** La liste `apps: App[]` (`src/data/apps.ts`) est mappée sur
les cartes de la home. Chaque entrée porte un `accent` (`foret` / `prune` / `brique` /
`ocre` / `ciel`) qui devient une classe CSS — **ajouter un accent au type `Accent` impose
de définir les tokens correspondants dans `global.css`**, sinon la carte s'affiche sans
couleur. `status: 'soon'` rend une carte grise sans lien ; `url` est alors omise.

**Le garde-fou « zéro tiers » est du code, pas une consigne.** Deux scripts partagent la
même liste de motifs interdits (CDN, Google Fonts, analytics) :
- `.claude/hooks/no-third-party.sh` — hook `Stop` (câblé dans `.claude/settings.json`),
  scanne `src/` et `public/` (hors `public/fonts/`). Un match renvoie l'erreur à Claude
  avant qu'il rende la main.
- `scripts/check-build.sh` (`npm run check`) — audite le HTML de `dist/` après build :
  présence du `tel:3114`, aucun hôte tiers, aucune ressource externe chargée, un seul
  `<h1>` par page.

Modifier l'un des deux motifs impose de mettre à jour l'autre.

## Non-négociables

Ces quatre points sont **vérifiés automatiquement** (`.claude/hooks/no-third-party.sh`
au fil de l'eau, `npm run check` sur le build) — ce ne sont pas des vœux :

- **Zéro tiers au runtime** : aucun CDN, analytics, cookie ni bannière de consentement.
  Polices **auto-hébergées** dans `public/fonts/` (aucune requête vers Google Fonts ou
  autre — projet santé mentale, rien ne doit fuiter vers un tiers).
- **Crise** : `<a href="tel:3114">` présent, dans l'encart crise en **fin de flux**
  (jamais un bandeau saturé en tête).
- **WCAG AA** : contraste vérifié sur les quatre fonds de la charte, navigation clavier,
  cibles ≥ 44px, `prefers-reduced-motion`.
- **Langue** : français, **vouvoiement** (la home parle du projet à un visiteur).

## Où vit le détail — ne rien dupliquer ici

- **Tokens couleur / typo** → `../design-system.md` (**source de vérité**), reportés dans
  `src/styles/global.css`. En cas de divergence, la charte fait foi.
- **Direction artistique, structure de page, illustrations, espacement, dark mode,
  accessibilité détaillée** → `docs/design-mentalkit.md`.
- **Contenu éditorial verbatim** → `docs/design-mentalkit.md` (§ Contenu), extractible
  vers `src/data/content.ts`.
- **Données des apps + règle `status: 'soon'`** → `src/data/apps.ts`.

## À ne pas faire (rappels de posture)

Pas de gamification (streaks, badges, scores) · pas de témoignages ou social proof
inventés · pas de promesse thérapeutique · pas de lien vers un profil personnel ni vers
les pages d'intervention de l'auteur (la signature « Alexandre — développeur » suffit) ·
pas de dépendance inutile.

> Les *gotchas* visuels (poids du h1, dérivation des médaillons en dark mode…) sont notés
> au plus près du code concerné et dans `docs/design-mentalkit.md`, pas ici.
