'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaBalanceScale,
  FaClock,
  FaExclamationCircle,
  FaLock,
  FaMinus,
  FaPlay,
  FaPlus,
} from 'react-icons/fa';
import { OhunShell } from './OhunShell';
import { useOhunLocale } from './OhunLocaleContext';
import { StatusBadge } from './StatusBadge';
import { OhunSeal } from './OhunSeal';
import { useOhunT } from '../i18n/useOhunT';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

export function OhunLanding() {
  const { locale, getLocalizedHref } = useOhunLocale();
  const t = useOhunT(locale);
  const l = t.landing;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <OhunShell activePage="landing">
      {/* ── HERO : folio éditorial asymétrique + registre vivant ── */}
      <section className="ohun-paper-grid relative overflow-hidden border-b border-[var(--ohun-border-strong)]">
        <div className="relative mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ohun-accent)]">
              <span className="h-1.5 w-1.5 bg-[var(--ohun-accent)]" aria-hidden />
              <span>{l.hero.eyebrow}</span>
            </div>
            <div className="mt-4 h-px w-20 bg-[var(--ohun-accent)]/60" aria-hidden />

            <h1 className="ohun-serif mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.015em] text-[var(--ohun-text)] sm:text-6xl lg:text-[4.35rem]">
              {l.hero.title}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.75] text-[var(--ohun-text-muted)] sm:text-lg">
              {l.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href={getLocalizedHref('demo')}
                className="ohun-btn-primary inline-flex items-center gap-2.5 px-7 py-4 text-sm font-semibold shadow-none"
              >
                <FaPlay className="h-3 w-3" aria-hidden />
                {l.hero.primaryCta}
                <FaArrowRight className="ml-1 h-3 w-3 opacity-70" aria-hidden />
              </Link>
              <Link
                href={`/${locale}/contact/`}
                className="ohun-btn-secondary inline-flex items-center gap-2 px-6 py-4 text-sm font-semibold"
              >
                {l.hero.secondaryCta}
              </Link>
            </div>

            <div className="mt-10 flex max-w-xl flex-col gap-3 border-t border-[var(--ohun-border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ohun-text-soft)]">
                <FaLock className="mt-0.5 h-3 w-3 shrink-0 text-[var(--ohun-accent)]" aria-hidden />
                <span>{l.hero.reassurance}</span>
              </p>
            </div>
          </motion.div>

          {/* Registre d'archive — onglets, lignes pointillées, tampons, sceau */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative">
              {/* Folder index tabs */}
              <div className="flex items-end gap-1 pl-3 pr-1" aria-hidden>
                {[t.workspace.tabs.assets, t.workspace.tabs.proofs, t.workspace.tabs.audit].map(
                  (tabLabel, idx) => (
                    <span
                      key={tabLabel}
                      className={`rounded-t-[3px] border border-b-0 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] ${
                        idx === 0
                          ? 'border-[var(--ohun-border-strong)] bg-[var(--ohun-surface)] text-[var(--ohun-primary)]'
                          : 'border-[var(--ohun-border)] bg-[var(--ohun-bg-subtle)] text-[var(--ohun-text-soft)]'
                      }`}
                    >
                      {tabLabel}
                    </span>
                  )
                )}
              </div>

              <div className="ohun-card ohun-corners relative overflow-hidden rounded-none">
                <div className="flex items-center justify-between gap-3 border-b border-[var(--ohun-border-strong)] bg-[var(--ohun-surface-muted)] px-5 py-3.5">
                  <p className="text-xs font-semibold tracking-wide text-[var(--ohun-text)]">
                    {l.hero.previewHeader}
                  </p>
                  <StatusBadge tone="primary">{l.hero.previewMode}</StatusBadge>
                </div>

                <div className="ohun-ledger-margin px-4 py-3 sm:px-5">
                  <div className="space-y-1 pl-3">
                    {l.hero.previewItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="border-b border-dashed border-[var(--ohun-border)] py-3.5 last:border-b-0"
                      >
                        <div className="flex items-baseline gap-2">
                          <span className="ohun-mono text-[10px] text-[var(--ohun-accent)]">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <p className="ohun-serif shrink-0 text-lg font-semibold leading-snug text-[var(--ohun-text)]">
                            {item.title}
                          </p>
                          <span className="ohun-leader hidden sm:block" aria-hidden />
                          <div className="ml-auto shrink-0 sm:ml-0">
                            {item.status === 'confirmed' && (
                              <StatusBadge
                                tone="success"
                                className="ohun-stamp-ink -rotate-3"
                              >
                                {t.workspace.distributions.confirmationStatuses.confirmed}
                              </StatusBadge>
                            )}
                            {item.status === 'pending' && (
                              <StatusBadge tone="neutral">
                                <FaClock className="h-2.5 w-2.5" aria-hidden />
                                {t.workspace.distributions.confirmationStatuses.pending}
                              </StatusBadge>
                            )}
                            {item.status === 'disputed_question' && (
                              <StatusBadge tone="warning" className="rotate-2">
                                <FaExclamationCircle className="h-2.5 w-2.5" aria-hidden />
                                {t.workspace.distributions.confirmationStatuses.disputed_question}
                              </StatusBadge>
                            )}
                          </div>
                        </div>
                        <p className="mt-1 pl-6 text-xs text-[var(--ohun-text-soft)]">{item.meta}</p>
                      </div>
                    ))}
                  </div>

                  {/* Sceau patrimonial en filigrane / coin */}
                  <div className="pointer-events-none absolute bottom-14 right-4 text-[var(--ohun-seal-ink)] opacity-35 sm:bottom-16 sm:right-6 sm:opacity-55">
                    <OhunSeal className="h-20 w-20 -rotate-12" label="GLORIAM" />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ohun-border-strong)] bg-[var(--ohun-surface-muted)] px-5 py-3.5">
                  <p className="max-w-[65%] text-[11px] leading-snug text-[var(--ohun-text-muted)]">
                    {l.hero.previewFooter}
                  </p>
                  <Link
                    href={getLocalizedHref('demo')}
                    className="inline-flex items-center gap-1.5 border-b border-[var(--ohun-primary)] pb-0.5 text-xs font-semibold text-[var(--ohun-primary)] transition hover:opacity-80"
                  >
                    {t.nav.openDemo}
                    <FaArrowRight className="h-2.5 w-2.5" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── I. DEUX PUBLICs : double page ouverte (book spread) ── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-6 border-b border-[var(--ohun-border-strong)] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ohun-accent)]">
              <span className="ohun-serif text-xl italic">I.</span>
              <span className="h-px w-8 bg-[var(--ohun-accent)]/50" aria-hidden />
              {l.audiences.eyebrow}
            </p>
            <h2 className="ohun-serif mt-3 max-w-2xl text-3xl font-semibold leading-tight text-[var(--ohun-text)] sm:text-5xl">
              {l.audiences.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ohun-text-muted)] lg:col-span-4">
            {l.audiences.subtitle}
          </p>
        </div>

        <div className="ohun-book-spread mt-10 grid md:grid-cols-2">
          {[
            { data: l.audiences.pro, roman: 'I', badgeTone: 'primary' as const },
            { data: l.audiences.family, roman: 'II', badgeTone: 'accent' as const },
          ].map(({ data, roman, badgeTone }, idx) => (
            <article
              key={roman}
              className={`relative p-7 sm:p-10 lg:p-12 ${
                idx === 0 ? 'border-b border-[var(--ohun-border)] md:border-b-0 md:border-r md:border-[var(--ohun-border)]' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <StatusBadge tone={badgeTone}>{data.badge}</StatusBadge>
                <span className="ohun-serif select-none text-6xl font-semibold italic leading-none text-[var(--ohun-border-strong)] sm:text-7xl" aria-hidden>
                  {roman}
                </span>
              </div>

              <h3 className="ohun-serif mt-6 text-3xl font-semibold leading-tight text-[var(--ohun-text)] sm:text-[2rem]">
                {data.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ohun-text-muted)] sm:text-base">
                {data.description}
              </p>

              <ul className="mt-8 divide-y divide-[var(--ohun-border)] border-y border-[var(--ohun-border)]">
                {data.bullets.map((b, i) => (
                  <li key={i} className="flex items-baseline gap-3 py-3 text-sm text-[var(--ohun-text)]">
                    <span className="ohun-mono text-[11px] font-semibold text-[var(--ohun-accent)]">
                      {String.fromCharCode(97 + i)}.
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ── II. PARCOURS : bande continue numérotée façon registre ── */}
      <section className="border-y border-[var(--ohun-border-strong)] bg-[var(--ohun-bg-subtle)] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 border-b border-[var(--ohun-border-strong)] pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ohun-accent)]">
                <span className="ohun-serif text-xl italic">II.</span>
                <span className="h-px w-8 bg-[var(--ohun-accent)]/50" aria-hidden />
                {l.workflow.eyebrow}
              </p>
              <h2 className="ohun-serif mt-3 max-w-3xl text-3xl font-semibold leading-tight text-[var(--ohun-text)] sm:text-4xl">
                {l.workflow.title}
              </h2>
            </div>
          </div>

          <div className="mt-0 grid border-x border-b border-[var(--ohun-border-strong)] bg-[var(--ohun-surface)] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[var(--ohun-border-strong)]">
            {l.workflow.steps.map((step, idx) => (
              <div
                key={step.number}
                className={`p-7 sm:p-8 ${
                  idx < l.workflow.steps.length - 1
                    ? 'border-b border-[var(--ohun-border)] lg:border-b-0'
                    : ''
                } ${idx % 2 === 0 ? 'sm:border-r sm:border-[var(--ohun-border)] lg:border-r-0' : ''}`}
              >
                <div className="flex items-baseline justify-between border-b border-[var(--ohun-border)] pb-4">
                  <span className="ohun-serif text-6xl font-semibold leading-none text-[var(--ohun-primary)]">
                    {step.number}
                  </span>
                  <span className="ohun-serif text-2xl italic text-[var(--ohun-accent)]" aria-hidden>
                    {ROMAN[idx]}
                  </span>
                </div>
                <h3 className="ohun-serif mt-5 text-2xl font-semibold text-[var(--ohun-text)]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ohun-text-muted)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── III. DISTINCTIONS : index typographique (aucune carte) ── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ohun-accent)]">
            <span className="ohun-serif text-xl italic">III.</span>
            <span className="h-px w-8 bg-[var(--ohun-accent)]/50" aria-hidden />
            {l.pillars.eyebrow}
          </p>
          <h2 className="ohun-serif mt-3 text-3xl font-semibold leading-tight text-[var(--ohun-text)] sm:text-5xl">
            {l.pillars.title}
          </h2>
        </div>

        <div className="mt-12 border-y border-[var(--ohun-border-strong)]">
          {l.pillars.items.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="group grid gap-3 border-b border-[var(--ohun-border)] py-7 transition-colors last:border-b-0 hover:bg-[var(--ohun-surface-muted)] sm:px-4 md:grid-cols-12 md:items-baseline md:gap-6 md:py-8"
            >
              <div className="flex items-center gap-4 md:col-span-2">
                <span className="ohun-serif w-8 text-2xl font-semibold italic text-[var(--ohun-accent)]">
                  {ROMAN[idx] ?? String(idx + 1)}
                </span>
                <span className="h-px w-6 bg-[var(--ohun-border-strong)] transition-all group-hover:w-10 group-hover:bg-[var(--ohun-accent)]" aria-hidden />
              </div>
              <h3 className="ohun-serif text-2xl font-semibold text-[var(--ohun-text)] md:col-span-4">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ohun-text-muted)] md:col-span-6">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── IV. CADRE LÉGAL : encadrement à double filet (acte / certificat) ── */}
      <section className="px-4 py-6 sm:px-6 md:py-10">
        <div className="mx-auto max-w-6xl">
          <div className="ohun-double-frame relative overflow-hidden bg-[var(--ohun-surface)] p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-8 -top-8 text-[var(--ohun-accent)] opacity-10" aria-hidden>
              <OhunSeal className="h-48 w-48" label="ARCHIVE" />
            </div>

            <div className="relative max-w-3xl">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ohun-accent)]">
                <span className="ohun-serif text-xl italic">IV.</span>
                <span className="h-px w-8 bg-[var(--ohun-accent)]/50" aria-hidden />
                {l.trust.eyebrow}
              </p>
              <h2 className="ohun-serif mt-3 text-3xl font-semibold text-[var(--ohun-text)] sm:text-4xl">
                {l.trust.title}
              </h2>
            </div>

            <div className="relative mt-10 grid gap-8 border-t border-[var(--ohun-border)] pt-8 md:grid-cols-2 md:gap-12">
              <div className="md:pr-10 md:border-r md:border-[var(--ohun-border)]">
                <h3 className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ohun-accent)]">
                  <FaBalanceScale className="h-4 w-4" aria-hidden />
                  {l.trust.legalHeading}
                </h3>
                <p className="mt-4 text-sm leading-[1.8] text-[var(--ohun-text-muted)]">
                  {l.trust.legalBody}
                </p>
              </div>

              <div>
                <h3 className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ohun-primary)]">
                  <FaLock className="h-3.5 w-3.5" aria-hidden />
                  {l.trust.demoHeading}
                </h3>
                <p className="mt-4 text-sm leading-[1.8] text-[var(--ohun-text-muted)]">
                  {l.trust.demoBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── V. FAQ : accordéon éditorial à filets simples ── */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-24">
        <div className="border-b border-[var(--ohun-border-strong)] pb-8 text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ohun-accent)]">
            <span className="ohun-serif text-xl italic">V.</span>
            <span className="h-px w-8 bg-[var(--ohun-accent)]/50" aria-hidden />
            {l.faq.eyebrow}
          </p>
          <h2 className="ohun-serif mt-3 text-3xl font-semibold text-[var(--ohun-text)] sm:text-4xl">
            {l.faq.title}
          </h2>
        </div>

        <div className="divide-y divide-[var(--ohun-border-strong)] border-b border-[var(--ohun-border-strong)]">
          {l.faq.items.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-baseline justify-between gap-5 py-6 text-left transition hover:opacity-90"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="ohun-serif w-7 shrink-0 text-xl italic text-[var(--ohun-accent)]">
                      {ROMAN[idx]}
                    </span>
                    <span className="ohun-serif text-xl font-semibold text-[var(--ohun-text)] sm:text-2xl">
                      {item.q}
                    </span>
                  </span>
                  {isOpen ? (
                    <FaMinus className="h-3.5 w-3.5 shrink-0 translate-y-0.5 text-[var(--ohun-accent)]" aria-hidden />
                  ) : (
                    <FaPlus className="h-3.5 w-3.5 shrink-0 translate-y-0.5 text-[var(--ohun-text-soft)]" aria-hidden />
                  )}
                </button>
                {isOpen && (
                  <div className="pb-7 pl-11 pr-6 text-sm leading-[1.8] text-[var(--ohun-text-muted)] sm:pl-11 sm:text-base">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── CTA FINAL : sceau + encre profonde, bord franc ── */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 md:pb-28">
        <div className="ohun-corners relative overflow-hidden bg-[var(--ohun-primary)] px-7 py-14 text-[var(--ohun-primary-contrast)] sm:px-12 md:px-16 md:py-20">
          <div className="pointer-events-none absolute -bottom-10 -right-6 text-[var(--ohun-primary-contrast)] opacity-10" aria-hidden>
            <OhunSeal className="h-64 w-64" />
          </div>
          <div className="pointer-events-none absolute inset-4 border border-[var(--ohun-primary-contrast)]/20" aria-hidden />

          <div className="relative max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] opacity-85">
              <span className="h-1.5 w-1.5 bg-[var(--ohun-accent)]" aria-hidden />
              {l.finalCta.eyebrow}
            </p>
            <h2 className="ohun-serif mt-4 text-4xl font-semibold leading-[1.1] sm:text-5xl">
              {l.finalCta.title}
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed opacity-90 sm:text-base">
              {l.finalCta.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={getLocalizedHref('demo')}
                className="inline-flex items-center gap-2.5 rounded-[2px] bg-[#FAF7F0] px-7 py-3.5 text-sm font-semibold text-[#1D4A3E] transition hover:bg-white"
              >
                <FaPlay className="h-3 w-3" aria-hidden />
                {l.finalCta.primary}
              </Link>
              <Link
                href={`/${locale}/contact/`}
                className="inline-flex items-center gap-2 rounded-[2px] border border-[var(--ohun-primary-contrast)]/45 px-6 py-3.5 text-sm font-semibold text-[var(--ohun-primary-contrast)] transition hover:bg-white/10"
              >
                {l.finalCta.secondary}
                <FaArrowRight className="h-3 w-3" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </OhunShell>
  );
}
