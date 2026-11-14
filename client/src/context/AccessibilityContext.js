import React, { createContext, useContext, useState, useEffect } from 'react';

const AccessibilityContext = createContext();

export const AccessibilityProvider = ({ children }) => {
  const [fontSize, setFontSize] = useState(() => {
    return localStorage.getItem('reachout_font_size') || 'base';
  });

  const [fontFamily, setFontFamily] = useState(() => {
    return localStorage.getItem('reachout_font_family') || 'standard';
  });

  const [highContrast, setHighContrast] = useState(() => {
    return localStorage.getItem('reachout_high_contrast') === 'true';
  });

  const [screenReaderHints] = useState(true);

  useEffect(() => {
    localStorage.setItem('reachout_font_size', fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('reachout_font_family', fontFamily);
  }, [fontFamily]);

  useEffect(() => {
    localStorage.setItem('reachout_high_contrast', highContrast.toString());
  }, [highContrast]);

  const increaseFontSize = () => {
    if (fontSize === 'sm') setFontSize('base');
    else if (fontSize === 'base') setFontSize('lg');
    else if (fontSize === 'lg') setFontSize('xl');
  };

  const decreaseFontSize = () => {
    if (fontSize === 'xl') setFontSize('lg');
    else if (fontSize === 'lg') setFontSize('base');
    else if (fontSize === 'base') setFontSize('sm');
  };

  const resetFontSize = () => {
    setFontSize('base');
  };

  const toggleHighContrast = () => {
    setHighContrast((prev) => !prev);
  };

  const toggleFontFamily = () => {
    setFontFamily((prev) => {
      if (prev === 'standard') return 'accessible';
      if (prev === 'accessible') return 'dyslexic';
      return 'standard';
    });
  };

  const getFontClass = () => {
    if (fontFamily === 'accessible') return 'f-accessible';
    if (fontFamily === 'dyslexic') return 'f-dyslexic';
    return 'f-standard';
  };

  const getFontSizeClass = () => {
    return `font-scale-${fontSize}`;
  };

  return (
    <AccessibilityContext.Provider
      value={{
        fontSize,
        fontFamily,
        highContrast,
        screenReaderHints,
        increaseFontSize,
        decreaseFontSize,
        resetFontSize,
        toggleHighContrast,
        toggleFontFamily,
        getFontClass,
        getFontSizeClass,
      }}
    >
      <div
        className={`${getFontClass()} ${getFontSizeClass()} ${
          highContrast ? 'high-contrast' : ''
        } min-h-screen flex flex-col transition-all duration-200`}
      >
        {children}
      </div>
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
