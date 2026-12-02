import React, { useRef } from 'react';
import usePageCraft from '../lib/craft/usePageCraft';
import Work from '../components/work/Work';
import usePageMeta from '../hooks/usePageMeta';
import { portfolioMeta } from '../lib/seo/pages';

const PortfolioPage = () => {
  const ref = useRef(null);
  usePageCraft(ref);
  usePageMeta(portfolioMeta());
  return (
    <div className="page" ref={ref}>
      <Work />
    </div>
  );
};

export default PortfolioPage;
