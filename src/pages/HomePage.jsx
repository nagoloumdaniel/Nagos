import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Home           from '../components/home/Home';
import About          from '../components/about/About';
import Skills         from '../components/skills/Skills';
import GithubActivity from '../components/github/GithubActivity';
import Services       from '../components/services/Services';
import Qualifications from '../components/qualifications/Qualifications';
import Contact        from '../components/contact/Contact';
import usePageMeta    from '../hooks/usePageMeta';
import { homeMeta }   from '../lib/seo/pages';
import useHomeCraft, { goToSection } from '../lib/craft/useHomeCraft';

const HomePage = () => {
  const { hash } = useLocation();
  useHomeCraft();

  usePageMeta(homeMeta);

  useEffect(() => {
    if (hash) goToSection(hash.slice(1));
  }, [hash]);

  return (
    <>
      <Home />
      <About />
      <Skills />
      <GithubActivity />
      <Services />
      <Qualifications />
      <Contact />
    </>
  );
};

export default HomePage;
