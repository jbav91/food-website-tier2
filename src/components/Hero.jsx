import React from 'react';
import { useTranslation } from 'react-i18next';

function Hero() {
  const { t } = useTranslation();

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-image">
            {/* Using one of the uploaded images as the hero picture */}
            <img src="/logo/logo.png" alt="Sapori Siciliani cafe and restaurant welcoming exterior view"/>
          </div>
          <div className="hero-text">
            <h1>Sapori Siciliani</h1>
            <p>{t('hero.tagline')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
