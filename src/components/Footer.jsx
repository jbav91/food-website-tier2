import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaInstagram, FaFacebook, FaTiktok, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

function Footer() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'hu' : 'en');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">

          <div className="footer-col">
            <h4 className="footer-heading">{t('footer.explore')}</h4>
            <ul className="footer-links">
              <li><a href="#">{t('navbar.home')}</a></li>
              <li><a href="#history">{t('navbar.history')}</a></li>
              <li><a href="#gallery">{t('navbar.gallery')}</a></li>
              <li><a href="#menu">{t('navbar.menu')}</a></li>
              <li><a href="#find-us">{t('footer.location')}</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">{t('footer.follow')}</h4>
            <ul className="footer-links mb-4">
              <li><a href="#"><FaInstagram className="footer-icon" /> Instagram</a></li>
              <li><a href="#"><FaFacebook className="footer-icon" /> Facebook</a></li>
              <li><a href="#"><FaTiktok className="footer-icon" /> TikTok</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">{t('footer.visit')}</h4>
            <ul className="footer-info">
              <li><FaMapMarkerAlt className="footer-icon" /> Dohány u. 82, 1074 Budapest</li>
              <li><FaPhoneAlt className="footer-icon" /> +36 12345678</li>
              <li><a href="mailto:email@example.com"><FaEnvelope className="footer-icon" /> {t('footer.emailUs')}</a></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            &copy; 2026 jbav91
          </div>
          <button className="footer-lang-btn" onClick={toggleLanguage}>
            🌐 LANGUAGE : {i18n.language === 'en' ? 'ENGLISH' : 'MAGYAR'}
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
