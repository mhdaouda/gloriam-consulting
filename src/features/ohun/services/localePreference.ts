import type { OhunLocale } from '../types/ohun';

const LOCALE_STORAGE_KEY = 'ohun-locale';

export function readStoredOhunLocale(): OhunLocale | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return val === 'en' || val === 'fr' ? val : null;
  } catch {
    return null;
  }
}

export function writeStoredOhunLocale(locale: OhunLocale): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Non-fatal: silently ignore restricted storage
  }
}
