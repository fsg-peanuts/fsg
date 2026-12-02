# Installable site and offline use

The site is a Progressive Web App on GitHub Pages: visitors can install it to their phone's home screen and keep browsing
the catalogue and their bag without a connection. Nothing here needs a backend.

## What visitors get

- **Install:** Chrome/Edge/Android show an "Install the Fauzey app" button in the footer when installation is available.
  On iPhone the footer explains: Share, then "Add to Home Screen".
- **Offline:** after the first visit the browser saves the site's pages, styles, scripts and Latin fonts. Offline, visitors can
  browse every product page, open the shop, use the bag and favourites, and add items. An "You are offline" bar appears.
  Pages that were never saved show a friendly offline screen.
- **Data Saver:** if the phone's Data Saver is on, only a small core (home, shop, bag, contact, offline page) is saved up front.
- **Not available offline:** WhatsApp, email links, and the order request hand-off (they need a connection). Photographs appear offline once
  they have been viewed at least once.

## How it works

| File | Role |
|---|---|
| `app/manifest.ts` | Web app manifest (name, colours, icons, shortcuts, `scope` = base path) |
| `public/icons/*`, `app/apple-icon.png` | App icons (192, 512, maskable 512, Apple touch). `public/icons/icon.svg` is the source |
| `scripts/sw.template.js` | The service worker, readable and editable |
| `scripts/build-sw.mjs` | Runs after `npm run build`; writes `out/sw.js` with the real page and asset lists and a version hash |
| `components/pwa/*`, `lib/pwa.ts` | Registration (production only), install button, offline banner |
| `app/offline/page.tsx` | The offline fallback screen |

Strategy: pages are **network first** (3.5 s timeout, then the saved copy), build assets are **cache first**, images and fonts are
**saved copy first, refreshed in the background**. Every deploy gets a new version hash, so old caches are removed on activation and
visitors never get stuck on an old site. The worker only handles GET requests inside `/fauzey-peanut/`.

## Checking it

1. `npm run build && npm run preview`, open `http://localhost:4173/fauzey-peanut/` in Chrome.
2. DevTools, Application tab: Manifest (installable, no warnings) and Service Workers (activated).
3. Tick "Offline" under Network (or stop the preview server) and reload: saved pages still open.

## Notes

- The service worker is **not registered in `npm run dev`**, by design.
- Changing `scripts/sw.template.js` needs a rebuild; the generated `out/sw.js` is not committed.
- Add new top-level pages freely: `build-sw.mjs` discovers every exported page automatically.
- To refresh the app icons, edit `public/icons/icon.svg` and re-export the PNGs at 192, 512 (and a maskable 512 with the mark inside the central 60%).
