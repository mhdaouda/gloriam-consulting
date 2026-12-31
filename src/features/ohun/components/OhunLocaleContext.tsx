'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  readStoredOhunLocale,
  writeStoredOhunLocale,
} from '../services/localePreference';
import type { OhunLocale } from '../types/ohun';

type OhunLocaleContextValue = {
  locale: OhunLocale;
  forcedLocale?: OhunLocale;
  setLocale: (next: OhunLocale) => void;
  getLocalizedHref: (target: 'landing' | 'demo', lang?: OhunLocale) => string;
};

const OhunLocaleContext = createContext<OhunLocaleContextValue | null>(null);

export function OhunLocaleProvider({
  forcedLocale,
  children,
}: {
  forcedLocale?: OhunLocale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<OhunLocale>(forcedLocale ?? 'fr');

  useEffect(() => {
    if (forcedLocale) {
      setLocaleState(forcedLocale);
      return;
    }
    const stored = readStoredOhunLocale();
    if (stored) {
      setLocaleState(stored);
    }
  }, [forcedLocale]);

  const setLocale = useCallback((next: OhunLocale) => {
    setLocaleState(next);
    writeStoredOhunLocale(next);
  }, []);

  const getLocalizedHref = useCallback(
    (target: 'landing' | 'demo', lang?: OhunLocale) => {
      const effective = lang ?? locale;
      const suffix = target === 'demo' ? 'demo/' : '';
      if (forcedLocale || lang) {
        return `/${effective}/ohun/${suffix}`;
      }
      return `/ohun/${suffix}`;
    },
    [forcedLocale, locale]
  );

  return (
    <OhunLocaleContext.Provider
      value={{ locale, forcedLocale, setLocale, getLocalizedHref }}
    >
      {children}
    </OhunLocaleContext.Provider>
  );
}

export function useOhunLocale(): OhunLocaleContextValue {
  const ctx = useContext(OhunLocaleContext);
  if (!ctx) {
    throw new Error('useOhunLocale must be used inside OhunLocaleProvider');
  }
  return ctx;
}
