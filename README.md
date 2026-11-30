# MentalKit · Portail

La page d'accueil de [mentalkit.fr](https://mentalkit.fr), qui rassemble des outils numériques gratuits et libres pour le rétablissement en santé mentale, en français.

Conçus par une personne concernée, pour des personnes concernées. Projet personnel, open source, non commercial et non médical, sans affiliation à un organisme de santé.

## Les outils

Chaque outil vit sur son propre sous-domaine et dans son propre dépôt.

| Outil | En bref | Dépôt |
|---|---|---|
| [Brise-Glace](https://briseglace.mentalkit.fr) | Des questions pour engager la conversation quand les mots ne viennent pas | [`brise-glace`](https://github.com/mental-kit/brise-glace) |
| [Wiki](https://wiki.mentalkit.fr) | Annuaire de ressources triées par des personnes concernées | [`annuaire`](https://github.com/mental-kit/annuaire) |
| [RétaPhilo](https://retaphilo.mentalkit.fr) | Journal d'humeur et relevé de pensées, chiffré sur l'appareil (Android) | — |
| [NutriGuide](https://nutriguide.mentalkit.fr) | Un compagnon pour penser l'alimentation autrement | [`nutri-guide`](https://github.com/mental-kit/nutri-guide) |
| Fictions (bientôt) | Séries, films et livres qui parlent de santé mentale | [`fictions`](https://github.com/mental-kit/fictions) |
| Jalons (bientôt) | Un parcours psychoéducatif en six séances | [`jalons`](https://github.com/mental-kit/jalons) |

## Principes

- **Aucun suivi** : pas d'analytics, pas de cookie, pas de CDN tiers. Les polices sont auto-hébergées, la page ne fait aucune requête vers un autre domaine.
- **Très peu de JavaScript** : deux petits scripts, pour la bascule clair/sombre et l'apparition des blocs au défilement. La page fonctionne entièrement sans.
- **Accessible** : WCAG AA, navigation au clavier, focus visible, cibles d'au moins 44 px, `prefers-reduced-motion` respecté.
- **Sans gamification** : pas de score, de série ni de badge, rien qui capte l'attention.
- **Accès crise** : le 3114 est joignable en un clic, dans un encart en fin de page, jamais dans un bandeau collant.

Ces règles ne sont pas que des intentions : `npm run check` fait échouer le build si l'une d'elles est enfreinte (voir plus bas).

## Développer

Prérequis : Node 22 (version figée dans [`.nvmrc`](.nvmrc)) et npm. Aucun service externe n'est nécessaire pour développer ou builder.

```bash
nvm use
npm install
npm run dev        # http://localhost:4321
```

| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build statique dans `dist/` |
| `npm run preview` | Prévisualise le build |
| `npm run check` | Audite le build (voir ci-dessous) |

**Stack** : [Astro](https://astro.build) en sortie statique, CSS natif (pas de Tailwind ni de librairie UI), TypeScript strict.

### Structure

```
src/
├── pages/index.astro          # la page unique
├── layouts/Layout.astro       # <head>, langue, thème
├── data/apps.ts               # liste des outils affichés (source de vérité)
├── components/                # bascule de thème, illustrations SVG inline
└── styles/global.css          # tokens de design et styles
public/
├── fonts/                     # Newsreader et Inter, auto-hébergées
└── favicon.svg
```

### Ajouter ou modifier un outil

Tout passe par [`src/data/apps.ts`](src/data/apps.ts). Chaque entrée est typée : `slug`, `name`, `tagline`, `description`, `accent`, `platform`, `status` (`live` ou `soon`) et `url`. Un outil en `soon` s'affiche en gris, sans lien.

### Vérifications

[`scripts/check-build.sh`](scripts/check-build.sh) analyse le HTML de `dist/` et échoue si le lien `tel:3114` manque, si un hôte tiers apparaît (Google Fonts, CDN, analytics…), si une ressource externe est chargée, ou si une page a plus d'un `<h1>`.

```bash
npm run build && npm run check
```

Le projet n'a pas de tests unitaires : ces invariants sont vérifiés par ce script. La direction artistique est décrite dans [`docs/design-mentalkit.md`](docs/design-mentalkit.md).

## Déploiement

`npm run build` produit un site statique, servi par n'importe quel hébergeur de fichiers. La configuration de production (Docker, Caddy, Cloudflare Tunnel) est dans [`README.deploy.md`](README.deploy.md). Le seul secret, `TUNNEL_TOKEN`, n'est jamais versionné (voir [`.env.example`](.env.example)).

## Contribuer

Les corrections et suggestions sont bienvenues : ouvrez une issue. Avant une pull request, `npm run build && npm run check` doit passer. Le contenu est en français, au vouvoiement.

## Licence

[MIT](LICENSE) · © 2026 Alexandre Lababsa
