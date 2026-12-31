'use client';

import { useMemo, useState } from 'react';
import { FaDownload, FaPrint, FaSearch } from 'react-icons/fa';
import { StatusBadge } from './StatusBadge';
import {
  exportAuditAsCsv,
  exportAuditAsJson,
  formatDateTime,
  resolveAuditSummary,
} from '../utils/format';
import { interpolate, useOhunT } from '../i18n/useOhunT';
import type { AuditLogEntry, EstateCase, OhunLocale } from '../types/ohun';

type GroupFilter = 'all' | 'asset' | 'distribution' | 'proof' | 'confirmation' | 'system';

type AuditLogPanelProps = {
  locale: OhunLocale;
  activeCase: EstateCase;
  logs: AuditLogEntry[];
  onExported: () => void;
};

export function AuditLogPanel({
  locale,
  activeCase,
  logs,
  onExported,
}: AuditLogPanelProps) {
  const dict = useOhunT(locale).workspace;
  const t = dict.audit;

  const [group, setGroup] = useState<GroupFilter>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((entry) => {
      if (group !== 'all') {
        if (group === 'system') {
          if (entry.entityType !== 'system' && entry.entityType !== 'case' && entry.entityType !== 'member') {
            return false;
          }
        } else if (entry.entityType !== group) {
          return false;
        }
      }
      if (!q) return true;
      const summary = resolveAuditSummary(entry.summary, locale).toLowerCase();
      return (
        summary.includes(q) ||
        entry.actorName.toLowerCase().includes(q) ||
        entry.action.toLowerCase().includes(q)
      );
    });
  }, [logs, group, search, locale]);

  const badgeTone = (action: string) => {
    if (action.includes('confirmed') || action.includes('verified')) return 'success' as const;
    if (action.includes('disputed') || action.includes('needs_info')) return 'warning' as const;
    if (action.includes('rejected') || action.includes('deleted')) return 'danger' as const;
    if (action.includes('proof')) return 'info' as const;
    return 'neutral' as const;
  };

  return (
    <section className="ohun-card rounded-2xl p-4 sm:p-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="ohun-serif text-2xl font-semibold text-[var(--ohun-text)]">
            {t.title}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--ohun-text-muted)]">
            {t.subtitle} ·{' '}
            <span className="font-semibold text-[var(--ohun-text)]">
              {interpolate(t.entriesCount, { count: filtered.length })}
            </span>
          </p>
        </div>

        <div className="ohun-no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              exportAuditAsJson(filtered, activeCase.reference);
              onExported();
            }}
            className="ohun-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold"
          >
            <FaDownload className="h-3 w-3" aria-hidden />
            {t.exportJson}
          </button>
          <button
            type="button"
            onClick={() => {
              exportAuditAsCsv(filtered, activeCase.reference);
              onExported();
            }}
            className="ohun-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold"
          >
            <FaDownload className="h-3 w-3" aria-hidden />
            {t.exportCsv}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="ohun-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold"
          >
            <FaPrint className="h-3 w-3" aria-hidden />
            {t.print}
          </button>
        </div>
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
            className="ohun-input w-full rounded-xl py-2 pl-9 pr-3.5 text-xs"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['all', 'asset', 'distribution', 'proof', 'confirmation', 'system'] as const).map(
            (key) => (
              <button
                key={key}
                type="button"
                onClick={() => setGroup(key)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  group === key
                    ? 'border-[var(--ohun-primary)] bg-[var(--ohun-primary-soft)] text-[var(--ohun-primary)]'
                    : 'border-[var(--ohun-border)] bg-[var(--ohun-surface)] text-[var(--ohun-text-muted)]'
                }`}
              >
                {t.actionGroups[key]}
              </button>
            )
          )}
        </div>
      </div>

      {/* Timeline */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-[var(--ohun-border-strong)] py-10 text-center text-sm text-[var(--ohun-text-muted)]">
          {t.empty}
        </div>
      ) : (
        <ol className="mt-5 divide-y divide-[var(--ohun-border)]">
          {filtered.map((entry) => (
            <li
              key={entry.id}
              className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge tone={badgeTone(entry.action)}>
                    <span className="font-mono text-[10px]">{entry.action}</span>
                  </StatusBadge>
                  <span className="text-xs font-semibold text-[var(--ohun-text)]">
                    {entry.actorName}
                  </span>
                  <span className="text-[11px] text-[var(--ohun-text-soft)]">
                    ({dict.roles[entry.actorRole].short})
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--ohun-text-muted)]">{resolveAuditSummary(entry.summary, locale)}</p>
              </div>
              <time
                dateTime={entry.createdAt}
                className="ohun-num shrink-0 text-xs text-[var(--ohun-text-soft)]"
              >
                {formatDateTime(entry.createdAt, locale)}
              </time>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
