/* Meta et JSON-LD de chaque page, en un seul endroit : utilisés au rendu (usePageMeta) et au prérendu. */
import { projectsData } from '../contenu/projets';
import { posts } from '../contenu/blog';
import { legalPages } from '../contenu/legal';
import { breadcrumb, collection, project, blogPosting, blogIndex, graph } from './jsonld';

/* Coupe à 160 caractères max, au dernier mot entier. */
const clip = (t, max = 160) => {
  const s = String(t).replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  return s.slice(0, max - 1).replace(/[\s,;:.-]+\S*$/, '') + '…';
};

export const homeMeta = {
  title: 'Daniel NAGOLOUM TALLA - Développeur Full-Stack + IA | Portfolio',
  description: "Développeur Full-Stack + IA, Bachelor INGETIS. React, Next.js, NestJS, PostgreSQL. Alternance de 24 mois, année scolaire 2026 / 2027, Île-de-France.",
  path: '/',
};

export const portfolioMeta = () => ({
  title: 'Projets - Daniel NAGOLOUM TALLA | Portfolio Full-Stack',
  description: clip(`${projectsData.length} projets de Daniel NAGOLOUM TALLA, développeur Full-Stack : ${projectsData.slice(0, 3).map(p => p.title).join(', ')} et d'autres, avec fonctionnement, architecture, stack et défis.`),
  path: '/portfolio',
  jsonLd: graph([
    collection({
      path: '/portfolio',
      name: 'Projets de Daniel NAGOLOUM TALLA',
      description: 'Projets Full-Stack, Data et IA de Daniel NAGOLOUM TALLA.',
      items: projectsData.map(p => ({ path: `/portfolio/${p.id}`, name: p.title })),
    }),
    breadcrumb([['Accueil', '/'], ['Portfolio', '/portfolio']]),
  ]),
});

export const projectMeta = (p) => ({
  title: `${p.title} - Projet de Daniel NAGOLOUM TALLA`,
  description: clip(`${p.title} : ${p.summary}`),
  path: `/portfolio/${p.id}`,
  jsonLd: graph([project(p), breadcrumb([['Accueil', '/'], ['Portfolio', '/portfolio'], [p.title, `/portfolio/${p.id}`]])]),
});

export const blogMeta = () => ({
  title: 'Blog tech et idées - Daniel NAGOLOUM TALLA',
  description: "Blog de Daniel NAGOLOUM TALLA : actualité tech, pensée critique (IA, vie privée, logiciel libre) et retours d'expérience sur ses projets.",
  path: '/blog',
  jsonLd: graph([blogIndex({ posts }), breadcrumb([['Accueil', '/'], ['Blog', '/blog']])]),
});

export const postMeta = (post) => ({
  title: post.title.length > 45 ? clip(post.title, 62) : `${post.title} | Daniel NAGOLOUM TALLA`,
  description: clip(post.excerpt),
  path: `/blog/${post.id}`,
  type: 'article',
  jsonLd: graph([blogPosting(post), breadcrumb([['Accueil', '/'], ['Blog', '/blog'], [post.title, `/blog/${post.id}`]])]),
});

export const notFoundMeta = (path) => ({
  title: 'Page introuvable (404) - Daniel NAGOLOUM TALLA',
  description: "Cette page n'existe pas ou a été déplacée.",
  path,
  noindex: true,
});

export const legalMeta = (id) => {
  const p = legalPages[id];
  return {
    title: p.metaTitle,
    description: p.description,
    path: p.path,
    jsonLd: graph([breadcrumb([['Accueil', '/'], [p.title, p.path]])]),
  };
};
