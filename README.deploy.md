# Déploiement — portail MentalKit sur Unraid (Docker + Cloudflare Tunnel)

Le portail est un site **Astro statique**. La stack `docker-compose.yml` lance
deux conteneurs :

- **`mentalkit-home`** — build Astro + service statique par Caddy (HTTP interne)
- **`cloudflared`** — un tunnel Cloudflare **dédié** à ce site, en mode
  *locally-managed* (piloté par `cloudflared/config.yml`, pas par un token)

Le TLS et le domaine `mentalkit.fr` sont gérés par Cloudflare. Aucun port n'est
ouvert sur la box ni publié sur l'hôte : cloudflared joint le site par son nom
de conteneur sur le réseau interne de la stack.

```
Internet ──HTTPS──> Cloudflare ──tunnel──> cloudflared ──HTTP──> mentalkit-home:80
                                          (même stack Docker)
```

> Ce tunnel est **distinct** de ton tunnel `my-journal` existant : chaque projet
> gère le sien. Rien à modifier côté `my-journal`.

## Mise en place

Le tunnel est **locally-managed** : son routage est décrit dans
`cloudflared/config.yml` (versionné), et son identité vit dans un fichier de
credentials `cloudflared/<uuid>.json` (git-ignoré, présent seulement sur le
serveur). Pas de token.

### 1. Créer le tunnel (une seule fois)

Depuis une machine où `cloudflared` est authentifié (`cloudflared tunnel login`) :

```bash
cloudflared tunnel create mentalkit
```

Cela affiche l'**UUID** du tunnel et écrit `<uuid>.json` (par défaut sous
`~/.cloudflared/`). L'UUID actuel est déjà inscrit dans `cloudflared/config.yml`.

### 2. Déposer les credentials sur le serveur

Copier `<uuid>.json` dans le dossier `cloudflared/` de la stack, à côté de
`config.yml` :

```
cloudflared/
├── config.yml                                      # versionné
└── d0e69aef-3609-4509-809e-139e2abcc6c0.json       # git-ignoré (secret)
```

Le compose le monte en lecture seule sur `/etc/cloudflared`.

### 3. Router le domaine

```bash
cloudflared tunnel route dns mentalkit mentalkit.fr
cloudflared tunnel route dns mentalkit www.mentalkit.fr
```

Cela crée les CNAME côté Cloudflare. L'`ingress` de `config.yml` renvoie ces
deux hôtes vers `mentalkit-home:80` (nom du conteneur, même réseau), et tout le
reste vers un `404`.

### 4. Lancer

```bash
docker compose up -d --build
docker compose logs -f cloudflared     # "Registered tunnel connection" = OK
```

## Mettre à jour le site

```bash
git pull
docker compose up -d --build
```

## Fichiers

| Fichier              | Rôle                                                     |
|----------------------|----------------------------------------------------------|
| `Dockerfile`         | Multi-stage : build Astro (Node 22) → image Caddy HTTP    |
| `Caddyfile`          | Sert `/srv` en HTTP :80, en-têtes de sécurité, cache      |
| `docker-compose.yml` | Services `mentalkit-home` + `cloudflared`, réseau `web`   |
| `cloudflared/config.yml` | Routage du tunnel (`ingress`), versionné             |
| `cloudflared/<uuid>.json` (non versionné) | Credentials du tunnel — secret |

## Dépannage

- **502 côté Cloudflare** → le service doit être `mentalkit-home:80` (nom du
  conteneur, pas `localhost`). Vérifier que les deux conteneurs tournent :
  `docker compose ps`.
- **cloudflared ne se connecte pas** → credentials absents ou UUID divergent.
  Le fichier `cloudflared/<uuid>.json` doit exister et son nom correspondre au
  `tunnel:` de `config.yml`. `docker compose logs cloudflared` précise l'erreur
  (ex. « Couldn't read credentials file »).
- **Tester le rendu du site seul** →
  `docker run --rm -p 8080:80 mentalkit-home:latest` puis ouvrir `localhost:8080`.
