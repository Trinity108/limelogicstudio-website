# Deploying limelogicstudio.com

**Host:** Cloudflare **Pages** project `limelogicstudio-website` (direct upload — NOT connected to GitHub).
**Live:** https://limelogicstudio.com · alias: https://limelogicstudio-website.pages.dev
**Production branch:** `main`

## The only correct deploy command

```bash
./deploy.sh
```

The script stages a **whitelist** of public files into `dist/` and deploys that folder.
Never run `wrangler pages deploy .` from the project root — that uploaded `docs/`,
`DEPLOY.md`, and `.superpowers/` to the public internet (caught in the 2026-06-12 audit).
If you add a new public file or image, add it to the whitelist in `deploy.sh`.

## Do NOT

- **Do NOT run `wrangler pages deploy .`** (project root). Internal docs ship publicly. Use `./deploy.sh`.
- **Do NOT run `wrangler deploy`.** That reads a Workers config and ships a redundant **Worker**, which is *not* the live site. A stray Worker created this way leaked raw `.git` on its `*.workers.dev` URL; it was deleted 2026-05-29. This project intentionally has **no `wrangler.jsonc`** — pass flags instead.
- **Do NOT rely on `git push`.** Pages is not GitHub-connected, so pushing changes nothing on the live domain. (Pushing to keep the repo in sync is fine; it just doesn't deploy.)

## /google/ and the private client guides

`/google/` is public. `/google/c/<token>/` is one paying client's guide, served by `functions/`. This repo is public, so
clips 2 to 9 and the client list stay outside it; `deploy.sh` copies them in and stops if they are missing.

```bash
python3 google-src/client.py add details.json   # prints the client's link
python3 google-src/client.py off <token>        # switches one link off
./deploy.sh                                     # nothing changes until this runs
python3 google-src/test_links.py https://limelogicstudio.com <good-token> [off-token]
```

Never commit `private/` or `dist/`. After switching a client off, delete older deployments in Cloudflare: each old
`*.pages.dev` deployment address keeps the list it was deployed with. Local test: `./deploy.sh --stage`, then
`npx wrangler pages dev dist --port 8799 --compatibility-date=2026-05-01`.

## Bump the asset version when CSS or JS changes

`css/` and `js/` are cached for a day at the Cloudflare edge (`_headers`). A deploy
that changes them is invisible until that expires, unless the URL changes. Bump the
`?v=YYYYMMDD` on `css/style.css` (index, privacy, terms) and `js/main.js` (index)
in the same commit. On 2026-10-29 the offer-reset deploy served new HTML with day-old
CSS and JS (unstyled Fix Kit card, old six services) until this was done.

## Verify every deploy

```bash
curl -s "https://limelogicstudio.com/?cb=$(date +%s)" | grep -i ClashDisplay       # font preload present
curl -s "https://limelogicstudio.com/.git/config" | head -1                       # must be 404/html, NOT [core]
curl -s -o /dev/null -w "%{http_code}\n" "https://limelogicstudio.com/DEPLOY.md"  # must be 404
curl -sI "https://limelogicstudio.com/assets/images/og-image.jpg" | grep -i content-type  # image/jpeg
```
