#!/usr/bin/env bash
#
# check-build.sh — audit du HTML généré (dist/).
#
# Vérifie sur le rendu final ce que les hooks vérifient sur le source. À lancer après
# `npm run build`, en local et en CI. Exposé via `npm run check`.
#
#   npm run build && npm run check
#
set -euo pipefail

DIST="${1:-dist}"
fail=0

if [ ! -d "$DIST" ]; then
  echo "✗ Dossier '$DIST' introuvable. Lance d'abord: npm run build" >&2
  exit 1
fi

# 1. Ligne de crise présente
if grep -rq 'href="tel:3114"' "$DIST"; then
  echo "✓ Lien 3114 présent"
else
  echo "✗ Lien 3114 absent (attendu : <a href=\"tel:3114\">)"; fail=1
fi

# 2. Aucun hôte tiers dans le rendu
THIRD_PARTY='fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr|unpkg\.com|cdnjs|cdn\.tailwindcss|google-analytics|googletagmanager|gtag\(|plausible\.io|matomo|hotjar|segment\.(io|com)'
if grep -rInE "$THIRD_PARTY" "$DIST" >/dev/null; then
  echo "✗ Référence tierce détectée dans $DIST :"
  grep -rInE "$THIRD_PARTY" "$DIST" | sed 's/^/    /'
  fail=1
else
  echo "✓ Aucun hôte tiers"
fi

# 3. Aucune ressource externe chargée (script/feuille de style/preload distants).
#    Les liens d'ancrage (<a href="https://…>) et <link rel="canonical"> sont légitimes
#    et exclus.
EXTERNAL='<(script[^>]+src|link[^>]+href)="https?://'
if grep -rInE "$EXTERNAL" "$DIST" | grep -vE 'rel="canonical"' >/dev/null; then
  echo "✗ Chargement de ressource externe (script/link distant) :"
  grep -rInE "$EXTERNAL" "$DIST" | grep -vE 'rel="canonical"' | sed 's/^/    /'
  fail=1
else
  echo "✓ Aucune ressource externe chargée"
fi

# 4. Un seul <h1> par page
while IFS= read -r html; do
  n="$(grep -oiE '<h1[ >]' "$html" | wc -l | tr -d ' ')"
  if [ "$n" != "1" ]; then
    echo "✗ $html : $n <h1> (attendu : 1)"; fail=1
  fi
done < <(find "$DIST" -name '*.html')

if [ "$fail" = "0" ]; then
  echo "— Build conforme."
else
  echo "— Build NON conforme (voir ci-dessus)." >&2
fi
exit "$fail"
