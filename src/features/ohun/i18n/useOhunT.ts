'use client';

import { useMemo } from 'react';
import { fr, type OhunDictionary } from './fr';
import { en } from './en';
import type { OhunLocale } from '../types/ohun';

export function getOhunDictionary(locale: OhunLocale): OhunDictionary {
  return locale === 'en' ? en : fr;
}

export function interpolate(
  template: string,
  params: Record<string, string | number>
): string {
  return Object.entries(params).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, String(value)),
    template
  );
}

export function useOhunT(locale: OhunLocale) {
  return useMemo(() => getOhunDictionary(locale), [locale]);
}
