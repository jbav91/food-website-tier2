export const themeConfig = {
  // Global styles (used for Navbar, Hero, etc.)
  global: {
    background: "linear-gradient(135deg, #fffcf5 0%, #fefae0 100%)",
    primary: "#7f4f24", // Darker for better contrast
    secondary: "#faedcd",
    text: "#2c2c2c",
  },
  
  // Alternating Section 1 (Odd Sections)
  section1: {
    background: "linear-gradient(135deg, #fffcf5 0%, #fefae0 100%)",
    primary: "#7f4f24", 
    secondary: "#faedcd",
    text: "#2c2c2c",
    title: "#582f0e",
    subtitle: "#9c6644",
  },

  // Alternating Section 2 (Even Sections)
  section2: {
    background: "linear-gradient(135deg, #fefae0 0%, #faedcd 100%)",
    primary: "#7f4f24", 
    secondary: "#faedcd",
    text: "#2c2c2c",
    title: "#582f0e",
    subtitle: "#9c6644",
  },

  fonts: {
    title: "'Oswald', sans-serif",
    heading: "'Playfair Display', serif",
    body: "'Inter', sans-serif",
  },
  
  toggles: {
    showHistory: true,
    showGallery: true,
    showFindUs: true,
  }
};
