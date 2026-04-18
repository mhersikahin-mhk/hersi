import React, { createContext, useContext, useEffect, useState } from 'react';

type Language = 'en' | 'so';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    'nav.home': 'Home',
    'nav.summaries': 'Book Summaries',
    'nav.reports': 'Reports',
    'nav.articles': 'Articles',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.admin': 'Admin',
    'hero.title': 'Hersi Insights',
    'hero.subtitle': 'Navigating Knowledge, Finance, and Politics in Two Languages.',
    'home.latest': 'Latest Insights',
    'home.popular': 'Popular Content',
    'footer.rights': 'All rights reserved.',
    'auth.login': 'Log In',
    'auth.logout': 'Sign Out',
    'cta.subscribe': 'Subscribe to Newsletter',
    'cta.download': 'Download Report'
  },
  so: {
    'nav.home': 'Hoyga',
    'nav.summaries': 'Dulucda Buugaagta',
    'nav.reports': 'Warbixinnada',
    'nav.articles': 'Maqaallada',
    'nav.about': 'Ku Saabsan',
    'nav.contact': 'Xiriir',
    'nav.admin': 'Maamulka',
    'hero.title': 'Hersi Insights',
    'hero.subtitle': 'Ku dhex soco cilmiga, maaliyadda, iyo siyaasadda laba luuqadood.',
    'home.latest': 'Wararkii Ugu Dambeeyay',
    'home.popular': 'Waxa Ugu Caansan',
    'footer.rights': 'Dhammaan xuquuqdu waa dhowran yihiin.',
    'auth.login': 'Soo Gal',
    'auth.logout': 'Ka Bax',
    'cta.subscribe': 'Isku qor Warsidaha',
    'cta.download': 'Soo dagsado Warbixinta'
  }
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: (k) => k
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem('lang') as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: string) => {
    return (translations[lang] as any)[key] || (translations['en'] as any)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
