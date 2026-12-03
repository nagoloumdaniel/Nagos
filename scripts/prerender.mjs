/*
  Prérendu au build : écrit un HTML statique par route (meta, canonical, Open Graph, JSON-LD
  et le texte principal) dans dist/, plus dist/404.html (servi avec un vrai statut 404) et llms.txt.
  Lancé après `vite build`. Le site reste une SPA : au chargement, React remplace le bloc statique.
*/
import { createServer } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonLdTag = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const server = await createServer({ root, appType: 'custom', server: { middlewareMode: true }, logLevel: 'error' });

try {
  const { SITE_URL, DEFAULT_IMAGE } = await server.ssrLoadModule('/src/lib/seo/site.js');
  const seo = await server.ssrLoadModule('/src/lib/seo/pages.js');
  const { projectsData } = await server.ssrLoadModule('/src/lib/contenu/projets.js');
  const { posts } = await server.ssrLoadModule('/src/lib/contenu/blog.js');
  const { legalPages } = await server.ssrLoadModule('/src/lib/contenu/legal.js');

  const template = await readFile(join(dist, 'index.html'), 'utf8');

  /* ─── Texte principal de chaque page (même source que l'affichage) ─── */
  const list = (items) => items.length ? `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>` : '';
  const link = (path, label) => `<a href="${path}">${esc(label)}</a>`;
  const nav = `<nav><ul><li>${link('/', 'Accueil')}</li><li>${link('/portfolio', 'Projets')}</li><li>${link('/blog', 'Blog')}</li><li>${link('/#contact', 'Contact')}</li></ul></nav>`;

  const homeBody = () => `
    <h1>Daniel NAGOLOUM TALLA, développeur Full-Stack + IA</h1>
    <p>${esc(seo.homeMeta.description)}</p>
    <h2>Projets</h2>
    ${list(projectsData.map(p => `${link(`/portfolio/${p.id}`, p.title)} : ${esc(p.summary)}`))}
    <h2>Blog</h2>
    ${list(posts.map(p => `${link(`/blog/${p.id}`, p.title)} : ${esc(p.excerpt)}`))}`;

  const portfolioBody = () => `
    <h1>Projets de Daniel NAGOLOUM TALLA</h1>
    ${list(projectsData.map(p => `${link(`/portfolio/${p.id}`, p.title)} (${esc(p.category)}) : ${esc(p.summary)}`))}`;

  const blogBody = () => `
    <h1>Blog de Daniel NAGOLOUM TALLA</h1>
    ${list(posts.map(p => `${link(`/blog/${p.id}`, p.title)} (${esc(p.category)}, ${esc(p.date)}) : ${esc(p.excerpt)}`))}`;

  const text = (t) => String(t).split('\n\n').map(x => `<p>${esc(x)}</p>`).join('');
  const projectBody = (p) => {
    const parts = [`<h1>${esc(p.title)}</h1>`, `<p>${esc(p.summary)}</p>`];
    if (p.overview) parts.push(`<p>${esc(p.overview)}</p>`);
    if (p.role) parts.push(`<h2>Rôle</h2><p>${esc(p.role)}</p>`);
    if (p.situation) {
      for (const [h, t] of [['Mise en situation', p.situation.context], ['Problème', p.situation.problem], ['Solution', p.situation.solution]]) {
        if (t) parts.push(`<h2>${h}</h2>${text(t)}`);
      }
    }
    const block = (h, items, render) => items?.length && parts.push(`<h2>${h}</h2>${list(items.map(render))}`);
    block('Fonctionnement', p.howItWorks, s => `<strong>${esc(s.title)}</strong> : ${esc(s.text)}`);
    block('Fonctionnalités', p.features, f => `<strong>${esc(f.title)}</strong> : ${esc(f.text)}`);
    block('Architecture', p.architecture, a => `<strong>${esc(a.label)}</strong> : ${esc(a.text)}`);
    block('Stack technique', p.stack, g => `<strong>${esc(g.label)}</strong> : ${esc(g.items.join(', '))}`);
    block('Difficultés rencontrées', p.challenges, c => `<strong>${esc(c.title)}</strong> : ${esc(c.text)}`);
    block("Défis d'interface", p.uiChallenges, c => `<strong>${esc(c.title)}</strong> : ${esc(c.text)}`);
    return parts.join('');
  };

  const postBody = (post) => `<h1>${esc(post.title)}</h1><p>${esc(post.excerpt)}</p>${post.paragraphs.map(t => `<p>${esc(t.replace(/\*\*/g, ''))}</p>`).join('')}`;

  const legalBody = (p) => `<h1>${esc(p.title)}</h1>${p.sections.map(s => `<h2>${esc(s.title)}</h2>${s.paras.map(t => `<p>${esc(t)}</p>`).join('')}`).join('')}`;

  const notFoundBody = () => '<h1>Erreur 404 : page introuvable</h1><p>Cette page n\'existe pas ou a été déplacée.</p>';

  /* ─── Assemblage du HTML d'une route ─── */
  const setMeta = (html, attr, key, content) =>
    html.replace(new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`, 's'), (_, a, b) => `${a}${esc(content)}${b}`);

  const render = ({ title, description, path, type = 'website', noindex = false, jsonLd }, body) => {
    const url = SITE_URL + (path === '/' ? '/' : path);
    let html = template
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
      .replace(/(<link rel="canonical" href=")[^"]*(")/, noindex ? '' : `$1${url}$2`);
    html = setMeta(html, 'name', 'description', description);
    html = setMeta(html, 'name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1');
    html = setMeta(html, 'property', 'og:title', title);
    html = setMeta(html, 'property', 'og:description', description);
    html = setMeta(html, 'property', 'og:url', url);
    html = setMeta(html, 'property', 'og:type', type);
    html = setMeta(html, 'property', 'og:image', DEFAULT_IMAGE);
    html = setMeta(html, 'name', 'twitter:title', title);
    html = setMeta(html, 'name', 'twitter:description', description);
    if (jsonLd) html = html.replace('</head>', `    ${jsonLdTag(jsonLd)}\n  </head>`);
    // Texte lisible par les robots, masqué visuellement ; React le remplace au montage.
    html = html.replace('<div id="root"></div>', `<div id="root"><div class="seo-static">${nav}<main>${body}</main></div></div>`);
    return html;
  };

  const write = async (relPath, content) => {
    const file = join(dist, relPath);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, content, 'utf8');
  };

  const pages = [
    ['index.html', seo.homeMeta, homeBody()],
    ['portfolio/index.html', seo.portfolioMeta(), portfolioBody()],
    ['blog/index.html', seo.blogMeta(), blogBody()],
    ...projectsData.map(p => [`portfolio/${p.id}/index.html`, seo.projectMeta(p), projectBody(p)]),
    ...posts.map(p => [`blog/${p.id}/index.html`, seo.postMeta(p), postBody(p)]),
    ...Object.entries(legalPages).map(([id, p]) => [`${p.path.slice(1)}/index.html`, seo.legalMeta(id), legalBody(p)]),
    ['404.html', seo.notFoundMeta('/404'), notFoundBody()],
  ];
  for (const [file, meta, body] of pages) await write(file, render(meta, body));

  /* ─── llms.txt : liste des pages clés, une phrase chacune ─── */
  const llms = [
    '# Daniel NAGOLOUM TALLA',
    '',
    `> ${seo.homeMeta.description}`,
    '',
    '## Pages',
    `- [Accueil](${SITE_URL}/): présentation, compétences, parcours et contact.`,
    `- [Projets](${SITE_URL}/portfolio): ${projectsData.length} projets Full-Stack, Data et IA.`,
    `- [Blog](${SITE_URL}/blog): ${posts.length} articles sur la tech, l'IA et le logiciel.`,
    '',
    '## Projets',
    ...projectsData.map(p => `- [${p.title}](${SITE_URL}/portfolio/${p.id}): ${p.summary}`),
    '',
    '## Articles',
    ...posts.map(p => `- [${p.title}](${SITE_URL}/blog/${p.id}): ${p.excerpt}`),
    '',
  ].join('\n');
  await write('llms.txt', llms);

  console.log(`prerender: ${pages.length} pages + llms.txt`);
} finally {
  await server.close();
}
