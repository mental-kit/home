# Déploiement — portail MentalKit sur Unraid (Docker + Cloudflare Tunnel)

Le portail est un site **Astro statique**. L'image Docker le build puis le sert
avec **Caddy en HTTP interne**. Le TLS et le domaine `mentalkit.fr` sont gérés
par **Cloudflare** via un tunnel `cloudflared` — aucun port n'est ouvert sur la
box, aucun certificat à gérer côté conteneur.

```
Internet ──HTTPS──> Cloudflare ──tunnel──> cloudflared ──HTTP──> mentalkit-home:80
```

## Prérequis

1. Un tunnel Cloudflare (`cloudflared`) déjà en route sur l'Unraid, piloté
   depuis le dashboard **Zero Trust** (token).
2. `cloudflared` et le conteneur du site partagent un **réseau Docker** commun
   (ici nommé `cloudflared`).

## Mise en place

### 1. Réseau Docker partagé

Si le réseau n'existe pas encore, le créer et y attacher `cloudflared` :

```bash
docker network create cloudflared
docker network connect cloudflared <nom-du-conteneur-cloudflared>
```

(Si ton `cloudflared` est déjà sur un réseau nommé, remplace `cloudflared` par
ce nom dans `docker-compose.yml`.)

### 2. Lancer le site

```bash
git pull
docker compose up -d --build
```

Le conteneur `mentalkit-home` écoute en HTTP sur le port 80 du réseau interne
(rien n'est exposé sur l'hôte).

### 3. Router le domaine dans Cloudflare

Dashboard **Zero Trust → Networks → Tunnels → (ton tunnel) → Public Hostnames**,
ajouter :

| Public hostname   | Service            |
|-------------------|--------------------|
| `mentalkit.fr`    | `HTTP` `mentalkit-home:80` |
| `www.mentalkit.fr` (option) | `HTTP` `mentalkit-home:80` |

Le DNS (`CNAME` vers le tunnel) est créé automatiquement par Cloudflare. Laisser
le **TLS de Cloudflare** actif (Full est suffisant, l'origine est en HTTP dans
le réseau privé du tunnel).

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
| `docker-compose.yml` | Service + rattachement au réseau `cloudflared` (external) |

## Dépannage

- **502 côté Cloudflare** → vérifier que le service pointe bien sur
  `mentalkit-home:80` et que les deux conteneurs sont sur le **même réseau**
  (`docker network inspect cloudflared`).
- **Le nom `mentalkit-home` n'est pas résolu** → cloudflared n'est pas sur le
  réseau `cloudflared` ; le rattacher (`docker network connect`).
- **Tester le rendu en local** →
  `docker compose up -d --build` puis, en publiant temporairement un port :
  `docker run --rm -p 8080:80 mentalkit-home:latest` et ouvrir `localhost:8080`.
