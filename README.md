# Haybale Adventures website

A plain static site (no build step). Open `index.html` in a browser to see it.

## Updating it

- **Teaser:** comes from haybalegames.com by itself (`trailer` of Haybale Adventures in its `games.js`).
- **Words and pictures:** change `index.html`; pictures are in `images/home/`.

Then commit and push; GitHub Pages republishes in a minute or two.
The first farm and diner game, which used this name and page until 31 December 2026, has retired.

## Files

- `index.html` page layout
- `home.css`, `home.js` the front page: its look, and the newest teaser
- `style.css` the look of the privacy and report pages
- `images/home/` the front page's pictures: stills filmed with the game's models, and the first creature pictures. The title is
  text on top, never part of a picture. `tools/share-card.js` makes the link preview
- `report.html`, `report.js` the "Report a problem" form; it posts to the report box (`Tools/bug_reports` in the
  FarmRestaurant repo). The launcher opens it as `report.html?game=<id>&v=<version>`
- `images/launcher/` the pictures behind each game in the launcher
- `downloads/HaybaleGamesLauncher.exe` the Haybale Games launcher for Windows; `downloads/launcher.json` tells
  open launchers about it (version + sha256, update both together) (source and how to rebuild it:
  `pc/` in the hayride-launcher repo)
- `downloads/HaybaleGamesSetup.exe` the installer people download from the page (wraps the same exe; rebuild it
  with `pc/installer/` in hayride-launcher whenever the launcher exe changes)
- `CNAME` tells GitHub Pages where it serves this folder (homegrowndiner.com). **Don't change it:** installed launchers
  fetch their game list and updates from there. People see the site at `haybaleadventures.haybalegames.com`: a small
  Cloudflare Worker (`site-address/` in hayride-launcher) shows this same folder there, and the script at the top of
  each page sends visitors on from the old address

## Going live on GitHub Pages

1. Buy `homegrowndiner.com` at any registrar.
2. Put this folder in its own **public** repository (Pages on a free account needs a public repo; the game repo stays private).
3. Repo Settings > Pages: deploy from branch `main`, folder `/ (root)`. Custom domain: `homegrowndiner.com`.
4. At the registrar's DNS page add:
   - four `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - one `CNAME` record for `www` pointing to `<github-username>.github.io`
5. When GitHub shows the domain as verified, tick **Enforce HTTPS** (can take up to a day to appear).
