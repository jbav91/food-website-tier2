import React from 'react';
import { useTranslation } from 'react-i18next';
import { useGoogleSheetsMenu } from '../hooks/useGoogleSheetsMenu';

function Menu() {
  const { t, i18n } = useTranslation();
  const { menuData, loading, error } = useGoogleSheetsMenu();

  // Helper to get text based on current language
  const getTrans = (obj) => {
    return obj.translations[i18n.language] || obj.translations['en'];
  };

  if (loading) {
    return (
      <section id="menu">
        <div className="container">
          <h2 className="section-title">{t('menu.title')}</h2>
          <div className="menu-loading">Loading menu...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="menu">
        <div className="container">
          <h2 className="section-title">{t('menu.title')}</h2>
          <div className="menu-error">Error loading menu: {error}</div>
        </div>
      </section>
    );
  }

  return (
    <section id="menu">
      <div className="container">
        <h2 className="section-title">{t('menu.title')}</h2>
        
        {menuData.map((section) => (
          <div className="menu-category" key={section.id}>
            <h3>{getTrans(section).name}</h3>
            <div className="menu-grid">
              {section.items.map(item => (
                <div className="menu-card" key={item.id}>
                  <div className="menu-item-header">
                    <span className="menu-item-title">{getTrans(item).name}</span>
                    <span className="menu-item-price">{item.price} Ft</span>
                  </div>
                  <p className="menu-item-desc">{getTrans(item).description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Menu;
