import React from 'react';
import { useTranslation } from 'react-i18next';
import { themeConfig } from '../../theme.config';

function Navbar() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'hu' : 'en');
  };

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <a href="#hero" style={{ textDecoration: 'none' }}>
          <h2 style={{ color: themeConfig.global.primary, margin: 0, cursor: 'pointer' }}>Logo</h2>
        </a>
        <ul className="nav-links">
          <li><a href="#hero">{t('navbar.home')}</a></li>
          {themeConfig.toggles.showHistory && <li><a href="#history">{t('navbar.history')}</a></li>}
          {themeConfig.toggles.showGallery && <li><a href="#gallery">{t('navbar.gallery')}</a></li>}
          <li><a href="#menu">{t('navbar.menu')}</a></li>
          {themeConfig.toggles.showFindUs && <li><a href="#find-us">{t('navbar.findus')}</a></li>}
        </ul>
        <button className="lang-toggle" onClick={toggleLanguage}>
          {i18n.language === 'en' ? 'HU' : 'EN'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
