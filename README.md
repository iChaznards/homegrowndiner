# Haybale Adventures website

A plain static site (no build step). Open `index.html` in a browser to see it.

## Updating it

Everything you change lives in **media.js**:

- **New picture:** put the file in `images/` (JPG, about 1600 px wide is plenty) and add a line to `pictures`, e.g.
  `{ file: "new-kitchen.jpg", caption: "The new kitchen" },`
  The first line shows first.
- **Trailer:** upload it to YouTube (Unlisted is fine), copy the code after `v=` in its link and paste it into `youtube: ""`. Add more lines to `trailers` for more than one; tabs appear by themselves.
- **Roadmap:** change `state` to `done`, `now`, `next` or `later`. Keep the words short and vague.
- **Date:** change `updated`.

Then commit and push; GitHub Pages republishes in a minute or two.

## Files

- `index.html` page layout
- `style.css` colours, fonts, layout
- `site.js` builds the trailer, gallery and roadmap from media.js
- `media.js` the list you edit
- `report.html`, `report.js` the "Report a problem" form; it posts to the report box (`Tools/bug_reports` in the
  FarmRestaurant repo). The launcher opens it as `report.html?game=<id>&v=<version>`
- `images/` screenshots; `images/crops/` crop icons from the game; `images/launcher.png` the launcher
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
