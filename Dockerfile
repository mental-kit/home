# syntax=docker/dockerfile:1

# ─── Étape 1 : build statique Astro ──────────────────────────────────────────
FROM node:22-alpine AS build
WORKDIR /app

# Dépendances (couche cachée tant que les lockfiles ne changent pas)
COPY package.json package-lock.json ./
RUN npm ci

# Sources + build → /app/dist
COPY . .
RUN npm run build

# ─── Étape 2 : image finale, Caddy sert le statique + TLS ────────────────────
FROM caddy:2-alpine AS runtime
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv

EXPOSE 80 443
