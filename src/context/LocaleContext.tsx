import React, { createContext, useContext, useState } from 'react';

type Locale = 'en' | 'hi';

interface LocaleContextProps {
  locale: Locale;
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextProps | undefined>(undefined);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>('en');
  const toggleLocale = () => setLocale((prev) => (prev === 'en' ? 'hi' : 'en'));
  return (
    <LocaleContext.Provider value={{ locale, toggleLocale }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx;
};
