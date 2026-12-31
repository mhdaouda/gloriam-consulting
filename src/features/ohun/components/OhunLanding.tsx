'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaBalanceScale,
  FaBriefcase,
  FaCheckCircle,
  FaChevronDown,
  FaClock,
  FaExclamationCircle,
  FaFileContract,
  FaLock,
  FaPlay,
  FaShieldAlt,
  FaUsers,
} from 'react-icons/fa';
import { OhunShell } from './OhunShell';
import { useOhunLocale } from './OhunLocaleContext';
import { StatusBadge } from './StatusBadge';
import { useOhunT } from '../i18n/useOhunT';

const PILLAR_ICONS = [
  FaShieldAlt,
  FaBalanceScale,
  FaExclamationCircle,
  FaFileContract,
  FaClock,
  FaLock,
];

export function OhunLanding() {
  const { locale, getLocalizedHref } = useOhunLocale();
  const t = useOhunT(locale);
  const l = t.landing;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <OhunShell activePage="landing">
      {/* Hero */}
      <section className="ohun-paper-grid relative overflow-hidden border-b border-[var(--ohun-border)]">
        <div
          className="pointer-events-none absolute right-[-8%] top-[-15%] h-[28rem] w-[28rem] rounded-full bg-[var(--ohun-primary-soft)] blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-[-20%] left-[-5%] h-[22rem] w-[22rem] rounded-full bg-[var(--ohun-accent-soft)] blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <StatusBadge tone="accent" className="mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--ohun-accent)]" />
              {l.hero.eyebrow}
            </StatusBadge>

            <h1 className="ohun-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--ohun-text)] sm:text-5xl lg:text-6xl">
              {l.hero.title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ohun-text-muted)] sm:text-lg">
              {l.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={getLocalizedHref('demo')}
                className="ohun-btn-primary inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold shadow-sm"
              >
                <FaPlay className="h-3 w-3" aria-hidden />
                {l.hero.primaryCta}
              </Link>
              <Link
                href={`/${locale}/contact/`}
                className="ohun-btn-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold"
              >
                {l.hero.secondaryCta}
                <FaArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            <p className="mt-5 flex items-center gap-2 text-xs text-[var(--ohun-text-soft)]">
              <FaShieldAlt className="h-3.5 w-3.5 text-[var(--ohun-primary)] shrink-0" aria-hidden />
              <span>{l.hero.reassurance}</span>
            </p>
          </motion.div>

          {/* Editorial live-state preview card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="ohun-card overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--ohun-border)] bg-[var(--ohun-surface-muted)] px-5 py-3.5">
                <p className="text-xs font-semibold text-[var(--ohun-text)]">
                  {l.hero.previewHeader}
                </p>
                <StatusBadge tone="primary">{l.hero.previewMode}</StatusBadge>
              </div>

              <div className="divide-y divide-[var(--ohun-border)]">
                {l.hero.previewItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--ohun-text)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--ohun-text-soft)]">
                        {item.meta}
                      </p>
                    </div>
                    {item.status === 'confirmed' && (
                      <StatusBadge tone="success">
                        <FaCheckCircle className="h-3 w-3" aria-hidden />
                        {t.workspace.distributions.confirmationStatuses.confirmed}
                      </StatusBadge>
                    )}
                    {item.status === 'pending' && (
                      <StatusBadge tone="info">
                        <FaClock className="h-3 w-3" aria-hidden />
                        {t.workspace.distributions.confirmationStatuses.pending}
                      </StatusBadge>
                    )}
                    {item.status === 'disputed_question' && (
                      <StatusBadge tone="warning">
                        <FaExclamationCircle className="h-3 w-3" aria-hidden />
                        {t.workspace.distributions.confirmationStatuses.disputed_question}
                      </StatusBadge>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[var(--ohun-border)] bg-[var(--ohun-surface-muted)] px-5 py-3">
                <p className="text-xs text-[var(--ohun-text-muted)]">{l.hero.previewFooter}</p>
                <Link
                  href={getLocalizedHref('demo')}
                  className="shrink-0 text-xs font-semibold text-[var(--ohun-primary)] hover:underline"
                >
                  {t.nav.openDemo} →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Two audiences: Pro vs Independent Family */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ohun-accent)]">
            {l.audiences.eyebrow}
          </p>
          <h2 className="ohun-serif mt-3 text-3xl font-semibold text-[var(--ohun-text)] sm:text-4xl">
            {l.audiences.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--ohun-text-muted)] sm:text-base">
            {l.audiences.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="ohun-card rounded-2xl p-7 sm:p-8">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--ohun-primary-soft)] text-[var(--ohun-primary)]">
                <FaBriefcase className="h-5 w-5" aria-hidden />
              </div>
              <StatusBadge tone="primary">{l.audiences.pro.badge}</StatusBadge>
            </div>
            <h3 className="ohun-serif mt-5 text-2xl font-semibold text-[var(--ohun-text)]">
              {l.audiences.pro.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ohun-text-muted)]">
              {l.audiences.pro.description}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-[var(--ohun-text)]">
              {l.audiences.pro.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <FaCheckCircle
                    className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--ohun-primary)]"
                    aria-hidden
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ohun-card rounded-2xl p-7 sm:p-8">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--ohun-accent-soft)] text-[var(--ohun-accent)]">
                <FaUsers className="h-5 w-5" aria-hidden />
              </div>
              <StatusBadge tone="accent">{l.audiences.family.badge}</StatusBadge>
            </div>
            <h3 className="ohun-serif mt-5 text-2xl font-semibold text-[var(--ohun-text)]">
              {l.audiences.family.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ohun-text-muted)]">
              {l.audiences.family.description}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-[var(--ohun-text)]">
              {l.audiences.family.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <FaCheckCircle
                    className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--ohun-accent)]"
                    aria-hidden
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4-step workflow */}
      <section className="border-y border-[var(--ohun-border)] bg-[var(--ohun-bg-subtle)] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ohun-accent)]">
              {l.workflow.eyebrow}
            </p>
            <h2 className="ohun-serif mt-3 text-3xl font-semibold text-[var(--ohun-text)] sm:text-4xl">
              {l.workflow.title}
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {l.workflow.steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[var(--ohun-border)] bg-[var(--ohun-surface)] p-6"
              >
                <span className="ohun-serif ohun-num text-3xl font-semibold text-[var(--ohun-accent)]">
                  {step.number}
                </span>
                <h3 className="mt-4 text-base font-bold text-[var(--ohun-text)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ohun-text-muted)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ohun-accent)]">
            {l.pillars.eyebrow}
          </p>
          <h2 className="ohun-serif mt-3 text-3xl font-semibold text-[var(--ohun-text)] sm:text-4xl">
            {l.pillars.title}
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {l.pillars.items.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={pillar.title}
                className="ohun-card rounded-2xl p-6 transition hover:border-[var(--ohun-border-strong)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ohun-primary-soft)] text-[var(--ohun-primary)]">
                  <Icon className="h-4 w-4" aria-hidden />
                </div>
                <h3 className="mt-4 text-base font-bold text-[var(--ohun-text)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ohun-text-muted)]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trust & Legal disclaimer */}
      <section className="border-y border-[var(--ohun-border)] bg-[var(--ohun-bg-subtle)] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ohun-accent)]">
              {l.trust.eyebrow}
            </p>
            <h2 className="ohun-serif mt-3 text-3xl font-semibold text-[var(--ohun-text)] sm:text-4xl">
              {l.trust.title}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--ohun-border-strong)] bg-[var(--ohun-surface)] p-6">
              <div className="flex items-center gap-2.5 text-[var(--ohun-accent)]">
                <FaBalanceScale className="h-4 w-4" aria-hidden />
                <h3 className="text-sm font-bold uppercase tracking-wider">
                  {l.trust.legalHeading}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ohun-text-muted)]">
                {l.trust.legalBody}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--ohun-border-strong)] bg-[var(--ohun-surface)] p-6">
              <div className="flex items-center gap-2.5 text-[var(--ohun-primary)]">
                <FaLock className="h-4 w-4" aria-hidden />
                <h3 className="text-sm font-bold uppercase tracking-wider">
                  {l.trust.demoHeading}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ohun-text-muted)]">
                {l.trust.demoBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-24">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ohun-accent)]">
            {l.faq.eyebrow}
          </p>
          <h2 className="ohun-serif mt-3 text-3xl font-semibold text-[var(--ohun-text)] sm:text-4xl">
            {l.faq.title}
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {l.faq.items.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="ohun-card overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-[var(--ohun-text)] sm:text-base"
                >
                  <span>{item.q}</span>
                  <FaChevronDown
                    className={`h-3.5 w-3.5 shrink-0 text-[var(--ohun-text-soft)] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[var(--ohun-border)] px-6 py-4 text-sm leading-relaxed text-[var(--ohun-text-muted)]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="rounded-3xl border border-[var(--ohun-primary)]/25 bg-[var(--ohun-primary)] px-6 py-12 text-center text-[var(--ohun-primary-contrast)] sm:px-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-80">
            {l.finalCta.eyebrow}
          </p>
          <h2 className="ohun-serif mx-auto mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">
            {l.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed opacity-90 sm:text-base">
            {l.finalCta.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={getLocalizedHref('demo')}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#1F4E46] transition hover:bg-[#F1EFEA]"
            >
              <FaPlay className="h-3 w-3" aria-hidden />
              {l.finalCta.primary}
            </Link>
            <Link
              href={`/${locale}/contact/`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {l.finalCta.secondary}
              <FaArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </OhunShell>
  );
}
