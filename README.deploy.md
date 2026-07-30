# Déploiement — portail MentalKit sur Unraid (Docker)

Le portail est un site **Astro statique**. L'image Docker le build puis le sert
avec **Caddy**, qui gère aussi le TLS via Let's Encrypt (obtention +
renouvellement automatiques). Un seul conteneur, aucun reverse proxy à côté.

## Prérequis

1. **DNS** — `mentalkit.fr` (et `www.mentalkit.fr`) pointent vers l'IP publique
   de ta connexion (enregistrements `A`, et `AAAA` si IPv6).
2. **Ports** — les ports **80** et **443** (TCP, + 443/UDP pour HTTP/3) sont
   redirigés depuis ta box/routeur vers l'IP de l'Unraid. Le 80 est requis pour
   le challenge ACME HTTP-01.
3. **Docker + Compose** sur Unraid (plugin *Docker Compose Manager*, ou le
   binaire `docker compose`).

## Mise en place

```bash
# sur l'Unraid, dans le dossier du projet
cp .env.example .env
nano .env                 # renseigner ACME_EMAIL

docker compose up -d --build
```

Au premier lancement, Caddy demande le certificat à Let's Encrypt (quelques
secondes). Suivre :

```bash
docker compose logs -f
```

Le site est alors accessible sur https://mentalkit.fr (le `www` redirige en 301
vers l'apex, le HTTP redirige en HTTPS).

## Mettre à jour le site

```bash
git pull
docker compose up -d --build
```

Le `--build` reconstruit l'image (rebuild Astro). Les certificats sont conservés
dans le volume `caddy_data` — aucune redemande à Let's Encrypt.

## Fichiers

| Fichier              | Rôle                                                        |
|----------------------|-------------------------------------------------------------|
| `Dockerfile`         | Multi-stage : build Astro (Node 22) → image Caddy servante  |
| `Caddyfile`          | Domaines, TLS, en-têtes de sécurité, cache                  |
| `docker-compose.yml` | Service, ports, volumes de persistance des certificats      |
| `.env` (non versionné) | `ACME_EMAIL` pour Let's Encrypt                           |

## Dépannage

- **Le certificat n'est pas émis** → vérifier que le DNS est propagé
  (`dig mentalkit.fr`) et que le port 80 arrive bien jusqu'au conteneur.
- **Rate limit Let's Encrypt** → ne pas supprimer le volume `caddy_data` entre
  deux essais ; il mémorise les certificats déjà obtenus.
- **Tester sans TLS en local** → servir avec un Caddyfile minimal `:80 { root *
  /srv ; file_server }`, sans toucher au port 443.

## Note Unraid

Si tu déploies via l'onglet *Docker* d'Unraid plutôt que Compose, mappe les
ports 80/443, ajoute la variable d'env `ACME_EMAIL`, et deux chemins persistants
vers `/data` et `/config` du conteneur (équivalents des volumes `caddy_data` /
`caddy_config`).
