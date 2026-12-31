import type { ReactNode } from 'react';

export type BadgeTone = 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

const TONE_STYLES: Record<BadgeTone, string> = {
  neutral:
    'border-[var(--ohun-border-strong)] bg-[var(--ohun-surface-muted)] text-[var(--ohun-text-muted)]',
  primary:
    'border-transparent bg-[var(--ohun-primary-soft)] text-[var(--ohun-primary)]',
  accent:
    'border-[var(--ohun-accent)]/30 bg-[var(--ohun-accent-soft)] text-[var(--ohun-accent)]',
  success:
    'border-[var(--ohun-success-border)] bg-[var(--ohun-success-bg)] text-[var(--ohun-success)]',
  warning:
    'border-[var(--ohun-warning-border)] bg-[var(--ohun-warning-bg)] text-[var(--ohun-warning)]',
  danger:
    'border-[var(--ohun-danger-border)] bg-[var(--ohun-danger-bg)] text-[var(--ohun-danger)]',
  info:
    'border-[var(--ohun-info-border)] bg-[var(--ohun-info-bg)] text-[var(--ohun-info)]',
};

export function StatusBadge({
  tone = 'neutral',
  children,
  className = '',
}: {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5 whitespace-nowrap ${TONE_STYLES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
