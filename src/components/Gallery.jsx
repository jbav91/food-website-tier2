import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function Gallery() {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Dynamically load all images from the src/assets/images directory
  const imageModules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp,svg}', { eager: true, query: '?url', import: 'default' });
  const images = Object.values(imageModules);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  // Optional: Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="gallery">
      <div className="container">
        <h2 className="section-title">{t('gallery.title')}</h2>
        
        <div className="carousel-container" style={{ position: 'relative', maxWidth: '800px', margin: '0 auto', overflow: 'hidden', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
          <div 
            className="carousel-track" 
            style={{ 
              display: 'flex', 
              transition: 'transform 0.5s ease-in-out',
              transform: `translateX(-${currentIndex * 100}%)`
            }}
          >
            {images.map((src, index) => (
              <img 
                key={index} 
                src={src} 
                alt={`Sapori Siciliani gallery image ${index + 1} showcasing our ambiance and dishes`} 
                style={{ width: '100%', flexShrink: 0, objectFit: 'cover', height: '450px' }} 
              />
            ))}
          </div>

          {images.length > 1 && (
            <>
              <button 
                onClick={prevSlide} 
                style={{ 
                  position: 'absolute', top: '50%', left: '15px', transform: 'translateY(-50%)', 
                  background: 'rgba(255,255,255,0.7)', color: '#333', border: 'none', 
                  padding: '12px 18px', cursor: 'pointer', borderRadius: '50%', 
                  fontSize: '1.2rem', fontWeight: 'bold', transition: 'background 0.3s' 
                }}
                onMouseOver={e => e.target.style.background = 'rgba(255,255,255,1)'}
                onMouseOut={e => e.target.style.background = 'rgba(255,255,255,0.7)'}
              >
                &#10094;
              </button>
              <button 
                onClick={nextSlide} 
                style={{ 
                  position: 'absolute', top: '50%', right: '15px', transform: 'translateY(-50%)', 
                  background: 'rgba(255,255,255,0.7)', color: '#333', border: 'none', 
                  padding: '12px 18px', cursor: 'pointer', borderRadius: '50%', 
                  fontSize: '1.2rem', fontWeight: 'bold', transition: 'background 0.3s' 
                }}
                onMouseOver={e => e.target.style.background = 'rgba(255,255,255,1)'}
                onMouseOut={e => e.target.style.background = 'rgba(255,255,255,0.7)'}
              >
                &#10095;
              </button>
            </>
          )}

          {/* Dots Indicator */}
          <div style={{ position: 'absolute', bottom: '15px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px' }}>
            {images.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                style={{
                  width: '12px', height: '12px', borderRadius: '50%', border: 'none', cursor: 'pointer',
                  background: idx === currentIndex ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.5)',
                  transition: 'background 0.3s'
                }}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Gallery;
