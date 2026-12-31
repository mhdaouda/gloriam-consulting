'use client';

import {
  FaCheckCircle,
  FaClock,
  FaExclamationCircle,
  FaEye,
  FaEyeSlash,
} from 'react-icons/fa';
import { formatCurrency } from '../utils/format';
import { interpolate, useOhunT } from '../i18n/useOhunT';
import type { EstateCase, OhunLocale } from '../types/ohun';

type CaseSummaryBarProps = {
  locale: OhunLocale;
  currency: EstateCase['currency'];
  hideValues: boolean;
  onToggleValues: () => void;
  summary: {
    grossAssets: number;
    totalLiabilities: number;
    netEstate: number;
    itemCount: number;
    sentimentalCount: number;
    proofCount: number;
    verifiedProofs: number;
    confirmedCount: number;
    pendingCount: number;
    disputedCount: number;
  };
};

export function CaseSummaryBar({
  locale,
  currency,
  hideValues,
  onToggleValues,
  summary,
}: CaseSummaryBarProps) {
  const t = useOhunT(locale).workspace.summary;

  const displayAmount = (val: number) =>
    hideValues ? t.hiddenPlaceholder : formatCurrency(val, currency, locale);

  return (
    <section className="space-y-3">
      <div className="flex justify-end ohun-no-print">
        <button
          type="button"
          onClick={onToggleValues}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--ohun-border)] bg-[var(--ohun-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ohun-text-muted)] transition hover:border-[var(--ohun-primary)] hover:text-[var(--ohun-text)]"
        >
          {hideValues ? (
            <>
              <FaEye className="h-3.5 w-3.5" aria-hidden />
              {t.showValues}
            </>
          ) : (
            <>
              <FaEyeSlash className="h-3.5 w-3.5" aria-hidden />
              {t.hideValues}
            </>
          )}
        </button>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
        <div className="ohun-card rounded-2xl p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ohun-text-soft)]">
            {t.assetsLabel}
          </p>
          <p className="ohun-num mt-1.5 text-xl font-bold text-[var(--ohun-text)]">
            {displayAmount(summary.grossAssets)}
          </p>
        </div>

        <div className="ohun-card rounded-2xl p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ohun-text-soft)]">
            {t.liabilitiesLabel}
          </p>
          <p className="ohun-num mt-1.5 text-xl font-bold text-[var(--ohun-danger)]">
            {hideValues
              ? t.hiddenPlaceholder
              : summary.totalLiabilities > 0
              ? `− ${formatCurrency(summary.totalLiabilities, currency, locale)}`
              : formatCurrency(0, currency, locale)}
          </p>
        </div>

        <div className="ohun-card rounded-2xl border-[var(--ohun-primary)]/30 bg-[var(--ohun-primary-soft)] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ohun-primary)]">
            {t.netLabel}
          </p>
          <p className="ohun-num mt-1.5 text-xl font-bold text-[var(--ohun-primary)]">
            {displayAmount(summary.netEstate)}
          </p>
        </div>

        <div className="ohun-card rounded-2xl p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ohun-text-soft)]">
            {t.itemsCount} · {t.proofsCount}
          </p>
          <div className="mt-1.5 flex items-baseline gap-3">
            <span className="ohun-num text-xl font-bold text-[var(--ohun-text)]">
              {summary.itemCount}
            </span>
            <span className="text-xs text-[var(--ohun-text-muted)]">
              {interpolate(t.sentimentalCount, { count: summary.sentimentalCount })}
            </span>
          </div>
          <p className="mt-1 text-xs text-[var(--ohun-text-soft)]">
            {summary.proofCount} {t.proofsCount.toLowerCase()} ·{' '}
            {interpolate(t.verifiedCount, { count: summary.verifiedProofs })}
          </p>
        </div>

        <div className="ohun-card rounded-2xl p-4 sm:col-span-2 lg:col-span-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ohun-text-soft)]">
            {t.confirmationsLabel}
          </p>
          <div className="mt-2 space-y-1 text-xs font-medium">
            <p className="flex items-center gap-1.5 text-[var(--ohun-success)]">
              <FaCheckCircle className="h-3 w-3" aria-hidden />
              <span className="ohun-num font-bold">{summary.confirmedCount}</span>{' '}
              {t.confirmedShort}
            </p>
            <p className="flex items-center gap-1.5 text-[var(--ohun-info)]">
              <FaClock className="h-3 w-3" aria-hidden />
              <span className="ohun-num font-bold">{summary.pendingCount}</span>{' '}
              {t.pendingShort}
            </p>
            <p className="flex items-center gap-1.5 text-[var(--ohun-warning)]">
              <FaExclamationCircle className="h-3 w-3" aria-hidden />
              <span className="ohun-num font-bold">{summary.disputedCount}</span>{' '}
              {t.disputedShort}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
