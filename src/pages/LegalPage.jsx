import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import usePageCraft from '../lib/craft/usePageCraft';
import usePageMeta from '../hooks/usePageMeta';
import { legalMeta } from '../lib/seo/pages';
import { legalPages } from '../lib/contenu/legal';
import './LegalPage.css';

const LegalPage = ({ id }) => {
  const craftRef = useRef(null);
  usePageCraft(craftRef);
  const page = legalPages[id];
  usePageMeta(legalMeta(id));

  return (
    <div className="page legal" ref={craftRef}>
      <div className="legal__container container">
        <nav className="legal__crumbs" aria-label="Fil d'Ariane">
          <Link to="/"><i className="uil uil-arrow-left" aria-hidden="true" /> Accueil</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{page.title}</span>
        </nav>

        <h1 className="legal__title">{page.title}</h1>
        <p className="legal__date">Mis à jour le {page.updated}</p>

        {page.sections.map((s) => (
          <section key={s.title} className="legal__section">
            <h2>{s.title}</h2>
            {s.paras.map((t) => <p key={t}>{t}</p>)}
          </section>
        ))}
      </div>
    </div>
  );
};

export const MentionsLegalesPage = () => <LegalPage id="mentions-legales" />;
export const ConfidentialitePage = () => <LegalPage id="confidentialite" />;
export default LegalPage;
