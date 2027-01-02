'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FaArrowLeft, FaMoon, FaSun, FaBalanceScale } from 'react-icons/fa';
import { useTheme } from '@/contexts/ThemeContext';
import { OhunBrandMark } from './OhunBrandMark';
import { useOhunLocale } from './OhunLocaleContext';
import { useOhunT } from '../i18n/useOhunT';
import type { OhunLocale } from '../types/ohun';

type OhunShellProps = {
  activePage: 'landing' | 'demo';
  children: React.ReactNode;
};

export function OhunShell({ activePage, children }: OhunShellProps) {
  const { locale, forcedLocale, setLocale, getLocalizedHref } = useOhunLocale();
  const { theme, toggleTheme, mounted } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const t = useOhunT(locale);

  const handleLanguageSwitch = (targetLocale: OhunLocale) => {
    setLocale(targetLocale);
    if (forcedLocale) {
      const target = pathname?.includes('/demo') ? 'demo' : 'landing';
      router.push(getLocalizedHref(target, targetLocale));
    }
  };

  const year = new Date().getFullYear();

  return (
    <div className="ohun-scope relative z-[2] flex min-h-screen flex-col">
      <header className="ohun-no-print sticky top-0 z-40 border-b border-[var(--ohun-border)] bg-[var(--ohun-bg)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              href={getLocalizedHref('landing')}
              className="flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline"
            >
              <OhunBrandMark className="h-8 w-8" />
              <div className="leading-tight">
                <span className="ohun-serif block text-2xl font-semibold tracking-tight text-[var(--ohun-text)]">
                  {t.brand.name}
                </span>
                <span className="hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ohun-text-soft)] sm:block">
                  {t.brand.tagline}
                </span>
              </div>
            </Link>

            <span className="hidden h-6 w-px bg-[var(--ohun-border)] md:block" aria-hidden />

            <nav className="hidden items-center gap-2 md:flex" aria-label="Ohun">
              <Link
                href={getLocalizedHref('landing')}
                className={`rounded-[2px] border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] transition ${
                  activePage === 'landing'
                    ? 'border-[var(--ohun-primary)] bg-[var(--ohun-primary-soft)] text-[var(--ohun-primary)]'
                    : 'border-transparent text-[var(--ohun-text-muted)] hover:border-[var(--ohun-border)] hover:text-[var(--ohun-text)]'
                }`}
              >
                {t.nav.overview}
              </Link>
              <Link
                href={getLocalizedHref('demo')}
                className={`rounded-[2px] border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] transition ${
                  activePage === 'demo'
                    ? 'border-[var(--ohun-primary)] bg-[var(--ohun-primary-soft)] text-[var(--ohun-primary)]'
                    : 'border-transparent text-[var(--ohun-text-muted)] hover:border-[var(--ohun-border)] hover:text-[var(--ohun-text)]'
                }`}
              >
                {t.nav.demo}
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href={`/${locale}/`}
              className="hidden items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--ohun-text-muted)] transition hover:bg-[var(--ohun-surface-muted)] hover:text-[var(--ohun-text)] lg:inline-flex"
            >
              <FaArrowLeft className="h-3 w-3" aria-hidden />
              {t.nav.backToGloriam}
            </Link>

            {/* FR / EN Switcher preserving active sub-route */}
            <div
              className="inline-flex rounded-[2px] border border-[var(--ohun-border-strong)] bg-[var(--ohun-surface)] p-0.5"
              role="group"
              aria-label="Language"
            >
              {(['fr', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageSwitch(lang)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase transition ${
                    locale === lang
                      ? 'bg-[var(--ohun-primary)] text-[var(--ohun-primary-contrast)]'
                      : 'text-[var(--ohun-text-muted)] hover:text-[var(--ohun-text)]'
                  }`}
                  aria-pressed={locale === lang}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* Theme toggle synchronized with Gloriam ThemeContext */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--ohun-border)] bg-[var(--ohun-surface)] text-[var(--ohun-text-muted)] transition hover:border-[var(--ohun-primary)] hover:text-[var(--ohun-text)]"
            >
              {mounted && theme === 'dark' ? (
                <FaSun className="h-3.5 w-3.5" aria-hidden />
              ) : (
                <FaMoon className="h-3.5 w-3.5" aria-hidden />
              )}
            </button>

            {activePage === 'landing' && (
              <Link
                href={getLocalizedHref('demo')}
                className="ohun-btn-primary hidden rounded-lg px-3.5 py-1.5 text-xs font-semibold sm:inline-flex"
              >
                {t.nav.openDemo}
              </Link>
            )}
          </div>
        </div>

        {/* Compact mobile sub-nav */}
        <div className="flex items-center justify-between gap-2 border-t border-[var(--ohun-border)] px-4 py-2 md:hidden">
          <div className="flex items-center gap-1">
            <Link
              href={getLocalizedHref('landing')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                activePage === 'landing'
                  ? 'bg-[var(--ohun-primary-soft)] text-[var(--ohun-primary)]'
                  : 'text-[var(--ohun-text-muted)]'
              }`}
            >
              {t.nav.overview}
            </Link>
            <Link
              href={getLocalizedHref('demo')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                activePage === 'demo'
                  ? 'bg-[var(--ohun-primary-soft)] text-[var(--ohun-primary)]'
                  : 'text-[var(--ohun-text-muted)]'
              }`}
            >
              {t.nav.demo}
            </Link>
          </div>
          <Link
            href={`/${locale}/`}
            className="inline-flex items-center gap-1 text-xs text-[var(--ohun-text-muted)]"
          >
            <FaArrowLeft className="h-2.5 w-2.5" aria-hidden />
            Gloriam
          </Link>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="ohun-no-print border-t border-[var(--ohun-border)] bg-[var(--ohun-bg-subtle)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <OhunBrandMark className="h-7 w-7" />
              <div>
                <p className="ohun-serif text-xl font-semibold leading-none text-[var(--ohun-text)]">
                  {t.brand.name}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ohun-text-soft)]">
                  {t.brand.byGloriam}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--ohun-text-muted)]">
              {t.brand.promise}
            </p>
            <p className="mt-3 text-xs text-[var(--ohun-text-soft)]">{t.footer.demoNote}</p>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-xl border border-[var(--ohun-border)] bg-[var(--ohun-surface)] p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--ohun-accent)]">
                <FaBalanceScale className="h-3.5 w-3.5" aria-hidden />
                {t.footer.legalTitle}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ohun-text-muted)]">
                {t.footer.legalText}
              </p>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ohun-text-soft)]">
              {t.footer.linksTitle}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--ohun-text-muted)]">
              <li>
                <Link
                  href={getLocalizedHref('landing')}
                  className="hover:text-[var(--ohun-primary)]"
                >
                  {t.nav.overview}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref('demo')}
                  className="hover:text-[var(--ohun-primary)]"
                >
                  {t.nav.demo}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact/`}
                  className="hover:text-[var(--ohun-primary)]"
                >
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/`}
                  className="hover:text-[var(--ohun-primary)]"
                >
                  {t.nav.backToGloriam}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[var(--ohun-border)] px-4 py-4 text-center text-xs text-[var(--ohun-text-soft)]">
          {t.footer.copyright.replace('{year}', String(year))}
        </div>
      </footer>
    </div>
  );
}
