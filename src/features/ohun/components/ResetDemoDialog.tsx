'use client';

import { useEffect } from 'react';
import { FaUndo } from 'react-icons/fa';
import { useOhunT } from '../i18n/useOhunT';
import type { OhunLocale } from '../types/ohun';

type ResetDemoDialogProps = {
  open: boolean;
  locale: OhunLocale;
  onConfirm: () => void;
  onClose: () => void;
};

export function ResetDemoDialog({
  open,
  locale,
  onConfirm,
  onClose,
}: ResetDemoDialogProps) {
  const t = useOhunT(locale).workspace.resetDialog;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ohun-reset-title"
      onClick={onClose}
    >
      <div
        className="ohun-card w-full max-w-md rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--ohun-warning-bg)] text-[var(--ohun-warning)]">
          <FaUndo className="h-4 w-4" aria-hidden />
        </div>
        <h3
          id="ohun-reset-title"
          className="ohun-serif mt-4 text-2xl font-semibold text-[var(--ohun-text)]"
        >
          {t.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ohun-text-muted)]">
          {t.description}
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="ohun-btn-secondary rounded-xl px-4 py-2 text-sm font-semibold"
          >
            {t.cancel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="rounded-xl bg-[var(--ohun-danger)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
          >
            {t.confirm}
          </button>
        </div>
      </div>
    </div>
  );
}
