import {createContext, useCallback, useContext, useState} from 'react';
import type {ReactNode} from 'react';

export type AppLanguage = 'te' | 'en';

interface LanguageState {
  lang: AppLanguage;
  setLang: (next: AppLanguage) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageState | null>(null);

function readStoredLang(): AppLanguage {
  if (typeof window === 'undefined') return 'te';
  try {
    const saved = window.localStorage.getItem('sspart_lang');
    if (saved === 'te' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'te';
}

export function LanguageProvider({children}: {children: ReactNode}) {
  const [lang, setLangState] = useState<AppLanguage>(readStoredLang);

  const setLang = useCallback((next: AppLanguage) => {
    setLangState(next);
    try {
      window.localStorage.setItem('sspart_lang', next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: AppLanguage = prev === 'te' ? 'en' : 'te';
      try {
        window.localStorage.setItem('sspart_lang', next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  return (
    <LanguageContext.Provider value={{lang, setLang, toggleLang}}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
