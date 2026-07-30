# Déploiement — portail MentalKit sur Unraid (Docker + Cloudflare Tunnel)

Le portail est un site **Astro statique**. La stack `docker-compose.yml` lance
deux conteneurs :

- **`mentalkit-home`** — build Astro + service statique par Caddy (HTTP interne)
- **`cloudflared`** — un tunnel Cloudflare **dédié** à ce site

Le TLS et le domaine `mentalkit.fr` sont gérés par Cloudflare. Aucun port n'est
ouvert sur la box ni publié sur l'hôte : cloudflared joint le site par son nom
de conteneur sur le réseau interne de la stack.

```
Internet ──HTTPS──> Cloudflare ──tunnel──> cloudflared ──HTTP──> mentalkit-home:80
                                          (même stack Docker)
```

> Ce tunnel est **distinct** de ton tunnel `my-journal` existant : chaque projet
> gère le sien, avec son propre token. Rien à modifier côté `my-journal`.

## Mise en place

### 1. Créer le tunnel dédié

Cloudflare **Zero Trust → Networks → Tunnels → Create a tunnel**, type
*Cloudflared*. Nommer p. ex. `mentalkit`, puis **copier son token**.

### 2. Renseigner le token

```bash
cp .env.example .env
nano .env        # coller  TUNNEL_TOKEN=...
```

`.env` est git-ignoré — le token n'est jamais versionné.

### 3. Router le domaine

Dans le tunnel → **Public Hostnames**, ajouter :

| Public hostname   | Service                     |
|-------------------|-----------------------------|
| `mentalkit.fr`    | `HTTP` `mentalkit-home:80`  |
| `www.mentalkit.fr` (option) | `HTTP` `mentalkit-home:80` |

Le service pointe sur le **nom du conteneur** (les deux sont sur le même réseau
de la stack). Le DNS est créé automatiquement par Cloudflare.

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
| `.env` (non versionné) | `TUNNEL_TOKEN` du tunnel dédié                          |

## Dépannage

- **502 côté Cloudflare** → le service doit être `mentalkit-home:80` (nom du
  conteneur, pas `localhost`). Vérifier que les deux conteneurs tournent :
  `docker compose ps`.
- **cloudflared ne se connecte pas** → token vide ou invalide.
  `docker compose config | grep -i tunnel_token` doit montrer une valeur ;
  sinon vérifier `.env`.
- **Tester le rendu du site seul** →
  `docker run --rm -p 8080:80 mentalkit-home:latest` puis ouvrir `localhost:8080`.
