'use client';

import { useMemo, useState } from 'react';
import {
  FaEdit,
  FaHeart,
  FaLock,
  FaPlus,
  FaSearch,
  FaShareAlt,
  FaTrash,
} from 'react-icons/fa';
import { StatusBadge } from './StatusBadge';
import { formatCurrency } from '../utils/format';
import { interpolate, useOhunT } from '../i18n/useOhunT';
import type {
  AssetCategory,
  AssetSide,
  DemoRole,
  EstateAsset,
  EstateCase,
  OhunLocale,
} from '../types/ohun';

type AssetTableProps = {
  locale: OhunLocale;
  activeRole: DemoRole;
  currency: EstateCase['currency'];
  assets: EstateAsset[];
  hideValues: boolean;
  assetsWithConfirmedDistribution: Set<string>;
  onAdd: () => void;
  onEdit: (asset: EstateAsset) => void;
  onDelete: (assetId: string) => Promise<boolean>;
  onDistribute: (assetId: string) => void;
};

export function AssetTable({
  locale,
  activeRole,
  currency,
  assets,
  hideValues,
  assetsWithConfirmedDistribution,
  onAdd,
  onEdit,
  onDelete,
  onDistribute,
}: AssetTableProps) {
  const dict = useOhunT(locale).workspace;
  const t = dict.assets;

  const [search, setSearch] = useState('');
  const [sideFilter, setSideFilter] = useState<'all' | AssetSide>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | AssetCategory>('all');
  const [confirmDelete, setConfirmDelete] = useState<EstateAsset | null>(null);

  const canManage = activeRole === 'pro_owner' || activeRole === 'family_owner';

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assets.filter((item) => {
      if (sideFilter !== 'all' && item.side !== sideFilter) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [assets, search, sideFilter, categoryFilter]);

  const categoriesPresent = useMemo(() => {
    const set = new Set<AssetCategory>(assets.map((a) => a.category));
    return Array.from(set);
  }, [assets]);

  const renderValue = (item: EstateAsset) => {
    if (hideValues) {
      return (
        <span className="ohun-num text-xs text-[var(--ohun-text-soft)]">
          {dict.summary.hiddenPlaceholder}
        </span>
      );
    }
    if (item.estimatedValue === null) {
      return <span className="text-xs italic text-[var(--ohun-text-soft)]">{t.unpriced}</span>;
    }
    return (
      <span
        className={`ohun-num text-sm font-semibold ${
          item.side === 'liability' ? 'text-[var(--ohun-danger)]' : 'text-[var(--ohun-text)]'
        }`}
      >
        {item.side === 'liability' ? '− ' : ''}
        {formatCurrency(item.estimatedValue, currency, locale)}
      </span>
    );
  };

  return (
    <section className="ohun-card rounded-2xl p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="ohun-serif text-2xl font-semibold text-[var(--ohun-text)]">
            {t.title}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--ohun-text-muted)]">{t.subtitle}</p>
        </div>

        {canManage && (
          <button
            type="button"
            onClick={onAdd}
            className="ohun-btn-primary ohun-no-print inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold shrink-0"
          >
            <FaPlus className="h-3 w-3" aria-hidden />
            {t.add}
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="ohun-no-print mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <FaSearch
            className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ohun-text-soft)]"
            aria-hidden
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="ohun-input w-full rounded-xl py-2 pl-9 pr-3.5 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-[var(--ohun-border)] bg-[var(--ohun-surface-muted)] p-0.5">
            {(['all', 'asset', 'liability'] as const).map((side) => (
              <button
                key={side}
                type="button"
                onClick={() => setSideFilter(side)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  sideFilter === side
                    ? 'bg-[var(--ohun-surface)] text-[var(--ohun-text)] shadow-sm'
                    : 'text-[var(--ohun-text-muted)] hover:text-[var(--ohun-text)]'
                }`}
              >
                {side === 'all' ? t.filterAll : side === 'asset' ? t.filterAsset : t.filterLiability}
              </button>
            ))}
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'all' | AssetCategory)}
            className="ohun-input rounded-xl px-3 py-1.5 text-xs font-medium"
          >
            <option value="all">{t.allCategories}</option>
            {categoriesPresent.map((cat) => (
              <option key={cat} value={cat}>
                {t.categories[cat]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-[var(--ohun-border-strong)] py-10 text-center text-sm text-[var(--ohun-text-muted)]">
          {t.empty}
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="mt-5 hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--ohun-border)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ohun-text-soft)]">
                  <th className="pb-3 pr-4">{t.columns.item}</th>
                  <th className="pb-3 pr-4">{t.columns.category}</th>
                  <th className="pb-3 pr-4">{t.columns.side}</th>
                  <th className="pb-3 pr-4 text-right">{t.columns.value}</th>
                  <th className="pb-3 pr-4">{t.columns.location}</th>
                  {canManage && (
                    <th className="ohun-no-print pb-3 text-right">{t.columns.actions}</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ohun-border)]">
                {filtered.map((item) => {
                  const locked = assetsWithConfirmedDistribution.has(item.id);
                  return (
                    <tr
                      key={item.id}
                      className="transition hover:bg-[var(--ohun-surface-muted)]/60"
                    >
                      <td className="py-3.5 pr-4 align-top">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-[var(--ohun-text)]">
                            {item.title}
                          </span>
                          {item.isSentimental && (
                            <StatusBadge tone="accent">
                              <FaHeart className="h-2.5 w-2.5" aria-hidden />
                              {t.sentimentalBadge}
                            </StatusBadge>
                          )}
                          {locked && (
                            <span
                              title={t.deleteBlockedNote}
                              className="inline-flex items-center text-[var(--ohun-success)]"
                            >
                              <FaLock className="h-3 w-3" aria-hidden />
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="mt-1 max-w-md text-xs text-[var(--ohun-text-soft)]">
                            {item.description}
                          </p>
                        )}
                      </td>
                      <td className="py-3.5 pr-4 align-top text-xs text-[var(--ohun-text-muted)]">
                        {t.categories[item.category]}
                      </td>
                      <td className="py-3.5 pr-4 align-top">
                        <StatusBadge tone={item.side === 'liability' ? 'danger' : 'primary'}>
                          {t.sides[item.side]}
                        </StatusBadge>
                      </td>
                      <td className="py-3.5 pr-4 align-top text-right whitespace-nowrap">
                        {renderValue(item)}
                      </td>
                      <td className="py-3.5 pr-4 align-top text-xs text-[var(--ohun-text-muted)]">
                        <span className="block">{item.location || '—'}</span>
                        {item.condition && (
                          <span className="text-[11px] text-[var(--ohun-text-soft)]">
                            {item.condition}
                          </span>
                        )}
                      </td>
                      {canManage && (
                        <td className="ohun-no-print py-3.5 align-top text-right">
                          <div className="inline-flex items-center gap-1">
                            {item.side === 'asset' && (
                              <button
                                type="button"
                                onClick={() => onDistribute(item.id)}
                                title={t.distribute}
                                className="rounded-lg p-2 text-[var(--ohun-primary)] transition hover:bg-[var(--ohun-primary-soft)]"
                              >
                                <FaShareAlt className="h-3.5 w-3.5" aria-hidden />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onEdit(item)}
                              title={t.edit}
                              className="rounded-lg p-2 text-[var(--ohun-text-muted)] transition hover:bg-[var(--ohun-surface-hover)] hover:text-[var(--ohun-text)]"
                            >
                              <FaEdit className="h-3.5 w-3.5" aria-hidden />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDelete(item)}
                              title={locked ? t.deleteBlockedNote : t.delete}
                              className={`rounded-lg p-2 transition ${
                                locked
                                  ? 'cursor-not-allowed text-[var(--ohun-text-soft)] opacity-50'
                                  : 'text-[var(--ohun-danger)] hover:bg-[var(--ohun-danger-bg)]'
                              }`}
                            >
                              <FaTrash className="h-3.5 w-3.5" aria-hidden />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="mt-4 space-y-3 md:hidden">
            {filtered.map((item) => {
              const locked = assetsWithConfirmedDistribution.has(item.id);
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-[var(--ohun-border)] bg-[var(--ohun-surface-muted)]/40 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--ohun-text)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--ohun-text-soft)]">
                        {t.categories[item.category]} · {item.location || '—'}
                      </p>
                    </div>
                    {renderValue(item)}
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <StatusBadge tone={item.side === 'liability' ? 'danger' : 'primary'}>
                      {t.sides[item.side]}
                    </StatusBadge>
                    {item.isSentimental && (
                      <StatusBadge tone="accent">
                        <FaHeart className="h-2.5 w-2.5" aria-hidden />
                        {t.sentimentalBadge}
                      </StatusBadge>
                    )}
                  </div>
                  {item.description && (
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ohun-text-muted)]">
                      {item.description}
                    </p>
                  )}
                  {canManage && (
                    <div className="mt-3 flex flex-wrap gap-2 border-t border-[var(--ohun-border)] pt-3">
                      {item.side === 'asset' && (
                        <button
                          type="button"
                          onClick={() => onDistribute(item.id)}
                          className="ohun-btn-secondary rounded-lg px-2.5 py-1 text-xs font-semibold text-[var(--ohun-primary)]"
                        >
                          {t.distribute}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        className="ohun-btn-secondary rounded-lg px-2.5 py-1 text-xs font-semibold"
                      >
                        {t.edit}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(item)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                          locked
                            ? 'border-[var(--ohun-border)] text-[var(--ohun-text-soft)] opacity-60'
                            : 'border-[var(--ohun-danger-border)] bg-[var(--ohun-danger-bg)] text-[var(--ohun-danger)]'
                        }`}
                      >
                        {t.delete}
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </>
      )}

      {/* Delete confirmation modal (with RM-09 protection) */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            className="ohun-card w-full max-w-md rounded-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="ohun-serif text-2xl font-semibold text-[var(--ohun-text)]">
              {t.confirmDeleteTitle}
            </h4>
            {assetsWithConfirmedDistribution.has(confirmDelete.id) ? (
              <p className="mt-3 rounded-xl border border-[var(--ohun-warning-border)] bg-[var(--ohun-warning-bg)] p-3 text-xs leading-relaxed text-[var(--ohun-warning)]">
                {t.deleteBlockedNote}
              </p>
            ) : (
              <p className="mt-2 text-sm text-[var(--ohun-text-muted)]">
                {interpolate(t.confirmDeleteBody, { title: confirmDelete.title })}
              </p>
            )}
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="ohun-btn-secondary rounded-xl px-4 py-2 text-sm font-semibold"
              >
                {t.modal.cancel}
              </button>
              {!assetsWithConfirmedDistribution.has(confirmDelete.id) && (
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await onDelete(confirmDelete.id);
                    if (ok) setConfirmDelete(null);
                  }}
                  className="rounded-xl bg-[var(--ohun-danger)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
                >
                  {t.delete}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
