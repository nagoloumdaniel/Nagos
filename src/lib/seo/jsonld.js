/* Fabriques JSON-LD. Chaque objet vient des mêmes données que le contenu affiché. */
import { SITE_URL, AUTHOR_NAME, PERSON_ID, WEBSITE_ID } from './site';

const abs = (path) => `${SITE_URL}${path}`;
const person = { '@id': PERSON_ID };

export const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: abs(path),
  })),
});

export const collection = ({ path, name, description, items }) => ({
  '@type': 'CollectionPage',
  '@id': `${abs(path)}#page`,
  url: abs(path),
  name,
  description,
  inLanguage: 'fr-FR',
  isPartOf: { '@id': WEBSITE_ID },
  author: person,
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(it.path), name: it.name })),
  },
});

export const project = (p) => {
  const keywords = p.stack.flatMap(g => g.items).join(', ');
  return {
    '@type': 'CreativeWork',
    '@id': `${abs(`/portfolio/${p.id}`)}#project`,
    url: abs(`/portfolio/${p.id}`),
    name: p.title,
    description: p.summary,
    inLanguage: 'fr-FR',
    genre: p.category,
    author: person,
    creator: person,
    isPartOf: { '@id': WEBSITE_ID },
    ...(keywords ? { keywords } : {}),
  };
};

const MONTHS = ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'];

/* « Novembre 2026 » donne « 2026-11 » (date partielle ISO 8601 acceptée par schema.org). Format inconnu : omis. */
export const isoMonth = (label) => {
  const m = String(label || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/([a-z]+)\s+(\d{4})/);
  const i = m ? MONTHS.indexOf(m[1]) : -1;
  return i === -1 ? undefined : `${m[2]}-${String(i + 1).padStart(2, '0')}`;
};

export const blogPosting = (post) => {
  const datePublished = isoMonth(post.date);
  return {
    '@type': 'BlogPosting',
    '@id': `${abs(`/blog/${post.id}`)}#article`,
    url: abs(`/blog/${post.id}`),
    mainEntityOfPage: abs(`/blog/${post.id}`),
    headline: post.title,
    description: post.excerpt,
    articleSection: post.category,
    inLanguage: 'fr-FR',
    wordCount: post.paragraphs.join(' ').split(/\s+/).length,
    author: { '@type': 'Person', '@id': PERSON_ID, name: AUTHOR_NAME, url: SITE_URL },
    publisher: person,
    isPartOf: { '@id': WEBSITE_ID },
    ...(post.tags.length ? { keywords: post.tags.join(', ') } : {}),
    ...(datePublished ? { datePublished } : {}),
  };
};

export const blogIndex = ({ posts }) => ({
  '@type': 'Blog',
  '@id': `${abs('/blog')}#blog`,
  url: abs('/blog'),
  name: 'Blog de Daniel NAGOLOUM TALLA',
  inLanguage: 'fr-FR',
  author: person,
  isPartOf: { '@id': WEBSITE_ID },
  blogPost: posts.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: abs(`/blog/${p.id}`) })),
});

export const graph = (nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });
