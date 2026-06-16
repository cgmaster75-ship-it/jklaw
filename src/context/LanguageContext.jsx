import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('lang') || 'th';
  });

  const toggleLang = () => {
    setLang(prev => {
      const next = prev === 'th' ? 'en' : 'th';
      localStorage.setItem('lang', next);
      return next;
    });
  };

  const t = (value) => {
    if (typeof value === 'object' && value !== null) {
      return value[lang] || value['th'] || '';
    }
    return value;
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
