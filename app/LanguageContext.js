'use client';
import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  // Simple dictionary for demonstration
  const t = (key) => {
    const dictionary = {
      'Home': { en: 'Home', hi: 'होम', gu: 'હોમ' },
      'Services': { en: 'Services', hi: 'सेवाएं', gu: 'સેવાઓ' },
      'Courses': { en: 'Courses', hi: 'पाठ्यक्रम', gu: 'અભ્યાસક્રમો' },
      'Products': { en: 'Products', hi: 'उत्पाद', gu: 'ઉત્પાદનો' },
      'Book Repair': { en: 'Book Repair', hi: 'रिपेयर बुक करें', gu: 'રિપેર બુક કરો' },
    };
    return dictionary[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
