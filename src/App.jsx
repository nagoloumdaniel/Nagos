import React, { Suspense, lazy, useLayoutEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './App.css';
import Header          from './components/header/Header';
import Footer          from './components/footer/Footer';
import Scrollup        from './components/scrollup/Scrollup';
import HomePage        from './pages/HomePage';
import './lib/craft/craft.css';

/* Pages secondaires chargées à la demande (code-splitting) */
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const BlogPage      = lazy(() => import('./pages/BlogPage'));
const BlogPostPage  = lazy(() => import('./pages/BlogPostPage'));
const ProjectPage   = lazy(() => import('./pages/ProjectPage'));
const NotFoundPage  = lazy(() => import('./pages/NotFoundPage'));
const MentionsLegalesPage = lazy(() => import('./pages/LegalPage').then(m => ({ default: m.MentionsLegalesPage })));
const ConfidentialitePage = lazy(() => import('./pages/LegalPage').then(m => ({ default: m.ConfidentialitePage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  /* Nouvelle page : départ en haut, même avec une ancre (l'accueil défile ensuite jusqu'à la section).
     Effet de mise en page, placé avant <main> : il passe avant les mesures du craft de la page. */
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <>
      {/* Fond : grille de points + repères pointillés */}
      <div className="bg-grid" aria-hidden="true">
        <span className="bg-grid__line bg-grid__line--l" />
        <span className="bg-grid__line bg-grid__line--r" />
      </div>

      <Header />
      <ScrollToTop />

      <main className="main">
        <Suspense fallback={<div className="page" />}>
          <Routes>
            <Route path="/"          element={<HomePage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/portfolio/:id" element={<ProjectPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<BlogPostPage />} />
            <Route path="/mentions-legales" element={<MentionsLegalesPage />} />
            <Route path="/confidentialite" element={<ConfidentialitePage />} />
            {/* Ancienne page : redirige vers la section Contact de l'accueil */}
            <Route path="/contact"   element={<Navigate to="/#contact" replace />} />
            <Route path="*"          element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <Scrollup />
    </>
  );
}

export default App;
