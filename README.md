# loungecubeint.com

Website for **Loungecube Interiors LLP**, Chennai. Hosted on Vercel, deployed automatically from this GitHub repository.

## How it works
- `public/` is the live website: exactly what visitors see. Vercel serves this folder.
- `source/` holds the editable source and the build scripts. It is never published.
- `vercel.json` holds the hosting settings: which folder to serve, caching and security headers.

## Making a change
1. Ask Claude for the change. Claude edits the source, rebuilds, and writes the new files into this folder.
2. Open **GitHub Desktop**. The changed files appear under *Changes*.
3. Type a short summary (for example, "Update contact email"), then click **Commit to main** and then **Push origin**.
4. Vercel picks up the push and publishes the update in about a minute.

## Undoing a bad update
In Vercel, open **Project → Deployments**, find the last good deployment, and choose **⋯ → Instant Rollback**.

## Notes for rebuilding (for Claude)
- Edit `source/site/index.html` (CSS and page shell) and `source/site/app.js` (pages and motion).
- Build steps:
  1. `cd source && npm ci`
  2. `python3 build.py web` (writes `dist-web/`)
  3. Serve `dist-web` on port 8766, then run `python3 prerender.py`
  4. Copy `dist-web/` into `../public/`, keeping `public/og.jpg`
- `python3 build.py` (no argument) makes the single-file review version in `dist/`.
- The optimised photos are already in `source/build/img/`. `imgs.py` and `swatch.py` regenerate them from the raw photos in `Riaz Civil and Interior/05 Web-ready photos`. Those raw photos are not in this repository.

## Hosting

- GitHub: Jamal-2002/loungecubeint (branch `main`)
- Vercel: signed in with the Jamal-2002 GitHub account; every push to `main` redeploys loungecubeint.com automatically.
- Domain: bought on Squarespace; DNS points to Vercel.
