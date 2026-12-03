#!/usr/bin/env node
/**
 * Post-build step: writes out/sw.js from scripts/sw.template.js.
 * It lists every exported page and the build assets (JS, CSS, Latin fonts) they need, so installed
 * visitors can browse the catalogue offline. Runs automatically after `npm run build`.
 */
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'out');
if (!existsSync(out)) { console.error('build-sw: out/ not found. Run `next build` first.'); process.exit(1); }

// Read the real base path from the exported HTML (e.g. "/fsg", "/fauzey-peanut", or "" on a custom domain)
// instead of guessing it from environment variables, which differ between local builds and CI.
const indexHtml = readFileSync(join(out, 'index.html'), 'utf8');
const detected = /(?:href|src)="([^"]*)\/_next\/static\//.exec(indexHtml);
if (!detected) { console.error('build-sw: could not find /_next/static/ in out/index.html; is this a Next.js export?'); process.exit(1); }
const BASE = detected[1].replace(/\/$/, '');
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });

const htmlFiles = walk(out).filter((f) => f.endsWith('.html') && !f.endsWith('404.html'));
const toUrl = (file) => {
  const rel = file.slice(out.length).replace(/\\/g, '/').replace(/index\.html$/, '');
  return `${BASE}${rel}`;
};

// Only user-facing pages. Skip the confirmation page (always personal, always fresh).
const pageUrls = htmlFiles.map(toUrl).filter((u) => u !== `${BASE}/order/`).sort();

const ASSET_RE = new RegExp(`${BASE.replace(/\//g, '\\/')}\\/_next\\/static\\/[^"')\\s\\\\<>]+\\.(?:js|css)`, 'g');
const assetsFor = (urls) => {
  const set = new Set();
  for (const u of urls) {
    const file = join(out, u.slice(BASE.length), 'index.html');
    if (!existsSync(file)) continue;
    for (const m of readFileSync(file, 'utf8').matchAll(ASSET_RE)) set.add(m[0]);
  }
  // Fonts: only the Latin subset (woff2) is needed for this site's text. Other subsets are never downloaded by browsers.
  for (const css of [...set].filter((a) => a.endsWith('.css'))) {
    const text = readFileSync(join(out, css.slice(BASE.length)), 'utf8');
    for (const m of text.matchAll(/url\(([^)]+\.woff2)\)/g)) {
      const u = m[1].replace(/^['"]|['"]$/g, '');
      if (/-latin-\d+-(?:normal|italic)\./.test(u)) set.add(u.startsWith('/') ? u : posix.join(posix.dirname(css), u));
    }
  }
  return [...set].sort();
};

const corePages = [`${BASE}/`, `${BASE}/shop/`, `${BASE}/bag/`, `${BASE}/contact/`, `${BASE}/offline/`].filter((u) => pageUrls.includes(u));
const precache = { pages: pageUrls, assets: assetsFor(pageUrls), corePages, coreAssets: assetsFor(corePages) };

const version = createHash('sha256')
  .update(JSON.stringify(precache))
  .update(htmlFiles.map((f) => readFileSync(f)).reduce((h, b) => h.update(b), createHash('sha256')).digest('hex'))
  .digest('hex').slice(0, 10);

const template = readFileSync(join(root, 'scripts', 'sw.template.js'), 'utf8');
writeFileSync(join(out, 'sw.js'), template.replace('__VERSION__', version).replace('__BASE__', BASE).replace('__PRECACHE__', JSON.stringify(precache, null, 1)));

const size = (urls) => urls.reduce((s, u) => { const f = join(out, u.slice(BASE.length)); try { return s + statSync(statSync(f).isDirectory() ? join(f, 'index.html') : f).size; } catch { return s; } }, 0);
const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
console.log(`build-sw: version ${version}; ${precache.pages.length} pages (${kb(size(precache.pages))}) + ${precache.assets.length} assets (${kb(size(precache.assets))}) saved on install; Data Saver core: ${precache.corePages.length} pages + ${precache.coreAssets.length} assets.`);