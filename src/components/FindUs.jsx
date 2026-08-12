import React from 'react';
import { useTranslation } from 'react-i18next';

function FindUs() {
  const { t } = useTranslation();

  return (
    <section id="find-us">
      <div className="container">
        <h2 className="section-title">{t('findus.title')}</h2>
        <div className="map-container">
          <iframe 
            src="https://maps.google.com/maps?q=Sapori%20Siciliani%20Budapest&t=&z=15&ie=UTF8&iwloc=&output=embed" 
            width="100%" 
            height="450" 
            style={{ border: 0, borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} 
            allowFullScreen="" 
            loading="lazy"
            title="Google Maps Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default FindUs;
