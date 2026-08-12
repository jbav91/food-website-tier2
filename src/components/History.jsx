import React from 'react';
import { useTranslation } from 'react-i18next';

function History() {
  const { t } = useTranslation();

  return (
    <section id="history">
      <div className="container">
        <h2 className="section-title">{t('history.title')}</h2>
        <div className="history-content">
          <div className="history-text">
            <p>{t('history.content')}</p>
          </div>
          <div className="history-image">
            <img src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800" alt="Interior view of our cozy cafe with warm lighting" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default History;
