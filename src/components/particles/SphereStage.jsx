import React, { useEffect, useState } from 'react';
import ParticleSphere from './ParticleSphere';
import './SphereStage.css';

const isDark = () => document.body.classList.contains('dark-theme');

/* La sphère se pose directement sur le fond de la page et suit le thème du site */
const SphereStage = () => {
  const [dark, setDark] = useState(isDark);
  useEffect(() => {
    const sync = () => setDark(isDark());
    window.addEventListener('themechange', sync);
    return () => window.removeEventListener('themechange', sync);
  }, []);

  return (
    <div className="sphere-stage">
      <div className="sphere-stage__sphere">
        <ParticleSphere dark={dark} />
      </div>
    </div>
  );
};

export default SphereStage;
