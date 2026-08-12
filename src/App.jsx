import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import History from './components/History';
import Gallery from './components/Gallery';
import Menu from './components/Menu';
import FindUs from './components/FindUs';
import Footer from './components/Footer';
import { themeConfig } from '../theme.config';

function App() {
  useEffect(() => {
    const root = document.documentElement;
    
    // Setup background helper
    const setBg = (prop, value) => {
      root.style.setProperty(prop, value.startsWith('http') || value.startsWith('url') ? (value.startsWith('url') ? value : `url('${value}')`) : value);
    };

    // Global
    root.style.setProperty('--primary-color', themeConfig.global.primary);
    root.style.setProperty('--secondary-color', themeConfig.global.secondary);
    root.style.setProperty('--text-color', themeConfig.global.text);
    
    const bg = themeConfig.global.background;
    if (bg.startsWith('http') || bg.startsWith('url')) {
      root.style.setProperty('--bg-color', 'transparent');
      document.body.style.backgroundImage = bg.startsWith('url') ? bg : `url('${bg}')`;
    } else {
      root.style.setProperty('--bg-color', bg);
      document.body.style.backgroundImage = '';
    }

    // Fonts
    root.style.setProperty('--heading-font', themeConfig.fonts.heading);
    root.style.setProperty('--title-font', themeConfig.fonts.title);
    root.style.setProperty('--body-font', themeConfig.fonts.body);
    
    // Section 1 vars
    setBg('--s1-bg', themeConfig.section1.background);
    root.style.setProperty('--s1-primary', themeConfig.section1.primary);
    root.style.setProperty('--s1-secondary', themeConfig.section1.secondary);
    root.style.setProperty('--s1-title', themeConfig.section1.title);
    root.style.setProperty('--s1-subtitle', themeConfig.section1.subtitle);
    root.style.setProperty('--s1-text', themeConfig.section1.text);

    // Section 2 vars
    setBg('--s2-bg', themeConfig.section2.background);
    root.style.setProperty('--s2-primary', themeConfig.section2.primary);
    root.style.setProperty('--s2-secondary', themeConfig.section2.secondary);
    root.style.setProperty('--s2-title', themeConfig.section2.title);
    root.style.setProperty('--s2-subtitle', themeConfig.section2.subtitle);
    root.style.setProperty('--s2-text', themeConfig.section2.text);
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      {themeConfig.toggles.showHistory && <History />}
      {themeConfig.toggles.showGallery && <Gallery />}
      <Menu />
      {themeConfig.toggles.showFindUs && <FindUs />}
      <Footer />
    </>
  );
}

export default App;
