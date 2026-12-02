import { useEffect } from 'react';
import { SITE_URL, DEFAULT_IMAGE } from '../lib/seo/site';

const upsertMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

/* JSON-LD propre à la page (id fixe, distinct du bloc global de index.html) */
const setPageJsonLd = (json) => {
  let el = document.head.querySelector('script#page-jsonld');
  if (!json) { el?.remove(); return; }
  if (!el) {
    el = document.createElement('script');
    el.id = 'page-jsonld';
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = json.replace(/</g, '\\u003c');
};

/* Titre, description, canonical, Open Graph, Twitter et JSON-LD propres à chaque page.
   Le prérendu (scripts/prerender.mjs) écrit les mêmes valeurs dans le HTML statique. */
const usePageMeta = ({ title, description, path = '/', noindex = false, image = DEFAULT_IMAGE, type = 'website', jsonLd }) => {
  const ld = jsonLd ? JSON.stringify(jsonLd) : '';
  useEffect(() => {
    const url = SITE_URL + path;
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:image', image);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', url);
    setPageJsonLd(ld);
  }, [title, description, path, noindex, image, type, ld]);
};

export default usePageMeta;
