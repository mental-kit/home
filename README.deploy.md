# Déploiement — portail MentalKit sur Unraid (Docker + Cloudflare Tunnel)

Le portail est un site **Astro statique**. L'image Docker le build puis le sert
avec **Caddy en HTTP**. Le TLS et le domaine `mentalkit.fr` sont gérés par
**Cloudflare** via un tunnel `cloudflared` — aucun port n'est ouvert sur la box,
aucun certificat à gérer côté conteneur.

```
Internet ──HTTPS──> Cloudflare ──tunnel──> cloudflared ──HTTP──> 127.0.0.1:8787
```

Comme ton `cloudflared` tourne en `network_mode: host`, il ne peut pas joindre
un conteneur par son nom. Le site est donc publié sur `127.0.0.1:8787` (loopback
de l'Unraid uniquement), que cloudflared atteint via `http://localhost:8787`.

## Prérequis

Un tunnel Cloudflare (`cloudflared`) déjà en route sur l'Unraid (mode host,
piloté par token depuis le dashboard **Zero Trust**).

## Mise en place

### 1. Lancer le site

```bash
git pull
docker compose up -d --build
```

Le conteneur publie le port 80 sur `127.0.0.1:8787` de l'Unraid. Vérifier :

```bash
curl -I http://localhost:8787          # doit répondre 200
```

### 2. Router le domaine dans Cloudflare

Dashboard **Zero Trust → Networks → Tunnels → (ton tunnel) → Public Hostnames**,
ajouter :

| Public hostname   | Service                   |
|-------------------|---------------------------|
| `mentalkit.fr`    | `HTTP` `localhost:8787`   |
| `www.mentalkit.fr` (option) | `HTTP` `localhost:8787` |

Le DNS (`CNAME` vers le tunnel) est créé automatiquement par Cloudflare. Laisser
le **TLS de Cloudflare** actif (Full est suffisant, l'origine est en HTTP sur le
loopback de l'hôte).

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
| `docker-compose.yml` | Service, port publié sur `127.0.0.1:8787`                 |

## Dépannage

- **502 côté Cloudflare** → vérifier que le service pointe sur `localhost:8787`
  et que le site répond en local (`curl -I http://localhost:8787` depuis
  l'Unraid).
- **Port déjà pris** → changer `8787` dans `docker-compose.yml` *et* dans le
  service du dashboard Cloudflare (garder les deux alignés).
- **Rien ne répond en local** → `docker compose logs -f mentalkit-home`.
