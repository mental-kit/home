# Déploiement — écosystème MentalKit sur Unraid (Docker + Cloudflare Tunnel)

Le portail est un site **Astro statique**. Son dépôt héberge aussi la **stack
d'infra partagée** : un **tunnel Cloudflare mutualisé** qui dessert tout
l'écosystème (le portail *et* les autres sites, chacun dans son propre dépôt).

Deux stacks distinctes vivent donc ici :

| Stack | Fichier compose | Contenu |
|-------|-----------------|---------|
| Site  | `docker-compose.yml` | `mentalkit-home` — build Astro + Caddy (HTTP interne) |
| Infra | `docker-compose.infra.yml` | `mentalkit-cloudflared` — le tunnel mutualisé |

Toutes les stacks (ce site, `annuaire/`, à venir…) se rejoignent par un réseau
Docker **externe partagé** nommé `mentalkit`. Le tunnel joint chaque site par
son nom de conteneur ; aucun port n'est publié sur l'hôte.

```
Internet ──HTTPS──> Cloudflare ──tunnel──> mentalkit-cloudflared ──HTTP──┬─> mentalkit-home:80
                                            (docker-compose.infra.yml)   ├─> wikiperche:80
                                                                          └─> … (autres sites)
                              réseau Docker externe "mentalkit"
```

## Mise en place

Le tunnel est **locally-managed** : son routage est décrit dans
`cloudflared/config.yml` (versionné), et son identité vit dans un fichier de
credentials `cloudflared/<uuid>.json` (git-ignoré, présent seulement sur le
serveur). Pas de token.

### 1. Le réseau partagé (une seule fois)

```bash
docker network create mentalkit
```

### 2. Créer le tunnel (une seule fois)

Depuis une machine où `cloudflared` est authentifié (`cloudflared tunnel login`) :

```bash
cloudflared tunnel create mentalkit
```

Cela affiche l'**UUID** du tunnel et écrit `<uuid>.json`. L'UUID actuel est déjà
inscrit dans `cloudflared/config.yml`.

### 3. Déposer les credentials sur le serveur

Copier `<uuid>.json` dans `cloudflared/`, à côté de `config.yml` :

```
cloudflared/
├── config.yml                                      # versionné (ingress de TOUS les sites)
└── d0e69aef-3609-4509-809e-139e2abcc6c0.json       # git-ignoré (secret)
```

### 4. Router les domaines

Un `route dns` par hostname servi par le tunnel :

```bash
cloudflared tunnel route dns mentalkit mentalkit.fr
cloudflared tunnel route dns mentalkit www.mentalkit.fr
cloudflared tunnel route dns mentalkit wiki.mentalkit.fr
```

L'`ingress` de `cloudflared/config.yml` renvoie chaque hôte vers le conteneur du
site correspondant, et tout le reste vers un `404`.

### 5. Lancer

Les **sites d'abord**, le **tunnel ensuite** (il joint des conteneurs qui doivent
déjà tourner) :

```bash
# le portail
docker compose up -d --build

# les autres sites, chacun dans son dépôt
cd ../annuaire && docker compose up -d --build && cd ../home

# enfin le tunnel mutualisé
docker compose -f docker-compose.infra.yml up -d
docker compose -f docker-compose.infra.yml logs -f   # "Registered tunnel connection" = OK
```

## Ajouter un site à l'écosystème

1. Le nouveau site expose un conteneur nommé (ex. `briseglace`) sur le réseau
   externe `mentalkit` (voir le `docker-compose.yml` de `annuaire/` comme modèle).
2. Ajouter une entrée d'ingress dans `cloudflared/config.yml` :
   ```yaml
   - hostname: briseglace.mentalkit.fr
     service: http://briseglace:80
   ```
3. `cloudflared tunnel route dns mentalkit briseglace.mentalkit.fr`
4. Relancer le tunnel : `docker compose -f docker-compose.infra.yml up -d`

## Mettre à jour

- **Un site** : dans son dépôt, `git pull && docker compose up -d --build`. Le
  tunnel n'a pas besoin d'être touché.
- **Le routage / le tunnel** : éditer `cloudflared/config.yml` puis
  `docker compose -f docker-compose.infra.yml up -d`.

## Fichiers

| Fichier              | Rôle                                                     |
|----------------------|----------------------------------------------------------|
| `Dockerfile`         | Multi-stage : build Astro (Node 22) → image Caddy HTTP    |
| `Caddyfile`          | Sert `/srv` en HTTP :80, en-têtes de sécurité, cache      |
| `docker-compose.yml` | Stack **site** : `mentalkit-home`, réseau `mentalkit`    |
| `docker-compose.infra.yml` | Stack **infra** : `mentalkit-cloudflared` (tunnel)  |
| `cloudflared/config.yml` | Routage mutualisé du tunnel (`ingress`), versionné   |
| `cloudflared/<uuid>.json` (non versionné) | Credentials du tunnel — secret |

## Dépannage

- **502 côté Cloudflare** → le `service:` d'ingress doit cibler le bon nom de
  conteneur (`mentalkit-home:80`, `wikiperche:80`…), et ce conteneur doit tourner
  sur le réseau `mentalkit`. Vérifier `docker network inspect mentalkit`.
- **« network mentalkit not found »** → `docker network create mentalkit` avant
  tout `up`.
- **cloudflared ne se connecte pas** → credentials absents ou UUID divergent.
  `cloudflared/<uuid>.json` doit exister et son nom correspondre au `tunnel:` de
  `config.yml`. `docker compose -f docker-compose.infra.yml logs cloudflared`.
- **Un site n'est pas joignable mais le tunnel tourne** → le tunnel a peut-être
  démarré avant le site. Relancer `docker compose -f docker-compose.infra.yml up -d`
  une fois le site up.
- **Tester le rendu du portail seul** →
  `docker run --rm -p 8080:80 mentalkit-home:latest` puis ouvrir `localhost:8080`.
