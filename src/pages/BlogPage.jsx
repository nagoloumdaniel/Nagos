import React, { useRef } from 'react';
import usePageCraft from '../lib/craft/usePageCraft';
import Blog from '../components/blog/Blog';
import usePageMeta from '../hooks/usePageMeta';
import { blogMeta } from '../lib/seo/pages';

const BlogPage = () => {
  const ref = useRef(null);
  usePageCraft(ref);
  usePageMeta(blogMeta());
  return (
    <div className="page" ref={ref}>
      <Blog />
    </div>
  );
};

export default BlogPage;
