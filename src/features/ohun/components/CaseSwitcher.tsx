'use client';

import { useEffect, useState } from 'react';
import { FaFolderOpen, FaPlus, FaTimes } from 'react-icons/fa';
import { StatusBadge } from './StatusBadge';
import { formatDate } from '../utils/format';
import { interpolate, useOhunT } from '../i18n/useOhunT';
import type {
  CreateCaseInput,
  DemoRole,
  EstateCase,
  ManagementMode,
  OhunLocale,
} from '../types/ohun';

type CaseSwitcherProps = {
  locale: OhunLocale;
  activeRole: DemoRole;
  cases: EstateCase[];
  activeCase: EstateCase;
  onSelectCase: (caseId: string) => void;
  onCreateCase: (input: CreateCaseInput) => Promise<boolean>;
};

export function CaseSwitcher({
  locale,
  activeRole,
  cases,
  activeCase,
  onSelectCase,
  onCreateCase,
}: CaseSwitcherProps) {
  const t = useOhunT(locale).workspace.caseSwitcher;
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [deceasedFullName, setDeceasedFullName] = useState('');
  const [dateOfPassing, setDateOfPassing] = useState('2026-02-01');
  const [managementMode, setManagementMode] = useState<ManagementMode>(
    activeRole === 'pro_owner' ? 'pro' : 'family'
  );
  const [currency, setCurrency] = useState<EstateCase['currency']>('EUR');
  const [location, setLocation] = useState('');
  const [organizerName, setOrganizerName] = useState('');
  const [organizerRelationship, setOrganizerRelationship] = useState(
    locale === 'en' ? 'Daughter · Organizer' : 'Fille · Organisatrice'
  );
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const canCreateCase = activeRole === 'pro_owner' || activeRole === 'family_owner';

  useEffect(() => {
    if (!modalOpen) return;
    setManagementMode(activeRole === 'pro_owner' ? 'pro' : 'family');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen, activeRole]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !deceasedFullName.trim() || !organizerName.trim()) {
      setFormError(t.requiredError);
      return;
    }
    setFormError(null);
    const ok = await onCreateCase({
      title,
      deceasedFullName,
      dateOfPassing,
      managementMode,
      currency,
      location,
      notes,
      organizerName,
      organizerRelationship,
    });
    if (ok) {
      setTitle('');
      setDeceasedFullName('');
      setLocation('');
      setOrganizerName('');
      setNotes('');
      setModalOpen(false);
    }
  };

  return (
    <>
      <section className="ohun-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ohun-text-soft)]">
                <FaFolderOpen className="h-3 w-3" aria-hidden />
                {t.label}
              </span>
              <StatusBadge tone={activeCase.managementMode === 'pro' ? 'primary' : 'accent'}>
                {activeCase.managementMode === 'pro' ? t.modePro : t.modeFamily}
              </StatusBadge>
              <span className="text-xs font-mono text-[var(--ohun-text-soft)]">
                {activeCase.reference}
              </span>
            </div>

            <h2 className="ohun-serif mt-1.5 text-2xl font-semibold text-[var(--ohun-text)] sm:text-3xl">
              {activeCase.title}
            </h2>
            <p className="mt-1 text-xs text-[var(--ohun-text-muted)] sm:text-sm">
              {t.deceasedPrefix}{' '}
              <span className="font-semibold text-[var(--ohun-text)]">
                {activeCase.deceasedFullName}
              </span>{' '}
              · {t.passingPrefix} {formatDate(activeCase.dateOfPassing, locale)} ·{' '}
              {activeCase.location}
            </p>
            {activeCase.notes && (
              <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-[var(--ohun-text-soft)]">
                {activeCase.notes}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center lg:shrink-0">
            <div className="flex flex-col gap-1">
              <select
                value={activeCase.id}
                onChange={(e) => onSelectCase(e.target.value)}
                aria-label={t.label}
                className="ohun-input rounded-xl px-3.5 py-2 text-sm font-medium min-w-[220px]"
              >
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.reference} — {c.title}
                  </option>
                ))}
              </select>
              <span className="text-[11px] text-[var(--ohun-text-soft)]">
                {cases.length > 1
                  ? interpolate(t.multiCaseHint, { count: cases.length })
                  : t.singleCaseHint}
              </span>
            </div>

            {canCreateCase && (
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="ohun-btn-primary ohun-no-print inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold sm:self-start"
              >
                <FaPlus className="h-3 w-3" aria-hidden />
                {t.newFamilyCase}
              </button>
            )}
          </div>
        </div>
      </section>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ohun-new-case-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="ohun-card max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="ohun-new-case-title"
                  className="ohun-serif text-2xl font-semibold text-[var(--ohun-text)]"
                >
                  {t.newCaseTitle}
                </h3>
                <p className="mt-1 text-xs text-[var(--ohun-text-muted)]">
                  {t.newCaseSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={t.cancel}
                className="rounded-lg p-1.5 text-[var(--ohun-text-soft)] hover:bg-[var(--ohun-surface-muted)]"
              >
                <FaTimes className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {formError && (
                <p className="rounded-xl border border-[var(--ohun-danger-border)] bg-[var(--ohun-danger-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--ohun-danger)]">
                  {formError}
                </p>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                  {t.fields.title} *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t.fields.titlePlaceholder}
                  className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                    {t.fields.deceased} *
                  </label>
                  <input
                    type="text"
                    value={deceasedFullName}
                    onChange={(e) => setDeceasedFullName(e.target.value)}
                    placeholder={t.fields.deceasedPlaceholder}
                    className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                    {t.fields.passingDate}
                  </label>
                  <input
                    type="date"
                    value={dateOfPassing}
                    onChange={(e) => setDateOfPassing(e.target.value)}
                    className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                    {t.fields.mode}
                  </label>
                  <select
                    value={managementMode}
                    onChange={(e) => setManagementMode(e.target.value as ManagementMode)}
                    className="ohun-input w-full rounded-xl px-3 py-2 text-sm"
                  >
                    <option value="family">{t.modeFamily}</option>
                    {activeRole === 'pro_owner' && <option value="pro">{t.modePro}</option>}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                    {t.fields.currency}
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as EstateCase['currency'])}
                    className="ohun-input w-full rounded-xl px-3 py-2 text-sm"
                  >
                    <option value="EUR">EUR (€)</option>
                    <option value="USD">USD ($)</option>
                    <option value="CHF">CHF</option>
                    <option value="XOF">XOF (CFA)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                    {t.fields.location}
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t.fields.locationPlaceholder}
                    className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                    {t.fields.organizerName} *
                  </label>
                  <input
                    type="text"
                    value={organizerName}
                    onChange={(e) => setOrganizerName(e.target.value)}
                    className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                    {t.fields.organizerRelationship}
                  </label>
                  <input
                    type="text"
                    value={organizerRelationship}
                    onChange={(e) => setOrganizerRelationship(e.target.value)}
                    className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                  {t.fields.notes}
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder={t.fields.notesPlaceholder}
                  className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="ohun-btn-secondary rounded-xl px-4 py-2 text-sm font-semibold"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="ohun-btn-primary rounded-xl px-5 py-2 text-sm font-semibold"
                >
                  {t.create}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
