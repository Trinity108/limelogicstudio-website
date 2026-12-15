#!/usr/bin/env bash
# Deploy limelogicstudio.com — stages ONLY public files into dist/ then ships it.
# Whitelist staging exists because `wrangler pages deploy .` uploaded the whole
# project folder, putting docs/, DEPLOY.md and .superpowers/ on the public
# internet (found in the 2026-06-12 audit). Never deploy from the project root.
set -euo pipefail
cd "$(dirname "$0")"

rm -rf dist
mkdir -p dist/assets/images

# Pages + config
cp index.html privacy.html terms.html 404.html _headers robots.txt sitemap.xml dist/

# Styles, scripts, fonts, video, portfolio media
cp -R css js dist/
cp -R assets/fonts assets/video assets/work dist/assets/

# Images — referenced files only. The original limedroid-hero.jpg stays until
# cached HTML pointing at it (4h TTL) has expired everywhere.
for f in og-image.jpg \
         limedroid-hero-1920.webp \
         limedroid-hero-1280.webp \
         limedroid-hero.jpg \
         logo-symbol.png \
         favicon.ico \
         favicon-192.png \
         apple-touch-icon.png \
         motion-reel-poster-v1.jpg; do
  cp "assets/images/$f" dist/assets/images/
done

# /blog/: index + article pages, and their hero images (jpg, webp, og crops)
cp -R blog dist/
cp -R assets/images/blog dist/assets/images/

# /google/: the public page, then the private guide. This repo is public, so the client list and clips 2 to 9
# live outside it and are only put in place here. Missing files stop the deploy (it would break clients' links).
GUIDE="${GOOGLE_GUIDE:-/Users/homebass/Projects/limelogic-google-profile-guide/web}"
CLIENTS="${GOOGLE_CLIENTS:-/Users/homebass/Akashic Records/LimeLogic/Clients/LimeLogic/Google-Guide/google-clients.json}"
cp -R google dist/
cp -R assets/google dist/assets/
# The clips sit in a folder with a new random name each deploy. Only the server code knows it: a block on the plain
# path alone can be dodged with odd spellings (//, %2F, %67), found by google-src/test_links.py.
VAULT="$(python3 -c 'import secrets; print(secrets.token_hex(24))')"
mkdir -p private "dist/google/guide-files/$VAULT"
cp "$CLIENTS" private/google-clients.json
python3 google-src/words.py "$GUIDE/words.json" "$VAULT" > private/google-words.json
for n in 1 2 3 4 5 6 7 8 9; do cp "$GUIDE/clip-$n.mp4" "$GUIDE/poster-$n.webp" "dist/google/guide-files/$VAULT/"; done
cp "$GUIDE/clip-1.mp4" dist/assets/google/clip-1-v1.mp4
cp "$GUIDE/poster-1.webp" dist/assets/google/poster-1-v1.webp

find dist -name ".DS_Store" -delete
# Cloudflare refuses any file over 25 MiB
if [ -n "$(find dist -size +25M)" ]; then echo "STOPPED: a file is over 25 MB"; find dist -size +25M; exit 1; fi

# ./deploy.sh --stage builds dist/ for a local test and publishes nothing
if [ "${1:-}" = "--stage" ]; then echo "Staged only, nothing published."; exit 0; fi

# Optional first arg = Pages branch. main (default) is production; anything else is a preview URL.
BRANCH="${1:-main}"
npx wrangler pages deploy dist --project-name=limelogicstudio-website --branch="$BRANCH" --commit-dirty=true
