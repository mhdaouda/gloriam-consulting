'use client';

import { useEffect, useState } from 'react';
import { FaExclamationTriangle, FaTimes } from 'react-icons/fa';
import { useOhunT } from '../i18n/useOhunT';
import type {
  AssetCategory,
  AssetSide,
  CreateAssetInput,
  EstateAsset,
  OhunLocale,
  UpdateAssetInput,
} from '../types/ohun';

const CATEGORIES: AssetCategory[] = [
  'real_estate',
  'financial',
  'vehicle',
  'valuables',
  'furniture',
  'keepsakes',
  'digital_asset',
  'debt_liability',
  'other',
];

type AssetModalProps = {
  open: boolean;
  locale: OhunLocale;
  editingAsset: EstateAsset | null;
  hasConfirmedDistribution: boolean;
  onClose: () => void;
  onCreate: (input: Omit<CreateAssetInput, 'caseId'>) => Promise<boolean>;
  onUpdate: (input: Omit<UpdateAssetInput, 'caseId'>) => Promise<boolean>;
};

export function AssetModal({
  open,
  locale,
  editingAsset,
  hasConfirmedDistribution,
  onClose,
  onCreate,
  onUpdate,
}: AssetModalProps) {
  const t = useOhunT(locale).workspace.assets;
  const m = t.modal;

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<AssetCategory>('furniture');
  const [side, setSide] = useState<AssetSide>('asset');
  const [valueStr, setValueStr] = useState('');
  const [isSentimental, setIsSentimental] = useState(false);
  const [location, setLocation] = useState('');
  const [condition, setCondition] = useState('');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    if (editingAsset) {
      setTitle(editingAsset.title);
      setCategory(editingAsset.category);
      setSide(editingAsset.side);
      setValueStr(
        editingAsset.estimatedValue !== null ? String(editingAsset.estimatedValue) : ''
      );
      setIsSentimental(editingAsset.isSentimental);
      setLocation(editingAsset.location);
      setCondition(editingAsset.condition);
      setDescription(editingAsset.description);
    } else {
      setTitle('');
      setCategory('keepsakes');
      setSide('asset');
      setValueStr('');
      setIsSentimental(false);
      setLocation('');
      setCondition('');
      setDescription('');
    }
    setFormError(null);
  }, [open, editingAsset]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCategoryChange = (next: AssetCategory) => {
    setCategory(next);
    if (next === 'debt_liability') {
      setSide('liability');
      setIsSentimental(false);
    } else if (next === 'keepsakes') {
      setSide('asset');
      setIsSentimental(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError(m.requiredError);
      return;
    }

    const parsedValue = valueStr.trim() === '' ? null : Number(valueStr.replace(',', '.'));
    const estimatedValue =
      parsedValue !== null && Number.isFinite(parsedValue) ? parsedValue : null;

    const payload = {
      title,
      category,
      side,
      estimatedValue,
      isSentimental,
      location,
      condition,
      description,
    };

    const ok = editingAsset
      ? await onUpdate({ id: editingAsset.id, ...payload })
      : await onCreate(payload);

    if (ok) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ohun-asset-modal-title"
      onClick={onClose}
    >
      <div
        className="ohun-card max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3
            id="ohun-asset-modal-title"
            className="ohun-serif text-2xl font-semibold text-[var(--ohun-text)]"
          >
            {editingAsset ? m.editTitle : m.createTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={m.cancel}
            className="rounded-lg p-1.5 text-[var(--ohun-text-soft)] hover:bg-[var(--ohun-surface-muted)]"
          >
            <FaTimes className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {hasConfirmedDistribution && editingAsset && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[var(--ohun-warning-border)] bg-[var(--ohun-warning-bg)] p-3 text-xs text-[var(--ohun-warning)]">
              <FaExclamationTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>{m.rm09Warning}</span>
            </div>
          )}

          {formError && (
            <p className="rounded-xl border border-[var(--ohun-danger-border)] bg-[var(--ohun-danger-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--ohun-danger)]">
              {formError}
            </p>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
              {m.title} *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={m.titlePlaceholder}
              className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                {m.category}
              </label>
              <select
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value as AssetCategory)}
                className="ohun-input w-full rounded-xl px-3 py-2 text-sm"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {t.categories[cat]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                {m.side}
              </label>
              <select
                value={side}
                onChange={(e) => setSide(e.target.value as AssetSide)}
                className="ohun-input w-full rounded-xl px-3 py-2 text-sm"
              >
                <option value="asset">{t.sides.asset}</option>
                <option value="liability">{t.sides.liability}</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                {m.estimatedValue}
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={valueStr}
                onChange={(e) => setValueStr(e.target.value)}
                placeholder={m.estimatedValuePlaceholder}
                className="ohun-input ohun-num w-full rounded-xl px-3.5 py-2 text-sm"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--ohun-border)] bg-[var(--ohun-surface-muted)] px-3.5 py-2.5 text-xs font-medium text-[var(--ohun-text)]">
              <input
                type="checkbox"
                checked={isSentimental}
                onChange={(e) => setIsSentimental(e.target.checked)}
                className="h-4 w-4 rounded accent-[var(--ohun-primary)]"
              />
              <span>{m.isSentimental}</span>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                {m.location}
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={m.locationPlaceholder}
                className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                {m.condition}
              </label>
              <input
                type="text"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                placeholder={m.conditionPlaceholder}
                className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
              {m.description}
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder={m.descriptionPlaceholder}
              className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="ohun-btn-secondary rounded-xl px-4 py-2 text-sm font-semibold"
            >
              {m.cancel}
            </button>
            <button
              type="submit"
              className="ohun-btn-primary rounded-xl px-5 py-2 text-sm font-semibold"
            >
              {m.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
