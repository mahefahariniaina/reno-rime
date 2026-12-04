#!/bin/bash
# Construit le site et l'envoie sur la branche gh-pages (GitHub Pages).
set -euo pipefail
cd "$(dirname "$0")"
npm run build
domaine=$(node --input-type=module -e "import('./site.config.mjs').then(m => console.log(m.domaine))")
touch dist/.nojekyll
if [ -n "$domaine" ]; then
  echo "$domaine" > dist/CNAME
  printf 'User-agent: *\nAllow: /\n' > dist/robots.txt
fi
depot=$(git remote get-url origin)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cp -R dist/. "$tmp"
cd "$tmp"
git init -q -b gh-pages
git add -A
git commit -q -m "Publication du site"
git push -f "$depot" gh-pages
