/* Contrôle SEO du dossier dist/ : échoue si une page publique est mal préparée. Lancer après `npm run build`. */
import { readdir, readFile } from 'node:fs/promises';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const SITE = 'https://nagoloum.dev';

const walk = async (dir) => (await Promise.all((await readdir(dir, { withFileTypes: true }))
  .map(e => e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))).flat();

const files = (await walk(dist)).filter(f => f.endsWith('.html'));
const errors = [];
const warnings = [];
const titles = new Map();
const routes = new Set();
const pick = (html, re) => html.match(re)?.[1];

for (const f of files) {
  const rel = relative(dist, f).split(sep).join('/');
  const html = await readFile(f, 'utf8');
  const is404 = rel === '404.html';
  const route = is404 ? null : '/' + rel.replace(/(^|\/)index\.html$/, '');
  if (route !== null) routes.add(route === '/' ? '/' : route);
  const err = (m) => errors.push(`${rel}: ${m}`);

  const title = pick(html, /<title>([^<]*)<\/title>/);
  const desc = pick(html, /<meta\s+name="description"\s+content="([^"]*)"/s);
  const robots = pick(html, /<meta\s+name="robots"\s+content="([^"]*)"/s) || '';
  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  const og = pick(html, /<meta\s+property="og:image"\s+content="([^"]*)"/s);

  if (!title) err('title manquant'); else if (title.length > 110) err(`title trop long (${title.length})`);
  else if (title.length > 70) warnings.push(`${rel}: title long (${title.length}), coupé dans les résultats`);
  if (!desc) err('description manquante'); else if (desc.length > 170) err(`description trop longue (${desc.length})`);
  if (!og) err('og:image manquante');
  if (h1 !== 1) err(`${h1} balise(s) h1 (1 attendue)`);
  if (is404) { if (!/noindex/.test(robots)) err('404 sans noindex'); continue; }
  if (/noindex/.test(robots)) err('noindex involontaire');
  const expected = SITE + (route === '/' ? '/' : route);
  if (canonical !== expected) err(`canonical ${canonical} != ${expected}`);
  if (titles.has(title)) err(`title en double avec ${titles.get(title)}`); else titles.set(title, rel);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { err('JSON-LD invalide'); }
  }
}

/* Sitemap : chaque URL doit correspondre à une page générée */
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const path = m[1].replace(SITE, '') || '/';
  if (!routes.has(path)) errors.push(`sitemap: ${m[1]} sans page générée`);
}

/* Liens internes des pages générées */
for (const f of files) {
  const html = await readFile(f, 'utf8');
  for (const m of html.matchAll(/<a href="(\/[^"#]*)/g)) {
    const p = m[1].replace(/\/$/, '') || '/';
    if (!routes.has(p)) errors.push(`${relative(dist, f)}: lien cassé ${m[1]}`);
  }
}

if (warnings.length) console.warn(warnings.join('\n'));
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`seo-check ok : ${files.length} pages, ${routes.size} routes indexables`);
