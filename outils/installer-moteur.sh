#!/usr/bin/env bash
# Installe (ou met à jour) le moteur commun des vitrines dans un dépôt : site/maison/ (copie à l'identique de ds/),
# site/generate.mjs et site/generate.test.mjs. Usage : outils/installer-moteur.sh <chemin-du-dépôt>
set -euo pipefail
ICI="$(cd "$(dirname "$0")/.." && pwd)"
DEPOT="$1"
mkdir -p "$DEPOT/site/maison"
rm -f "$DEPOT/site/maison/"*
for f in vitrine.mjs couleurs.mjs verifier.mjs etiquettes.json maison.css OFL-atkinson.txt OFL-figtree.txt "$ICI"/ds/*.woff2; do cp "$ICI/ds/$(basename "$f")" "$DEPOT/site/maison/"; done
cp "$ICI/outils/generate.modele.mjs" "$DEPOT/site/generate.mjs"
cp "$ICI/outils/generate.test.modele.mjs" "$DEPOT/site/generate.test.mjs"
cp "$ICI/outils/site-README.modele.md" "$DEPOT/site/README.md"
echo "moteur installé dans $DEPOT/site/maison"
