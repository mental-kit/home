#!/usr/bin/env bash
#
# no-third-party.sh — garde-fou MentalKit (rapide, sur le code source).
#
# Scanne src/ et public/ (hors public/fonts/) à la recherche de toute référence à un
# tiers : CDN, fournisseur de polices, outil d'analytics. Contrainte critique du projet
# (santé mentale) : rien ne doit fuiter vers un tiers au runtime.
#
# Câblé comme hook Claude Code (événement Stop, cf. .claude/settings.json). Un code de
# sortie non nul renvoie le message à Claude pour qu'il corrige avant de rendre la main.
# Utilisable aussi tel quel en pre-commit.
#
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel 2>/dev/null || echo .)"

# Hôtes / motifs interdits. Ajuste la liste selon tes besoins.
PATTERN='fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr|unpkg\.com|cdnjs|cdn\.tailwindcss|google-analytics|googletagmanager|gtag\(|plausible\.io|matomo|hotjar|segment\.(io|com)'

# On scanne le source, pas le build. On exclut les polices auto-hébergées (légitimes).
hits="$(grep -rInE "$PATTERN" \
          "$ROOT/src" "$ROOT/public" \
          --exclude-dir=fonts \
          --exclude-dir=node_modules \
          2>/dev/null || true)"

if [ -n "$hits" ]; then
  {
    echo "✗ Contrainte MentalKit violée — référence à un tiers dans le code source :"
    echo "$hits"
    echo
    echo "Rappel : aucun CDN, analytics ou police externe. Polices auto-hébergées dans"
    echo "public/fonts/. Retire la référence avant de continuer."
  } >&2
  exit 2
fi

exit 0
